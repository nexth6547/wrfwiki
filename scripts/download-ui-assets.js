const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");
const http = require("node:http");
const sharp = require("sharp");
const Items = require("warframe-items");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "assets");
const polarityDir = path.join(outDir, "polarities");
fs.mkdirSync(polarityDir, { recursive: true });

const assets = [
  ["madurai", "https://wiki.warframe.com/images/Madurai_Pol%28xBlack%29.svg?5760d"],
  ["vazarin", "https://wiki.warframe.com/images/Vazarin_Pol%28xBlack%29.svg?f3e14"],
  ["naramon", "https://wiki.warframe.com/images/Naramon_Pol%28xBlack%29.svg?ffa12"],
  ["zenurik", "https://wiki.warframe.com/images/Zenurik_Pol%28xBlack%29.svg?8b7f2"],
  ["unairu", "https://wiki.warframe.com/images/Unairu_Pol%28xBlack%29.svg?1d0f8"],
];

function fetch(url) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, { headers: { "User-Agent": "wrfwiki-assets/1.0" } }, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        response.resume();
        resolve(fetch(new URL(response.headers.location, url).toString()));
        return;
      }
      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`HTTP ${response.statusCode}: ${url}`));
        return;
      }
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => resolve(Buffer.concat(chunks)));
    });
    request.setTimeout(20_000, () => request.destroy(new Error(`Timeout: ${url}`)));
    request.on("error", reject);
  });
}

(async () => {
  const downloaded = {};
  for (const [name, url] of assets) {
    try {
      const data = await fetch(url);
      const output = path.join(polarityDir, `${name}.svg`);
      fs.writeFileSync(output, data);
      downloaded[name] = `/assets/polarities/${name}.svg`;
    } catch (error) {
      downloaded[name] = null;
      console.error(error.message);
    }
  }

  const manifest = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    polarities: downloaded,
  };
  fs.writeFileSync(
    path.join(outDir, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  const gameCoverage = {};
  const categoryConfig = [
    ["Warframes", "warframes"],
    ["Primary", "primaries"],
    ["Secondary", "secondaries"],
    ["Melee", "melee"],
  ];

  for (const [datasetCategory, outputCategory] of categoryConfig) {
    const items = new Items({ category: [datasetCategory] });
    const categoryDir = path.join(root, "public", "images", outputCategory);
    fs.mkdirSync(categoryDir, { recursive: true });
    let count = 0;

    for (const item of items) {
      if (!item.imageName) continue;
      const slug = item.name
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const output = path.join(categoryDir, `${slug}.webp`);
      if (fs.existsSync(output)) {
        count++;
        continue;
      }
      try {
        let data = null;
        if (item.wikiaThumbnail) {
          try {
            data = await fetch(item.wikiaThumbnail);
          } catch {}
        }
        if (!data && item.imageName) {
          try {
            data = await fetch(`https://cdn.warframestat.us/img/${item.imageName}`);
          } catch {}
        }
        if (data) {
          await sharp(data)
            .resize(620, 620, { fit: "contain", background: "#101418" })
            .webp({ quality: 82 })
            .toFile(output);
          count++;
        }
      } catch {}
    }

    const masterPath = path.join(root, "data", "master", `${outputCategory}.json`);
    if (fs.existsSync(masterPath)) {
      const masterItems = JSON.parse(fs.readFileSync(masterPath, "utf8"));
      for (const masterItem of masterItems) {
        const slug = masterItem.name
          .normalize("NFKD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        masterItem.localImage = fs.existsSync(path.join(categoryDir, `${slug}.webp`))
          ? `/images/${outputCategory}/${slug}.webp`
          : null;
      }
      fs.writeFileSync(masterPath, `${JSON.stringify(masterItems, null, 2)}\n`);
    }
    gameCoverage[outputCategory] = count;
  }

  fs.writeFileSync(
    path.join(outDir, "manifest.json"),
    `${JSON.stringify({ ...manifest, gameCoverage }, null, 2)}\n`,
  );
  console.log(JSON.stringify({ polarities: downloaded, gameCoverage }, null, 2));
})();

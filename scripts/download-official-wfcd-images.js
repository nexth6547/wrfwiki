const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");
const http = require("node:http");
const sharp = require("sharp");
const Items = require("warframe-items");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public", "images");
fs.mkdirSync(publicDir, { recursive: true });

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function fetchBuffer(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("https") ? https : http;
    const request = client.get(url, { headers: { "User-Agent": "wrfwiki-official-assets/1.0" } }, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        response.resume();
        resolve(fetchBuffer(new URL(response.headers.location, url).toString()));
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
    request.setTimeout(25_000, () => request.destroy(new Error(`Timeout: ${url}`)));
    request.on("error", reject);
  });
}

async function saveImage(item, outputDir, width = 620) {
  const output = path.join(outputDir, `${slug(item.name)}.webp`);
  if (fs.existsSync(output)) return true;
  const urls = [];
  if (item.wikiaThumbnail) urls.push(item.wikiaThumbnail);
  if (item.imageName) urls.push(`https://cdn.warframestat.us/img/${item.imageName}`);
  for (const url of urls) {
    try {
    const buffer = await fetchBuffer(url);
    await sharp(buffer)
      .resize(width, width, { fit: "contain", background: "#101418" })
      .webp({ quality: 82 })
      .toFile(output);
    return true;
    } catch {}
  }
  return false;
}

async function processCategory(category, folder) {
  const items = new Items({ category: [category] });
  const outputDir = path.join(publicDir, folder);
  fs.mkdirSync(outputDir, { recursive: true });
  let downloaded = 0;
  let existing = 0;
  let missing = 0;

  for (let index = 0; index < items.length; index += 8) {
    await Promise.all(items.slice(index, index + 8).map(async (item) => {
      const output = path.join(outputDir, `${slug(item.name)}.webp`);
      if (fs.existsSync(output)) existing++;
      else if (await saveImage(item, outputDir)) downloaded++;
      else missing++;
    }));
  }

  return { total: items.length, downloaded, existing, missing };
}

async function processWarframeAbilities() {
  const warframes = new Items({ category: ["Warframes"] });
  const outputDir = path.join(publicDir, "abilities");
  fs.mkdirSync(outputDir, { recursive: true });
  const manifest = {};
  let downloaded = 0;
  let existing = 0;
  let missing = 0;

  for (const frame of warframes) {
    manifest[frame.name] = [];
    for (const ability of frame.abilities || []) {
      if (!ability.imageName) continue;
      const outputName = `${slug(frame.name)}-${slug(ability.name)}.webp`;
      const output = path.join(outputDir, outputName);
      manifest[frame.name].push({
        name: ability.name,
        uniqueName: ability.uniqueName,
        localImage: `/images/abilities/${outputName}`,
      });
      if (fs.existsSync(output)) {
        existing++;
        continue;
      }
      try {
        const urls = [];
        if (ability.imageName) urls.push(`https://cdn.warframestat.us/img/${ability.imageName}`);
        urls.push(`https://wiki.warframe.com/w/Special:FilePath/${encodeURIComponent(ability.name.replaceAll(" ", "") + "Icon(xWhite).png")}`);
        urls.push(`https://wiki.warframe.com/w/Special:FilePath/${encodeURIComponent(ability.name.replaceAll(" ", "") + "Icon.png")}`);
        let buffer = null;
        for (const url of urls) {
          try {
            buffer = await fetchBuffer(url);
            break;
          } catch {}
        }
        if (!buffer) throw new Error("ability icon unavailable");
        await sharp(buffer)
          .resize(256, 256, { fit: "contain", background: "#101418" })
          .webp({ quality: 84 })
          .toFile(output);
        downloaded++;
      } catch {
        missing++;
      }
    }
  }

  fs.writeFileSync(
    path.join(publicDir, "abilities-manifest.json"),
    `${JSON.stringify({
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      downloaded,
      existing,
      missing,
      warframes: manifest,
    }, null, 2)}\n`,
  );
  return { downloaded, existing, missing };
}

(async () => {
  const report = {
    generatedAt: new Date().toISOString(),
    warframes: await processCategory("Warframes", "warframes"),
    primaries: await processCategory("Primary", "primaries"),
    secondaries: await processCategory("Secondary", "secondaries"),
    melee: await processCategory("Melee", "melee"),
    abilities: await processWarframeAbilities(),
  };
  fs.writeFileSync(
    path.join(publicDir, "official-wfcd-assets.json"),
    `${JSON.stringify(report, null, 2)}\n`,
  );
  console.log(JSON.stringify(report, null, 2));
})();

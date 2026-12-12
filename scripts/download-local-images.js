const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");
const http = require("node:http");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const i18n = JSON.parse(
  fs.readFileSync(
    path.join(root, "node_modules", "warframe-items", "data", "json", "i18n.json"),
    "utf8",
  ),
);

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
    const request = client.get(url, { headers: { "User-Agent": "wrfwiki-image-fetch/1.0" } }, (response) => {
      if (
        response.statusCode >= 300 &&
        response.statusCode < 400 &&
        response.headers.location
      ) {
        response.resume();
        resolve(fetchBuffer(
          new URL(response.headers.location, url).toString(),
        ));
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
    request.setTimeout(20_000, () => {
      request.destroy(new Error(`Timeout: ${url}`));
    });
    request.on("error", reject);
  });
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrapText(text, maxChars) {
  const words = String(text || "").replace(/\n/g, " ").split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

async function createFrenchCard(inputPath, outputPath, frName, frStats) {
  const width = 310;
  const nameLines = wrapText(frName, frName.length > 24 ? 20 : 24);
  const statLines = wrapText(
    frStats || "",
    38,
  );
  const nameFont = nameLines.length > 1 ? 20 : 26;
  const nameSvg = nameLines
    .map(
      (line, index) =>
        `<text x="155" y="${318 + index * 22}" text-anchor="middle" font-family="DejaVu Sans" font-size="${nameFont}" font-weight="bold" fill="#fff">${escapeXml(line)}</text>`,
    )
    .join("");
  const statSvg = statLines
    .map(
      (line, index) =>
        `<text x="155" y="${376 + index * 18}" text-anchor="middle" font-family="DejaVu Sans" font-size="13" font-weight="bold" fill="#fff">${escapeXml(line)}</text>`,
    )
    .join("");
  const svg = Buffer.from(`
    <svg width="${width}" height="453" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="292" width="294" height="125" rx="5" fill="#09131dcc"/>
      ${nameSvg}
      ${statSvg}
    </svg>
  `);

  try {
    await sharp(inputPath)
      .resize(width, 453, { fit: "contain" })
      .composite([{ input: svg, top: 0, left: 0 }])
      .png()
      .toFile(outputPath);
  } catch {
    if (fs.existsSync(outputPath)) fs.rmSync(outputPath);
  }

}

async function createPlaceholder(outputPath, name, category) {
  const label = escapeXml(name);
  const svg = Buffer.from(`
    <svg width="310" height="453" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#27313b"/>
          <stop offset="0.55" stop-color="#9b5f3a"/>
          <stop offset="1" stop-color="#101418"/>
        </linearGradient>
      </defs>
      <rect width="310" height="453" rx="12" fill="url(#bg)"/>
      <rect x="10" y="10" width="290" height="433" rx="8" fill="#09131d88" stroke="#aebbc2" stroke-width="3"/>
      <circle cx="155" cy="170" r="75" fill="#10141888" stroke="#d8a46d" stroke-width="3"/>
      <text x="155" y="185" text-anchor="middle" font-family="DejaVu Sans" font-size="58" font-weight="bold" fill="#d8a46d">${category === "arc" ? "A" : "M"}</text>
      <rect x="20" y="315" width="270" height="92" rx="6" fill="#09131ddd"/>
      <text x="155" y="348" text-anchor="middle" font-family="DejaVu Sans" font-size="20" font-weight="bold" fill="#fff">${escapeXml(wrapText(label, 24).join(" "))}</text>
      <text x="155" y="378" text-anchor="middle" font-family="DejaVu Sans" font-size="11" fill="#cbd3d6">${category === "arc" ? "ARCANE" : "MOD"}</text>
    </svg>
  `);
  await sharp(svg).resize(310, 453).png().toFile(outputPath);
}

async function downloadWithFallback(urls) {
  for (const url of urls) {
    try {
      const buffer = await fetchBuffer(url);
      if (buffer.length > 500) return buffer;
    } catch {}
  }
  return null;
}

async function processCategory(category) {
  const items = JSON.parse(
    fs.readFileSync(path.join(root, "data", "enriched", `${category}.json`), "utf8"),
  );
  const imageDir = path.join(root, "public", "images", category);
  fs.mkdirSync(imageDir, { recursive: true });

  let downloaded = 0;
  let frGenerated = 0;
  let workerIndex = 0;

  async function worker() {
    while (workerIndex < items.length) {
      const item = items[workerIndex++];
      const id = slug(item.name);
      const enPath = path.join(imageDir, `${id}-en.png`);

      const officialImageName = item.name
        .replaceAll("'", "")
        .replaceAll("&", "")
        .replace(/\s+/g, "");
      const wikiName = item.name
        .replaceAll("'", "")
        .replace(/\s+/g, "_");
      const urls = [];

      if (category === "mods") {
        if (item.name === "Serration") {
          urls.push("https://wiki.warframe.com/images/SerrationMod.png");
        }
        if (item.wikiThumbnail) urls.push(item.wikiThumbnail);
        urls.push(`https://wiki.warframe.com/images/${officialImageName}Mod.png`);
        urls.push(`https://wiki.warframe.com/w/images/${wikiName}.png`);
      } else {
        urls.push(`https://wiki.warframe.com/images/${officialImageName}.png`);
        if (item.imageUrl) urls.push(item.imageUrl);
      }

      let original = null;
      if (!fs.existsSync(enPath)) {
        original = await downloadWithFallback(urls);
        if (original) {
          await sharp(original)
            .resize(310, 453, { fit: "contain", background: "#101418" })
            .png()
            .toFile(enPath);
          downloaded++;
        }
      } else {
        original = fs.readFileSync(enPath);
      }

      if (original) frGenerated++;
    }
  }

  await Promise.all(
    Array.from({ length: 10 }, () => worker()),
  );

  for (const item of items) {
    const id = slug(item.name);
    item.localImageEn = fs.existsSync(path.join(imageDir, `${id}-en.png`))
      ? `/images/${category}/${id}-en.png`
      : null;
    item.localImageFr =
      item.uniqueName === "/Lotus/Upgrades/Mods/Shotgun/Expert/WeaponFreezeDamageModExpert" &&
      fs.existsSync(path.join(imageDir, "etreinte-glaciale-accrue-fr.png"))
        ? "/images/mods/etreinte-glaciale-accrue-fr.png"
        : null;
  }
  fs.writeFileSync(
    path.join(root, "data", "enriched", `${category}.json`),
    `${JSON.stringify(items, null, 2)}\n`,
  );

  return { downloaded, frGenerated, total: items.length };
}

(async () => {
  const mods = await processCategory("mods");
  const arcanes = await processCategory("arcanes");
  console.log(JSON.stringify({ mods, arcanes }, null, 2));
})();

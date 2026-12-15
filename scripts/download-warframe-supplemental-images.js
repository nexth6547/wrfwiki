const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const supplementalPath = path.join(root, "data", "master", "warframes-supplemental.json");
const supplemental = JSON.parse(fs.readFileSync(supplementalPath, "utf8"));
const warframes = JSON.parse(
  fs.readFileSync(path.join(root, "data", "master", "warframes.json"), "utf8"),
);
const warframeIds = new Set(warframes.map((item) => item.uniqueName));
const imageDir = path.join(root, "public", "images", "warframes");
const manifestPath = path.join(root, "public", "images", "catalog-images-manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function main() {
  fs.mkdirSync(imageDir, { recursive: true });
  manifest.images ||= {};
  let downloaded = 0;
  const missing = [];

  for (const item of supplemental) {
    if (!warframeIds.has(item.uniqueName)) {
      throw new Error(`Supplemental Warframe missing from master list: ${item.name}`);
    }
    const outputName = `${slug(item.name)}.webp`;
    const outputPath = path.join(imageDir, outputName);
    const localImage = `/images/warframes/${outputName}`;

    if (!fs.existsSync(outputPath)) {
      const source = new URL(item.imageUrl);
      if (source.hostname !== "wiki.warframe.com") {
        throw new Error(`Unexpected image host for ${item.name}: ${source.hostname}`);
      }
      try {
        const response = await fetch(source, {
          headers: { "User-Agent": "wrfwiki-supplemental-warframe-images/1.0" },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        await sharp(Buffer.from(await response.arrayBuffer()))
          .resize(620, 620, { fit: "contain", background: "#101418" })
          .webp({ quality: 82 })
          .toFile(outputPath);
        downloaded++;
        console.log(`Downloaded ${outputName}`);
      } catch (error) {
        missing.push({ name: item.name, reason: error.message });
        console.error(`${item.name}: ${error.message}`);
        continue;
      }
    }

    manifest.images[item.uniqueName] = localImage;
  }

  const availableCount = warframes.filter((item) => {
    const imagePath = manifest.images[item.uniqueName];
    return imagePath && fs.existsSync(path.join(root, "public", imagePath.replace(/^\/+/, "")));
  }).length;
  manifest.generatedAt = new Date().toISOString();
  manifest.categories ||= {};
  manifest.categories.warframes = {
    total: warframes.length,
    existing: availableCount - downloaded,
    downloaded,
    missing,
  };
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(JSON.stringify({ total: warframes.length, available: availableCount, downloaded, missing }, null, 2));
  if (missing.length) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
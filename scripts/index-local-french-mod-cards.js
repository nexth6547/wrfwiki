const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const incomingDir = path.join(root, "public", "images", "mods-fr-incoming");
const outputDir = path.join(root, "public", "images", "mods-fr");
const itemsPath = path.join(root, "data", "enriched", "mods.json");
const inventoryPath = path.join(root, "data", "card-images-inventory.json");

fs.mkdirSync(incomingDir, { recursive: true });
fs.mkdirSync(outputDir, { recursive: true });

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalize(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function matchItem(items, fileName) {
  let stem = normalize(fileName.replace(/\.[^.]+$/, ""));
  if (stem.endsWith(" fr")) stem = stem.slice(0, -3).trim();
  stem = stem.replace(/-fr$/, "");
  return items.find((item) => {
    const candidates = [
      item.name,
      item.nameFr,
      item.translations?.fr?.name,
    ].filter(Boolean);
    return candidates.some((name) =>
      normalize(name) === stem ||
      normalize(name).replaceAll(" ", "-") === stem ||
      stem === slug(name),
    );
  });
}

(async () => {
  const items = JSON.parse(fs.readFileSync(itemsPath, "utf8"));
  const indexed = [];
  const ignored = [];

  for (const name of fs.readdirSync(incomingDir)) {
    const source = path.join(incomingDir, name);
    if (!fs.statSync(source).isFile()) continue;
    if (!/\.(png|jpe?g|webp)$/i.test(name)) {
      ignored.push({ file: name, reason: "unsupported_extension" });
      continue;
    }
    const item = matchItem(items, name);
    if (!item) {
      ignored.push({ file: name, reason: "no_matching_mod_name" });
      continue;
    }
    const id = slug(item.name);
    const output = path.join(outputDir, `${id}-fr.webp`);
    await sharp(source)
      .resize(310, 453, { fit: "contain", background: "#101418" })
      .webp({ quality: 88 })
      .toFile(output);
    item.cardImageFr = `/images/mods-fr/${id}-fr.webp`;
    item.cardImageFrSource = {
      sourceFile: name,
      importedAt: new Date().toISOString(),
      verified: true,
    };
    indexed.push({
      file: name,
      name: item.name,
      nameFr: item.nameFr,
      output: item.cardImageFr,
    });
  }

  fs.writeFileSync(itemsPath, `${JSON.stringify(items, null, 2)}\n`);

  const inventory = fs.existsSync(inventoryPath)
    ? JSON.parse(fs.readFileSync(inventoryPath, "utf8"))
    : {};
  const downloadedList = (inventory.mods?.downloadedList || []).filter(
    (entry) => !indexed.some((entry2) => entry2.name === entry.name),
  );
  for (const entry of indexed) {
    const item = items.find((candidate) => candidate.name === entry.name);
    downloadedList.push({
      uniqueName: item?.uniqueName,
      name: entry.name,
      nameFr: entry.nameFr,
      file: entry.output,
      sourceFile: entry.file,
    });
  }
  const uniqueDownloaded = [...new Map(
    downloadedList.map((entry) => [entry.uniqueName || entry.name, entry]),
  ).values()];

  inventory.schemaVersion = 1;
  inventory.generatedAt = new Date().toISOString();
  inventory.source = "Targeted Fandom API or verified local imports";
  inventory.locale = "fr";
  inventory.mods = {
    total: items.length,
    downloaded: uniqueDownloaded.length,
    missing: items.length - uniqueDownloaded.length,
    downloadedList: uniqueDownloaded,
    missingList: items
      .filter((item) => !uniqueDownloaded.some((entry) =>
        (entry.uniqueName || "") === item.uniqueName ||
        entry.name === item.name,
      ))
      .map((item) => ({
        uniqueName: item.uniqueName,
        name: item.name,
        nameFr: item.nameFr,
        reason: "official_fr_card_not_verified",
      })),
  };
  fs.writeFileSync(inventoryPath, `${JSON.stringify(inventory, null, 2)}\n`);

  console.log(JSON.stringify({ indexed, ignored }, null, 2));
})();

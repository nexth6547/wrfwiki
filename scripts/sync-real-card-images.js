const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const CANCELLED_ARCANE_NAMES = new Set([
  "Arcane Defense",
  "Arcane Detoxifier",
  "Arcane Liquid",
  "Arcane Protection",
  "Arcane Shield",
  "Arcane Survival",
  "Arcane Temperance",
]);

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function syncCategory(category) {
  const dir = path.join(root, "public", "images", category);
  const itemsPath = path.join(root, "data", "enriched", `${category}.json`);
  if (!fs.existsSync(dir) || !fs.existsSync(itemsPath)) return { total: 0, en: 0, fr: 0 };

  const items = JSON.parse(fs.readFileSync(itemsPath, "utf8"));
  let enCount = 0;
  let frCount = 0;

  for (const item of items) {
    if (category === "arcanes" &&
      (CANCELLED_ARCANE_NAMES.has(item.name) ||
       item.name === "Arcane" ||
       !item.rarity)) {
      continue;
    }
    const id = slug(item.name);
    const enCandidates = [
      path.join(dir, `${id}-en.webp`),
      path.join(dir, `${id}-en.png`),
    ];
    const frCandidates = [
      path.join(dir, `${id}-fr.webp`),
      path.join(dir, `${id}-fr.png`),
      path.join(root, "public", "images", "mods-fr", `${id}-fr.webp`),
      path.join(root, "public", "images", "mods-fr", `${id}-fr.png`),
    ];

    const enFile = enCandidates.find((candidate) => fs.existsSync(candidate));
    const frFile = frCandidates.find((candidate) => fs.existsSync(candidate));
    const verifiedFrenchMap = {
      "/Lotus/Upgrades/Mods/Shotgun/Expert/WeaponFreezeDamageModExpert":
        path.join(dir, "etreinte-glaciale-accrue-fr.webp"),
    };
    const mappedFr = verifiedFrenchMap[item.uniqueName];
    const resolvedFrFile =
      frFile ||
      (mappedFr && fs.existsSync(mappedFr) ? mappedFr : null);

    item.cardImageEn = enFile
      ? `/images/${category}/${path.basename(enFile)}`
      : null;
    if (resolvedFrFile) {
      const relative =
        resolvedFrFile.includes(path.join(root, "public", "images", "mods-fr"))
          ? `/images/mods-fr/${path.basename(resolvedFrFile)}`
          : `/images/${category}/${path.basename(resolvedFrFile)}`;
      item.cardImageFr = relative;
    } else {
      item.cardImageFr = null;
    }

    if (item.cardImageEn) enCount++;
    if (item.cardImageFr) frCount++;
  }

  fs.writeFileSync(itemsPath, `${JSON.stringify(items, null, 2)}\n`);
  return { total: items.length, en: enCount, fr: frCount };
}

const result = {
  mods: syncCategory("mods"),
  arcanes: syncCategory("arcanes"),
};

fs.writeFileSync(
  path.join(root, "data", "card-images-inventory.json"),
  `${JSON.stringify(
    {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      note: "cardImageFr is populated only for verified local French official-card assets.",
      mods: {
        total: result.mods.total,
        en: result.mods.en,
        fr: result.mods.fr,
        downloaded: result.mods.fr,
        missing: result.mods.total - result.mods.fr,
      },
      arcanes: result.arcanes,
    },
    null,
    2,
  )}\n`,
);

console.log(JSON.stringify(result, null, 2));

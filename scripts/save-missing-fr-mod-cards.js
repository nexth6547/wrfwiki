const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const mods = JSON.parse(
  fs.readFileSync(path.join(root, "data", "enriched", "mods.json"), "utf8"),
);
const missing = mods
  .filter((item) => !item.cardImageFr)
  .map((item) => ({
    nameEn: item.name,
    nameFr: item.nameFr || item.translations?.fr?.name || null,
    uniqueName: item.uniqueName,
    type: item.type || null,
    rarity: item.rarity || null,
    reason: "Carte officielle FR locale non disponible",
  }))
  .sort((a, b) =>
    (a.nameFr || a.nameEn).localeCompare(
      b.nameFr || b.nameEn,
      "fr",
      { sensitivity: "base" },
    ),
  );

const reportDir = path.join(root, "data", "tracking");
fs.mkdirSync(reportDir, { recursive: true });
const jsonPath = path.join(reportDir, "mods-missing-fr-cards.json");
const csvPath = path.join(reportDir, "mods-missing-fr-cards.csv");

fs.writeFileSync(
  jsonPath,
  `${JSON.stringify(
    {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      total: missing.length,
      missing,
    },
    null,
    2,
  )}\n`,
);

const escape = (value) => {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};
const header = "nameEn,nameFr,uniqueName,type,rarity,reason";
const rows = missing.map((item) =>
  [
    item.nameEn,
    item.nameFr,
    item.uniqueName,
    item.type,
    item.rarity,
    item.reason,
  ].map(escape).join(","),
);
fs.writeFileSync(csvPath, `${[header, ...rows].join("\n")}\n`);

console.log(JSON.stringify({ total: missing.length, jsonPath, csvPath }, null, 2));

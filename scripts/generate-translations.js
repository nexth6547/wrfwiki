const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const i18nPath = path.join(
  root,
  "node_modules",
  "warframe-items",
  "data",
  "json",
  "i18n.json",
);
const i18n = JSON.parse(fs.readFileSync(i18nPath, "utf8"));
const inputDir = path.join(root, "data");
const outputDir = path.join(inputDir, "translations");

fs.mkdirSync(outputDir, { recursive: true });

const collections = [
  ["warframes", "master/warframes.json"],
  ["primaries", "master/primaries.json"],
  ["secondaries", "master/secondaries.json"],
  ["melee", "master/melee.json"],
  ["mods", "master/mods.json"],
  ["arcanes", "master/arcanes.json"],
];

const all = {};
let localizedNames = 0;
let localizedDescriptions = 0;

for (const [key, relativePath] of collections) {
  const items = JSON.parse(
    fs.readFileSync(path.join(inputDir, relativePath), "utf8"),
  );
  const translations = {};

  for (const item of items) {
    const entry = i18n[item.uniqueName]?.fr;
    if (!entry) continue;

    translations[item.uniqueName] = {
      name: entry.name || null,
      description: entry.description || null,
    };
    if (entry.name) localizedNames++;
    if (entry.description) localizedDescriptions++;
  }

  all[key] = translations;
  fs.writeFileSync(
    path.join(outputDir, `${key}.json`),
    `${JSON.stringify(translations, null, 2)}\n`,
  );
}

const manifest = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  source: "WFCD warframe-items i18n.json",
  language: "fr",
  localeCoverage: {
    names: localizedNames,
    descriptions: localizedDescriptions,
  },
};

fs.writeFileSync(
  path.join(outputDir, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

console.log(JSON.stringify(manifest, null, 2));

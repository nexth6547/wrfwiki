const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const i18n = JSON.parse(
  fs.readFileSync(
    path.join(
      root,
      "node_modules",
      "warframe-items",
      "data",
      "json",
      "i18n.json",
    ),
    "utf8",
  ),
);

const categories = [
  ["warframes", "data/master/warframes.json"],
  ["primaries", "data/master/primaries.json"],
  ["secondaries", "data/master/secondaries.json"],
  ["melee", "data/master/melee.json"],
  ["mods", "data/master/mods.json"],
  ["arcanes", "data/master/arcanes.json"],
];

const coverage = {};

for (const [category, relativePath] of categories) {
  const absolutePath = path.join(root, relativePath);
  const items = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  let names = 0;
  let descriptions = 0;

  for (const item of items) {
    const localized = i18n[item.uniqueName]?.fr;
    item.nameFr = localized?.name || item.name;
    item.descriptionFr = localized?.description || null;
    if (localized?.name) names++;
    if (localized?.description) descriptions++;
  }

  fs.writeFileSync(absolutePath, `${JSON.stringify(items, null, 2)}\n`);
  const csvPath = absolutePath.replace(/\.json$/, ".csv");
  if (fs.existsSync(csvPath)) {
    const escape = (value) => {
      const text = value === null || value === undefined ? "" : String(value);
      return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
    };
    const header = "name,nameFr,type,category,uniqueName,descriptionFr";
    const rows = items.map((item) =>
      [
        item.name,
        item.nameFr,
        item.type,
        item.category,
        item.uniqueName,
        item.descriptionFr,
      ]
        .map(escape)
        .join(","),
    );
    fs.writeFileSync(csvPath, `${[header, ...rows].join("\n")}\n`);
  }

  coverage[category] = {
    total: items.length,
    names,
    descriptions,
  };
}

const manifestPath = path.join(root, "data", "localization-fr.json");
fs.writeFileSync(
  manifestPath,
  `${JSON.stringify(
    {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      locale: "fr",
      source: "WFCD warframe-items i18n.json",
      coverage,
    },
    null,
    2,
  )}\n`,
);

console.log(JSON.stringify({ locale: "fr", coverage }, null, 2));

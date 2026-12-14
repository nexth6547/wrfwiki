const fs = require("node:fs");
const path = require("node:path");
const Items = require("warframe-items");

const root = path.resolve(__dirname, "..");
const outputDir = path.join(root, "data", "master");
const retrievedAt = new Date().toISOString();
const excludedWarframeUniqueNames = new Set([
  "/Lotus/Powersuits/EntratiMech/ThanoTech",
  "/Lotus/Powersuits/EntratiMech/NechroTech",
  "/Lotus/Powersuits/Excalibur/ExcaliburPrime",
]);
const sourcePackage = JSON.parse(
  fs.readFileSync(
    path.join(root, "node_modules", "warframe-items", "package.json"),
    "utf8",
  ),
);

fs.mkdirSync(outputDir, { recursive: true });

function load(category) {
  return new Items({ category: [category] });
}

function sortItems(items) {
  return [...items].sort((a, b) =>
    a.name.localeCompare(b.name, "en", { sensitivity: "base"}) ||
    a.uniqueName.localeCompare(b.uniqueName)
  );
}

function normalize(items, extra = () => ({})) {
  const seen = new Set();
  const normalized = [];

  for (const item of sortItems(items)) {
    if (!item.name || !item.uniqueName || seen.has(item.uniqueName)) continue;
    seen.add(item.uniqueName);
    normalized.push({
      name: item.name,
      nameFr: item.name,
      type: item.type || null,
      category: item.category || null,
      uniqueName: item.uniqueName,
      imageName: item.imageName || null,
      imageUrl: item.imageName
        ? `https://cdn.warframestat.us/img/${item.imageName}`
        : item.wikiaThumbnail || null,
      ...extra(item),
    });
  }

  return normalized;
}

function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function writeJson(filename, items) {
  fs.writeFileSync(
    path.join(outputDir, filename),
    `${JSON.stringify(items, null, 2)}\n`,
  );
}

function writeCsv(filename, items) {
  const columns = ["name", "type", "category", "uniqueName"];
  const header = columns.join(",");
  const rows = items.map((item) =>
    columns.map((column) => csvEscape(item[column])).join(","),
  );
  fs.writeFileSync(
    path.join(outputDir, filename),
    `${[header, ...rows].join("\n")}\n`,
  );
}

const warframes = normalize(
  load("Warframes").filter((item) => !excludedWarframeUniqueNames.has(item.uniqueName)),
);
const primaries = normalize(load("Primary"));
const secondaries = normalize(load("Secondary"));
const melee = normalize(
  load("Melee").filter((item) => item.type !== "Zaw Component"),
);
const mods = normalize(load("Mods"));
const arcanes = normalize(
  load("Arcanes").filter((item) =>
    item.name !== "Arcane" &&
    ![
      "Arcane Defense",
      "Arcane Detoxifier",
      "Arcane Liquid",
      "Arcane Protection",
      "Arcane Shield",
      "Arcane Survival",
      "Arcane Temperance",
    ].includes(item.name) &&
    item.rarity,
  ),
);

const collections = {
  warframes,
  primaries,
  secondaries,
  melee,
  mods,
  arcanes,
};

for (const [key, items] of Object.entries(collections)) {
  writeJson(`${key}.json`, items);
  writeCsv(`${key}.csv`, items);
}

const manifest = {
  schemaVersion: 1,
  generatedAt: retrievedAt,
  source: {
    name: "warframe-items",
    package: "warframe-items",
    packageVersion: sourcePackage.version,
    project: "Warframe Community Developers",
    officialWiki: "https://wiki.warframe.com/",
  },
  counts: Object.fromEntries(
    Object.entries(collections).map(([key, items]) => [key, items.length]),
  ),
  excludedFromMelee: ["Zaw Component"],
  excludedFromWarframes: [
    { name: "Bonewidow", reason: "Necramech" },
    { name: "Voidrig", reason: "Necramech" },
    { name: "Excalibur Prime", reason: "Founders exclusive; unavailable" },
  ],
};

fs.writeFileSync(
  path.join(outputDir, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

console.log(JSON.stringify(manifest, null, 2));

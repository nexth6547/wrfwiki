const fs = require("node:fs");
const path = require("node:path");
const Items = require("warframe-items");

const root = path.resolve(__dirname, "..");
const outputDir = path.join(root, "data", "master");
const retrievedAt = new Date().toISOString();
const excludedWarframeUniqueNames = new Map([
  ["/Lotus/Powersuits/PowersuitAbilities/Helminth", "Non-playable system"],
  ["/Lotus/Powersuits/Excalibur/ExcaliburPrime", "Founders exclusive; unavailable"],
]);
const supplementalWarframes = JSON.parse(
  fs.readFileSync(path.join(root, "data", "master", "warframes-supplemental.json"), "utf8"),
);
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

const sourceWarframes = load("Warframes");
const excludedFromWarframes = [];
const playableWarframes = sourceWarframes.filter((item) => {
  let reason = excludedWarframeUniqueNames.get(item.uniqueName);
  if (!reason && item.uniqueName?.startsWith("/Lotus/Powersuits/EntratiMech/")) {
    reason = "Necramech";
  }
  if (!reason && item.type !== "Warframe") {
    reason = `Not a playable Warframe (type: ${item.type || "unknown"})`;
  }
  if (!reason) return true;
  excludedFromWarframes.push({ name: item.name, uniqueName: item.uniqueName, reason });
  return false;
});
const sourceWarframeIds = new Set(playableWarframes.map((item) => item.uniqueName));
const supplementalOnly = supplementalWarframes.filter((item) => !sourceWarframeIds.has(item.uniqueName));
const supplementalById = new Map(supplementalOnly.map((item) => [item.uniqueName, item]));
const warframes = normalize(
  [...playableWarframes, ...supplementalOnly],
  (item) => {
    const supplemental = supplementalById.get(item.uniqueName);
    return supplemental
      ? {
          nameFr: supplemental.nameFr,
          imageUrl: supplemental.imageUrl,
          sourceUrl: supplemental.sourceUrl,
        }
      : {};
  },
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
  excludedFromWarframes: excludedFromWarframes.sort((a, b) => a.name.localeCompare(b.name)),
  supplementalFromOfficialWiki: supplementalOnly.map(({ name, uniqueName, sourceUrl }) => ({
    name,
    uniqueName,
    sourceUrl,
  })),
};

fs.writeFileSync(
  path.join(outputDir, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

const enrichedManifestPath = path.join(root, "data", "enriched", "manifest.json");
const enrichedManifest = JSON.parse(fs.readFileSync(enrichedManifestPath, "utf8"));
const catalogImages = JSON.parse(
  fs.readFileSync(path.join(root, "public", "images", "catalog-images-manifest.json"), "utf8"),
);
const supplementalLocalImages = supplementalWarframes.filter((item) => {
  const imagePath = catalogImages.images?.[item.uniqueName];
  return imagePath && fs.existsSync(path.join(root, "public", imagePath.replace(/^\/+/, "")));
}).length;
enrichedManifest.generatedAt = retrievedAt;
enrichedManifest.warframeCoverage = {
  source: "Official Warframe Wiki",
  supplementalCount: supplementalWarframes.length,
  supplementalNamesLocalized: supplementalWarframes.filter((item) => item.nameFr).length,
  supplementalImagesLocal: supplementalLocalImages,
  supplementalEntries: supplementalWarframes.map(({ name, nameFr, uniqueName }) => ({
    name,
    nameFr,
    uniqueName,
  })),
  excludedFromWarframes: manifest.excludedFromWarframes,
};
fs.writeFileSync(enrichedManifestPath, `${JSON.stringify(enrichedManifest, null, 2)}\n`);

console.log(JSON.stringify(manifest, null, 2));

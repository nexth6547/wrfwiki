const fs = require("node:fs");
const path = require("node:path");
const Items = require("warframe-items");

const root = path.resolve(__dirname, "..");
const outputDir = path.join(root, "data", "enriched");
fs.mkdirSync(outputDir, { recursive: true });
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

const CANCELLED_ARCANE_NAMES = new Set([
  "Arcane Defense",
  "Arcane Detoxifier",
  "Arcane Liquid",
  "Arcane Protection",
  "Arcane Shield",
  "Arcane Survival",
  "Arcane Temperance",
]);

const MOD_VENDOR_PATTERN =
  /Standing|Baro|Cetus|Entrati|Perrin|Red Veil|Steel Meridian|Arbiters|Cephalon|Hex|Syndicate/i;
const ARCANE_VENDOR_PATTERN =
  /Standing|Baro|Perrin Sequence|Red Veil|Steel Meridian|Arbiters of Hexis|Cephalon Suda|New Loka|Hex|Syndicate|Cavalero|Hok|The Quills|Onkko|Rude Zuud|Ostron|Solaris United|The Holdfasts/i;
const VERIFIED_MOD_FRENCH_CARD_FILES = new Map([
  [
    "/Lotus/Upgrades/Mods/Shotgun/Expert/WeaponFreezeDamageModExpert",
    "etreinte-glaciale-accrue-fr.webp",
  ],
]);

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getModCardImage(item, language) {
  const id = slug(item.name);
  const imagesDir = path.join(root, "public", "images");
  const directories = language === "fr"
    ? [path.join(imagesDir, "mods"), path.join(imagesDir, "mods-fr")]
    : [path.join(imagesDir, "mods")];
  const candidates = directories.flatMap((directory) =>
    ["webp", "png"].map((extension) =>
      path.join(directory, `${id}-${language}.${extension}`),
    ),
  );
  const override = language === "fr" && VERIFIED_MOD_FRENCH_CARD_FILES.has(item.uniqueName)
    ? path.join(imagesDir, "mods", VERIFIED_MOD_FRENCH_CARD_FILES.get(item.uniqueName))
    : null;
  const filePath = candidates.find((candidate) => fs.existsSync(candidate))
    || (override && fs.existsSync(override) ? override : null);
  return filePath
    ? `/${path.relative(path.join(root, "public"), filePath).split(path.sep).join("/")}`
    : null;
}

function getArcaneCardImage(name, language) {
  const filename = `${slug(name)}-${language}.webp`;
  const filePath = path.join(root, "public", "images", "arcanes", filename);
  return fs.existsSync(filePath) ? `/images/arcanes/${filename}` : null;
}

function normalizeItem(item) {
  const drops = (item.drops || []).map((drop) => ({
    location: drop.location,
    rarity: drop.rarity || null,
    chance: typeof drop.chance === "number" ? drop.chance : null,
    type: drop.type || null,
  }));
  const officialWikiName = item.name
    .replaceAll("'", "")
    .replaceAll("&", "and")
    .replace(/\s+/g, "_");
  const officialWikiUrl =
    item.wikiaUrl ||
    `https://wiki.warframe.com/w/${officialWikiName}`;
  const officialImageName = item.name
    .replaceAll("'", "")
    .replaceAll("&", "")
    .replace(/\s+/g, "");
  const officialImageUrl = item.category === "Arcanes"
    ? `https://wiki.warframe.com/images/${officialImageName}.png`
    : item.wikiaThumbnail || item.imageName
      ? `https://cdn.warframestat.us/img/${item.imageName}`
      : null;
  const vendorPattern = item.category === "Arcanes"
    ? ARCANE_VENDOR_PATTERN
    : MOD_VENDOR_PATTERN;
  let imageUrl = officialImageUrl;
  if (item.category === "Mods") {
    if (item.name === "Serration") {
      imageUrl = "https://wiki.warframe.com/images/SerrationMod.png";
    } else if (item.wikiaThumbnail) {
      imageUrl = item.wikiaThumbnail;
    } else {
      imageUrl = `https://wiki.warframe.com/images/${officialImageName}Mod.png`;
    }
  }

  return {
    name: item.name,
    nameFr: i18n[item.uniqueName]?.fr?.name || item.name,
    uniqueName: item.uniqueName,
    type: item.type || null,
    category: item.category || null,
    compatName: item.compatName || null,
    rarity: item.rarity || null,
    polarity: item.polarity || null,
    baseDrain: item.baseDrain ?? null,
    fusionLimit: item.fusionLimit ?? null,
    tradable: item.tradable ?? null,
    transmutable: item.transmutable ?? null,
    isPrime: item.isPrime ?? false,
    isAugment: item.isAugment ?? false,
    isExilus: item.isExilus ?? false,
    isUtility: item.isUtility ?? false,
    modSet: item.modSet || null,
    modSetValues: item.modSetValues || null,
    numUpgradesInSet: item.numUpgradesInSet ?? null,
    description: item.description || null,
    imageName: item.imageName || null,
    imageUrl,
    wikiThumbnail: item.wikiaThumbnail || null,
    ...(item.category === "Arcanes"
      ? {
          cardImageEn: getArcaneCardImage(item.name, "en"),
          cardImageFr: getArcaneCardImage(item.name, "en"),
        }
      : item.category === "Mods"
        ? {
            cardImageEn: getModCardImage(item, "en"),
            cardImageFr: getModCardImage(item, "fr"),
          }
      : {}),
    translations: {
      en: {
        name: item.name,
        description:
          i18n[item.uniqueName]?.en?.description ||
          item.description ||
          null,
      },
      fr: {
        name: i18n[item.uniqueName]?.fr?.name || item.name,
        description:
          i18n[item.uniqueName]?.fr?.description ||
          null,
      },
    },
    levelStats: item.levelStats || [],
    levelStatsFr: i18n[item.uniqueName]?.fr?.levelStats || [],
    stats: item.stats || [],
    acquisition: {
      drops,
      vendor: drops.filter((drop) =>
        vendorPattern.test(`${drop.location} ${drop.type}`),
      ),
      missions: drops.filter((drop) =>
        !vendorPattern.test(`${drop.location} ${drop.type}`),
      ),
      count: drops.length,
      status:
        drops.length > 0
          ? "source_data_available"
          : "not_reported_by_wfcd",
    },
    introduction: item.introduced || null,
    releaseDate: item.releaseDate || item.introduced?.date || null,
    wikiUrl: officialWikiUrl,
    wikiAvailable: item.wikiAvailable ?? false,
  };
}

function uniqueSorted(items) {
  const seen = new Set();
  return [...items]
    .sort((a, b) =>
      a.name.localeCompare(b.name, "en", { sensitivity: "base"}) ||
      a.uniqueName.localeCompare(b.uniqueName),
    )
    .filter((item) => {
      const key = `${item.name}\u001f${item.uniqueName}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function build(category) {
  const source = new Items({ category: [category] });
  const usableSource = category === "Arcanes"
    ? source.filter((item) =>
        item.name !== "Arcane" &&
        !CANCELLED_ARCANE_NAMES.has(item.name) &&
        item.rarity,
      )
    : source;
  const items = uniqueSorted(usableSource).map(normalizeItem);
  fs.writeFileSync(
    path.join(outputDir, `${category.toLowerCase()}.json`),
    `${JSON.stringify(items, null, 2)}\n`,
  );
  return items;
}

const arcaneOnly = process.argv.includes("--arcanes-only");
const mods = arcaneOnly
  ? JSON.parse(fs.readFileSync(path.join(outputDir, "mods.json"), "utf8"))
  : build("Mods");
const arcanes = build("Arcanes");
const previousManifestPath = path.join(outputDir, "manifest.json");
const previousManifest = fs.existsSync(previousManifestPath)
  ? JSON.parse(fs.readFileSync(previousManifestPath, "utf8"))
  : {};

const manifest = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  source: {
    name: "warframe-items",
    package: "warframe-items",
    project: "Warframe Community Developers",
    officialWiki: "https://wiki.warframe.com/",
  },
  counts: {
    mods: mods.length,
    arcanes: arcanes.length,
  },
  ...(previousManifest.warframeCoverage
    ? { warframeCoverage: previousManifest.warframeCoverage }
    : {}),
  acquisitionCoverage: {
    modsWithSources: mods.filter((item) => item.acquisition.count > 0).length,
    modsWithoutReportedSources: mods.filter((item) => item.acquisition.count === 0).length,
    arcanesWithSources: arcanes.filter((item) => item.acquisition.count > 0).length,
    arcanesWithoutReportedSources: arcanes.filter((item) => item.acquisition.count === 0).length,
  },
  notes: [
    "Acquisition entries are normalized from WFCD data.",
    "Items with no reported source may be market, TennoGen, event, Baro, crafting or currently incomplete dataset entries.",
    "Official Wiki URLs are retained when supplied by WFCD.",
  ],
};

fs.writeFileSync(
  path.join(outputDir, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

console.log(JSON.stringify(manifest, null, 2));

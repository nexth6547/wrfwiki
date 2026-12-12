const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const itemsPath = path.join(root, "data", "enriched", "mods.json");
const outputDir = path.join(root, "public", "images", "mods-fr");
const inventoryPath = path.join(root, "data", "card-images-inventory.json");

fs.mkdirSync(outputDir, { recursive: true });

const items = JSON.parse(fs.readFileSync(itemsPath, "utf8"));
const delayMs = Number.parseInt(process.env.CARD_DELAY_MS || "1500", 10);
const namesArg = process.env.CARD_NAMES ||
  process.argv.slice(2).join(" ").trim();
const requestedNames = namesArg
  ? namesArg.split(",").map((name) => name.trim()).filter(Boolean).slice(0, 15)
  : [];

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

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, {
      headers: {
        "User-Agent": "wrfwiki-targeted-card-fetcher/1.0",
        Accept: "application/json",
      },
    }, (response) => {
      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => {
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        } catch (error) {
          reject(error);
        }
      });
    });
    request.setTimeout(20_000, () => request.destroy(new Error("Request timeout")));
    request.on("error", reject);
  });
}

function fetchBuffer(url) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, {
      headers: { "User-Agent": "wrfwiki-targeted-card-fetcher/1.0" },
    }, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        response.resume();
        resolve(fetchBuffer(new URL(response.headers.location, url).toString()));
        return;
      }
      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      const chunks = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => resolve(Buffer.concat(chunks)));
    });
    request.setTimeout(20_000, () => request.destroy(new Error("Image timeout")));
    request.on("error", reject);
  });
}

function apiUrl(params) {
  const url = new URL("https://warframe.fandom.com/fr/api.php");
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return url.toString();
}

async function findCard(item) {
  const name = item.nameFr || item.translations?.fr?.name || item.name;
  const search = await fetchJson(apiUrl({
    action: "query",
    list: "search",
    srsearch: `"${name}"`,
    srlimit: "5",
    format: "json",
  }));
  const normalizedName = normalize(name);
  const page = (search?.query?.search || []).find(
    (entry) => normalize(entry.title) === normalizedName,
  );
  if (!page) return null;

  const files = await fetchJson(apiUrl({
    action: "query",
    prop: "images",
    titles: page.title,
    imlimit: "max",
    format: "json",
  }));
  const pageData = Object.values(files?.query?.pages || {})[0];
  const candidates = (pageData?.images || [])
    .map((image) => image.title)
    .filter((title) => /\.(png|jpe?g|webp)$/i.test(title))
    .filter((title) =>
      !/(credits|ducats|reputation|r[ée]putation|pol|glace|mod tt)/i.test(title),
    );
  const cardTitle = candidates.find((title) => {
    const fileName = normalize(title.replace(/^Fichier:/, "").replace(/\.[^.]+$/, ""));
    return fileName === normalizedName;
  });
  if (!cardTitle) return null;

  const imageInfo = await fetchJson(apiUrl({
    action: "query",
    prop: "imageinfo",
    titles: cardTitle,
    iiprop: "url",
    format: "json",
  }));
  return Object.values(imageInfo?.query?.pages || {})[0]?.imageinfo?.[0]?.url || null;
}

async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

(async () => {
  if (!requestedNames.length) {
    console.log(JSON.stringify({
      status: "idle",
      message: "No mods requested. Use CARD_NAMES=\"Dentelure,Étreinte Glaciale Accrue\" npm run download:french-mod-cards",
      limit: 15,
    }, null, 2));
    return;
  }

  const selected = requestedNames.map((name) => {
    const normalizedName = normalize(name);
    return items.find((item) =>
      normalize(item.name) === normalizedName ||
      normalize(item.nameFr || "") === normalizedName ||
      normalize(item.translations?.fr?.name || "") === normalizedName,
    );
  }).filter(Boolean).slice(0, 15);

  const downloaded = [];
  const missing = [];

  for (const item of selected) {
    try {
      const url = await findCard(item);
      if (!url) throw new Error("vraie carte FR introuvable sur la page Fandom");
      const buffer = await fetchBuffer(url);
      const id = slug(item.name);
      const output = path.join(outputDir, `${id}-fr.webp`);
      await sharp(buffer)
        .resize(310, 453, { fit: "contain", background: "#101418" })
        .webp({ quality: 88 })
        .toFile(output);
      item.cardImageFr = `/images/mods-fr/${id}-fr.webp`;
      item.cardImageFrSource = {
        sourceUrl: url,
        downloadedAt: new Date().toISOString(),
        verified: true,
      };
      downloaded.push({ name: item.name, nameFr: item.nameFr, file: item.cardImageFr });
    } catch (error) {
      item.cardImageFr = null;
      missing.push({
        name: item.name,
        nameFr: item.nameFr,
        reason: error.message,
      });
    }
    await sleep(delayMs);
  }

  fs.writeFileSync(itemsPath, `${JSON.stringify(items, null, 2)}\n`);

  let inventory = fs.existsSync(inventoryPath)
    ? JSON.parse(fs.readFileSync(inventoryPath, "utf8"))
    : {};
  const downloadedByName = new Map(
    (inventory.mods?.downloadedList || []).map((entry) => [entry.uniqueName, entry]),
  );
  for (const item of selected) {
    if (item.cardImageFr) {
      downloadedByName.set(item.uniqueName, {
        uniqueName: item.uniqueName,
        name: item.name,
        nameFr: item.nameFr,
        file: item.cardImageFr,
        sourceUrl: item.cardImageFrSource?.sourceUrl || null,
      });
    }
  }

  const downloadedList = [...downloadedByName.values()];
  inventory = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    locale: "fr",
    source: "Targeted Fandom API or verified local imports",
    mods: {
      total: items.length,
      downloaded: downloadedList.length,
      missing: items.length - downloadedList.length,
      downloadedList,
      missingList: items
        .filter((item) => !downloadedByName.has(item.uniqueName))
        .map((item) => ({
          uniqueName: item.uniqueName,
          name: item.name,
          nameFr: item.nameFr,
          reason: missing.find((entry) => entry.name === item.name)?.reason ||
            "official_fr_card_not_verified",
        })),
    },
    arcanes: inventory.arcanes || { total: 172, downloaded: 0, missing: 172 },
  };
  fs.writeFileSync(inventoryPath, `${JSON.stringify(inventory, null, 2)}\n`);

  console.log(JSON.stringify({ downloaded, missing, limit: 15, delayMs }, null, 2));
})();

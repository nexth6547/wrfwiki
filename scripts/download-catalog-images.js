const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const publicImages = path.join(root, "public", "images");
const categories = [
  ["warframes", "warframes"],
  ["primaries", "primaries"],
  ["secondaries", "secondaries"],
  ["melee", "melee"],
];
const requestDelay = 1500;
const images = {};
const reports = {};
let lastRequestAt = 0;

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getOutputName(item, duplicate) {
  const base = slug(item.name);
  if (!duplicate) return `${base}.webp`;
  const hash = item.imageName?.match(/-([a-f0-9]{10})\.[^.]+$/i)?.[1];
  const suffix = hash || slug(item.uniqueName.split("/").pop());
  return `${base}-${suffix}.webp`;
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchBuffer(url, redirects = 0) {
  if (redirects > 5) throw new Error(`Too many redirects: ${url}`);
  const wait = requestDelay - (Date.now() - lastRequestAt);
  if (wait > 0) await delay(wait);
  lastRequestAt = Date.now();

  const response = await new Promise((resolve, reject) => {
    const request = https.get(
      url,
      { headers: { "User-Agent": "wrfwiki-local-catalog-images/1.0" } },
      (result) => {
        if (result.statusCode >= 300 && result.statusCode < 400 && result.headers.location) {
          result.resume();
          resolve({ redirect: new URL(result.headers.location, url).toString() });
          return;
        }
        if (result.statusCode !== 200) {
          result.resume();
          const error = new Error(`HTTP ${result.statusCode}: ${url}`);
          error.statusCode = result.statusCode;
          reject(error);
          return;
        }
        const chunks = [];
        result.on("data", (chunk) => chunks.push(chunk));
        result.on("end", () => resolve({ buffer: Buffer.concat(chunks) }));
        result.on("error", reject);
      },
    );
    request.setTimeout(30000, () => request.destroy(new Error(`Timeout: ${url}`)));
    request.on("error", reject);
  });

  if (response.redirect) return fetchBuffer(response.redirect, redirects + 1);
  return response.buffer;
}

function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function getMetaContent(html, property) {
  const tag = html.match(
    new RegExp(`<meta\\b[^>]*property=["']og:${property}["'][^>]*>`, "i"),
  )?.[0];
  const value = tag?.match(/\bcontent=["']([^"']*)["']/i)?.[1];
  return value ? decodeHtml(value) : null;
}

function normalizeTitle(value) {
  return slug(value.replace(/\s+-\s+WARFRAME Wiki$/i, ""));
}

async function getOfficialImageUrl(item) {
  const search = new URL("https://wiki.warframe.com/w/Special:Search");
  search.searchParams.set("search", item.name);
  const html = (await fetchBuffer(search.toString())).toString("utf8");
  const title = getMetaContent(html, "title");
  const image = getMetaContent(html, "image");
  if (!title || normalizeTitle(title) !== normalizeTitle(item.name)) {
    throw new Error(`Official Wiki page not found for "${item.name}" (page title: ${title || "none"})`);
  }
  if (!image) throw new Error(`Official Wiki page has no image for "${item.name}"`);

  const imageUrl = new URL(image, "https://wiki.warframe.com");
  if (imageUrl.hostname !== "wiki.warframe.com") {
    throw new Error(`Unexpected image host for "${item.name}": ${imageUrl.hostname}`);
  }
  return imageUrl.toString();
}

async function main() {
  for (const [file, folder] of categories) {
    const items = JSON.parse(
      fs.readFileSync(path.join(root, "data", "master", `${file}.json`), "utf8"),
    );
    const nameCounts = new Map();
    for (const item of items) {
      const nameSlug = slug(item.name);
      nameCounts.set(nameSlug, (nameCounts.get(nameSlug) || 0) + 1);
    }

    const outputDir = path.join(publicImages, folder);
    fs.mkdirSync(outputDir, { recursive: true });
    const report = { total: items.length, existing: 0, downloaded: 0, missing: [] };

    for (const item of items) {
      const outputName = getOutputName(item, nameCounts.get(slug(item.name)) > 1);
      const outputPath = path.join(outputDir, outputName);
      const localImage = `/images/${folder}/${outputName}`;

      if (!fs.existsSync(outputPath)) {
        try {
          const imageUrl = await getOfficialImageUrl(item);
          const buffer = await fetchBuffer(imageUrl);
          await sharp(buffer)
            .resize(620, 620, { fit: "contain", background: "#101418" })
            .webp({ quality: 82 })
            .toFile(outputPath);
          report.downloaded++;
          console.log(`Downloaded ${folder}/${outputName}`);
        } catch (error) {
          report.missing.push({ name: item.name, reason: error.message });
          console.error(`${folder}/${item.name}: ${error.message}`);
          continue;
        }
      } else {
        report.existing++;
      }

      if (item.uniqueName) images[item.uniqueName] = localImage;
    }
    reports[folder] = report;
  }

  const manifest = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    categories: reports,
    images,
  };
  fs.writeFileSync(
    path.join(publicImages, "catalog-images-manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  const missingCount = Object.values(reports).reduce((sum, report) => sum + report.missing.length, 0);
  console.log(JSON.stringify({ categories: reports, imageMappings: Object.keys(images).length }, null, 2));
  if (missingCount) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

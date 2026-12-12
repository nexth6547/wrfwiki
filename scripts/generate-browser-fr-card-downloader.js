const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const modsPath = path.join(root, "data", "enriched", "mods.json");
const mods = JSON.parse(fs.readFileSync(modsPath, "utf8"));

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const pending = mods
  .filter((item) => !item.cardImageFr)
  .map((item) => ({
    en: item.name,
    fr: item.nameFr || item.translations?.fr?.name || item.name,
    slug: slug(item.name),
  }))
  .filter((item, index, array) =>
    array.findIndex((candidate) => candidate.slug === item.slug) === index,
  );

const scriptTemplate = `(async function warframeFrenchModCardDownloader() {
  const LOT_SIZE = 50;
  const PAUSE_MS = 1500;
  const STATE_KEY = "wrfwiki-fr-mod-cards-v1";
  const LIST_HASH = __LIST_HASH__;
  const MODS = __MODS__;

  async function loadJSZip() {
    if (window.JSZip) return window.JSZip;
    const sources = [
      "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
      "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"
    ];
    for (const source of sources) {
      try {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = source;
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
        if (window.JSZip) return window.JSZip;
      } catch (_) {}
    }
    throw new Error("JSZip n'a pas pu être chargé.");
  }

  function defaultState() {
    return { cursor: 0, lot: 1, done: {}, listHash: LIST_HASH };
  }

  let state = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
      if (!saved || saved.listHash !== LIST_HASH) return defaultState();
      return saved;
    } catch (_) {
      return defaultState();
    }
  })();

  window.stopFrenchModCardDownloader = () => {
    window.__WRFWIKI_FR_STOP__ = true;
    console.log("[WRFWIKI] Arrêt demandé après le mod actuel.");
  };
  window.resetFrenchModCardDownloader = () => {
    localStorage.removeItem(STATE_KEY);
    state = defaultState();
    console.log("[WRFWIKI] Progression remise à zéro.");
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function fetchJson(url) {
    const response = await fetch(url, {
      credentials: "same-origin",
      headers: { "Accept": "application/json" }
    });
    if (response.status === 429) throw new Error("HTTP 429");
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  }

  async function fetchBlob(url) {
    let lastError = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(url, { credentials: "same-origin" });
        if (response.status === 429) {
          lastError = new Error("HTTP 429");
          await sleep(6000 * (attempt + 1));
          continue;
        }
        if (!response.ok) throw new Error("HTTP " + response.status);
        return await response.blob();
      } catch (error) {
        lastError = error;
        await sleep(2000 * (attempt + 1));
      }
    }
    throw lastError || new Error("Téléchargement impossible");
  }

  function apiUrl(params) {
    const url = new URL("/fr/api.php", location.origin);
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    return url.toString();
  }

  async function findCard(mod) {
    const search = await fetchJson(apiUrl({
      action: "query",
      list: "search",
      srsearch: '"' + mod.fr + '"',
      srlimit: "10",
      format: "json",
      formatversion: "2"
    }));
    const normalize = (value) => value.normalize("NFKD")
      .replace(/[\\u0300-\\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
    const target = normalize(mod.fr);
    const page = (search?.query?.search || []).find((entry) => normalize(entry.title) === target);
    if (!page) throw new Error("page FR introuvable");

    const files = await fetchJson(apiUrl({
      action: "query",
      prop: "images",
      titles: page.title,
      imlimit: "max",
      format: "json",
      formatversion: "2"
    }));
    const pageData = Object.values(files?.query?.pages || {})[0];
    const candidates = (pageData?.images || [])
      .map((image) => image.title)
      .filter((title) => /\\.(png|jpe?g|webp)$/i.test(title))
      .filter((title) => !/(credits|ducats|reputation|r[ée]putation|mod tt|pol|glace)/i.test(title));
    let cardTitle = candidates.find((title) => {
      const fileName = normalize(title.replace(/^Fichier:/, "").replace(/\\.[^.]+$/, ""));
      return fileName === target;
    });
    if (!cardTitle) cardTitle = candidates.find((title) => {
      const fileName = normalize(title.replace(/^Fichier:/, "").replace(/\\.[^.]+$/, ""));
      return fileName.includes(target) || target.includes(fileName);
    });
    if (!cardTitle) throw new Error("carte FR absente sur la page");

    const info = await fetchJson(apiUrl({
      action: "query",
      prop: "imageinfo",
      titles: cardTitle,
      iiprop: "url",
      format: "json",
      formatversion: "2"
    }));
    const imageInfo = Object.values(info?.query?.pages || {})[0]?.imageinfo?.[0];
    if (!imageInfo?.url) throw new Error("URL d'image introuvable");
    return { url: imageInfo.url, fileTitle: cardTitle };
  }

  async function processLot(JSZip) {
    if (window.__WRFWIKI_FR_STOP__) {
      console.log("[WRFWIKI] Arrêt actif. Utilisez window.resetFrenchModCardDownloader() ou relancez après avoir retiré stop.");
      return;
    }
    if (state.cursor >= MODS.length) {
      console.log("[WRFWIKI] Tous les lots sont terminés.");
      localStorage.removeItem(STATE_KEY);
      return;
    }

    const lotStart = state.cursor;
    const lotEnd = Math.min(MODS.length, lotStart + LOT_SIZE);
    const zip = new JSZip();
    const report = [];
    console.log("[WRFWIKI] Lot " + state.lot + " : " + (lotStart + 1) + "-" + lotEnd + " sur " + MODS.length);

    for (let index = lotStart; index < lotEnd; index++) {
      if (window.__WRFWIKI_FR_STOP__) break;
      const mod = MODS[index];
      if (state.done[mod.slug]) {
        console.log("[12/50]".replace("12/50", (index - lotStart + 1) + "/" + (lotEnd - lotStart)) + " " + mod.fr + " : DEJA FAIT");
        state.cursor = index + 1;
        localStorage.setItem(STATE_KEY, JSON.stringify(state));
        continue;
      }
      try {
        const card = await findCard(mod);
        const blob = await fetchBlob(card.url);
        const ext = blob.type.includes("png") ? "png" : blob.type.includes("webp") ? "webp" : "jpg";
        zip.file(mod.slug + "-fr." + ext, blob);
        report.push({ name: mod.en, nameFr: mod.fr, status: "OK", source: card.url, file: mod.slug + "-fr." + ext });
        state.done[mod.slug] = true;
        console.log("[" + (index - lotStart + 1) + "/" + (lotEnd - lotStart) + "] " + mod.fr + " : OK");
      } catch (error) {
        report.push({ name: mod.en, nameFr: mod.fr, status: "MANQUANT", reason: error.message });
        console.warn("[" + (index - lotStart + 1) + "/" + (lotEnd - lotStart) + "] " + mod.fr + " : MANQUANT (" + error.message + ")");
      }
      state.cursor = index + 1;
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      await sleep(PAUSE_MS);
    }

    zip.file("rapport-lot-" + state.lot + ".json", JSON.stringify(report, null, 2));
    const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "mods-fr-lot-" + state.lot + ".zip";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);

    state.lot++;
    state.cursor = lotEnd;
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
    console.log("[WRFWIKI] Lot " + (state.lot - 1) + " ZIP téléchargé : " + link.download);

    if (!window.__WRFWIKI_FR_STOP__ && state.cursor < MODS.length) {
      console.log("[WRFWIKI] Prochain lot automatique dans 8 secondes...");
      setTimeout(() => processLot(JSZip), 8000);
    }
  }

  const JSZip = await loadJSZip();
  console.log("[WRFWIKI] Cartes FR restantes : " + MODS.length + " ; progression locale : " + state.cursor + "/" + MODS.length);
  await processLot(JSZip);
})();
`;

const output = path.join(root, "scripts", "browser-french-mod-card-downloader.js");
fs.writeFileSync(
  output,
  scriptTemplate
    .replace("__LIST_HASH__", JSON.stringify(`${mods.length}:${pending.length}:${pending[0]?.slug || ""}:${pending.at(-1)?.slug || ""}`))
    .replace("__MODS__", JSON.stringify(pending, null, 2)),
);

console.log(JSON.stringify({
  output: "scripts/browser-french-mod-card-downloader.js",
  totalModsInProject: mods.length,
  alreadyPresent: mods.length - pending.length,
  pendingFrenchCards: pending.length,
  lotCount: Math.ceil(pending.length / 50),
  firstLot: pending.slice(0, 50).map((item) => item.fr),
}, null, 2));

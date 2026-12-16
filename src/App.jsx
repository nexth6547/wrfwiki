import { useEffect, useMemo, useState } from "react";
import manifest from "../data/master/manifest.json";
import warframes from "../data/master/warframes.json";
import primaries from "../data/master/primaries.json";
import secondaries from "../data/master/secondaries.json";
import melee from "../data/master/melee.json";
import mods from "../data/master/mods.json";
import arcanes from "../data/master/arcanes.json";
import enrichedMods from "../data/enriched/mods.json";
import enrichedArcanes from "../data/enriched/arcanes.json";
import mesa from "../data/warframes/mesa.json";
import saryn from "../data/warframes/saryn.json";
import ash from "../data/warframes/ash.json";
import abilityManifest from "../public/images/abilities-manifest.json";
import catalogImageManifest from "../public/images/catalog-images-manifest.json";
import warframeTranslations from "../data/translations/warframes.json";
import primaryTranslations from "../data/translations/primaries.json";
import secondaryTranslations from "../data/translations/secondaries.json";
import meleeTranslations from "../data/translations/melee.json";
import modTranslations from "../data/translations/mods.json";
import arcaneTranslations from "../data/translations/arcanes.json";
import uiAssets from "../public/assets/manifest.json";

const translationMaps = {
  warframes: warframeTranslations,
  primaries: primaryTranslations,
  secondaries: secondaryTranslations,
  melee: meleeTranslations,
  mods: modTranslations,
  arcanes: arcaneTranslations,
};

const uiFr = {
  home: "Accueil",
  detail: "Fiches détaillées",
  catalog: "Catalogue",
  collections: "Collections",
  localData: "Données locales",
  synced: "Synchronisé le",
  terminal: "Terminal",
  archives: "Archives",
  encyclopedia: "ENCYCLOPÉDIE TENNO",
  heroLine1: "La connaissance est",
  heroLine2: "une arme.",
  heroText: "Explorez les Warframes, les arsenaux et les optimisations vérifiées.",
  collectionsTitle: "Archives principales",
  explore: "Tout explorer",
  verifiedTitle: "Dossiers vérifiés",
  verified: "VÉRIFIÉ",
  masterCatalog: "CATALOGUE MAÎTRE",
  search: "Rechercher...",
  name: "Nom",
  type: "Type",
  rarity: "Rareté",
  uniqueId: "Identifiant unique",
  acquisition: "Obtention",
  sourceMissing: "Source non renseignée",
  sourceCount: "sources",
  phase: "Phase 2 · Fiches",
  entryCount: "entrées",
};

function appText(language, key) {
  if (language === "fr") return uiFr[key] || key;
  if (language === "en") {
    const en = {
      home: "Home", detail: "Detailed records", catalog: "Catalog", collections: "Collections",
      localData: "Local data", synced: "Synced", terminal: "Terminal", archives: "Archives",
      encyclopedia: "TENNO ENCYCLOPEDIA", heroLine1: "Knowledge is", heroLine2: "a weapon.",
      heroText: "Explore Warframes, arsenals and verified optimizations.", collectionsTitle: "Main archives",
      explore: "Explore all", verifiedTitle: "Verified dossiers", verified: "VERIFIED",
      masterCatalog: "MASTER CATALOG", search: "Search...", name: "Name", type: "Type",
      rarity: "Rarity", uniqueId: "Unique identifier", acquisition: "Acquisition",
      sourceMissing: "Source not reported", sourceCount: "sources", phase: "Phase 2 · Records",
      entryCount: "entries",
    };
    return en[key] || key;
  }
  const textFr = uiFr[key] || key;
  if (key === "heroLine1") return "La connaissance est / Knowledge is";
  if (key === "heroLine2") return "une arme. / a weapon.";
  return textFr;
}

function ItemName({ item, catalogId, language }) {
  const translation = translationMaps[catalogId]?.[item.uniqueName];
  const french = item.nameFr || translation?.name;
  if (!french || language === "en") return <>{item.name}</>;
  if (language === "fr") return <>{french}</>;
  return (
    <>
      <span>{item.name}</span>
      <small className="item-name-fr">{french}</small>
    </>
  );
}

const catalogs = [
  { id: "warframes", label: "Warframes", items: warframes, count: manifest.counts.warframes },
  { id: "primaries", label: "Armes principales", items: primaries, count: manifest.counts.primaries },
  { id: "secondaries", label: "Armes secondaires", items: secondaries, count: manifest.counts.secondaries },
  { id: "melee", label: "Armes de mêlée", items: melee, count: manifest.counts.melee },
  { id: "mods", label: "Mods", items: mods, count: manifest.counts.mods },
  { id: "arcanes", label: "Arcanes", items: arcanes, count: manifest.counts.arcanes },
];

const acquisitionMissionNamesFr = {
  skirmish: "Escarmouche",
  exterminate: "Extermination",
  capture: "Capture",
  rescue: "Sauvetage",
  sabotage: "Sabotage",
  defense: "Défense",
  "mobile defense": "Défense mobile",
  survival: "Survie",
  spy: "Espionnage",
  interception: "Interception",
  excavation: "Excavation",
  disruption: "Perturbation",
  defection: "Défection",
  assassination: "Assassinat",
  hijack: "Détournement",
  "infested salvage": "Récupération infestée",
  arena: "Arène",
  volatile: "Volatilité",
};

const acquisitionPlanetNamesFr = {
  mercury: "Mercure",
  venus: "Vénus",
  earth: "Terre",
  mars: "Mars",
  phobos: "Phobos",
  deimos: "Déimos",
  ceres: "Cérès",
  jupiter: "Jupiter",
  europa: "Europe",
  saturn: "Saturne",
  uranus: "Uranus",
  neptune: "Neptune",
  pluto: "Pluton",
  eris: "Éris",
  sedna: "Sedna",
  lua: "Lua",
  void: "Néant",
};

function formatAcquisitionLocation(location, language) {
  const normalized = location.replace(
    /\bRot(?:ation)?\.?\s+([A-C])\b/gi,
    (_, rotation) => `Rotation ${rotation.toUpperCase()}`,
  );
  if (language !== "fr") return normalized;

  return normalized
    .replace(/^([^/]+)\//, (_, planet) => `${acquisitionPlanetNamesFr[planet.toLowerCase()] || planet}/`)
    .replace(/\(([^)]+)\)/g, (_, mission) =>
      `(${acquisitionMissionNamesFr[mission.trim().toLowerCase().replace(/\s+/g, " ")] || mission.trim()})`,
    );
}

function formatAcquisitionRarity(rarity, language) {
  if (language !== "fr" || !rarity) return rarity;
  return ({
    common: "Commun",
    uncommon: "Peu commun",
    rare: "Rare",
    "ultra rare": "Très rare",
    "very rare": "Très rare",
    legendary: "Légendaire",
  })[rarity.toLowerCase()] || rarity;
}

function StatBar({ label, value, fill = value, accent = false }) {
  return (
    <div className="stat-bar">
      <div className="stat-bar__head">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="stat-bar__track">
        <span className={accent ? "accent" : ""} style={{ width: `${Math.min(100, Math.max(0, fill))}%` }} />
      </div>
    </div>
  );
}

function App() {
  const [section, setSection] = useState("home");
  const [detailsExpanded, setDetailsExpanded] = useState(true);
  const [query, setQuery] = useState("");
  const [catalogId, setCatalogId] = useState("warframes");
  const [language, setLanguage] = useState("fr");
  const [selectedDetail, setSelectedDetail] = useState(null);

  const activeCatalog = catalogs.find((catalog) => catalog.id === catalogId);
  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return activeCatalog.items.slice(0, 80);
    const translations = translationMaps[activeCatalog.id] || {};
    return activeCatalog.items
      .filter((item) => {
        const french = translations[item.uniqueName]?.name || "";
        return item.name.toLowerCase().includes(normalized)
          || french.toLowerCase().includes(normalized);
      })
      .slice(0, 80);
  }, [activeCatalog, query]);

  function openCatalog(id) {
    setCatalogId(id);
    setQuery("");
    setSection("catalog");
  }

  function openDetailedWarframe(name) {
    const sections = {
      Mesa: "mesa",
      "Mesa Prime": "mesaPrime",
      Ash: "ash",
      "Ash Prime": "ashPrime",
    };
    if (sections[name]) setSection(sections[name]);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setSection("home")} aria-label="Accueil">
          <span className="brand-mark">O</span>
          <span>ORDIS</span>
        </button>

        <div className="language-switch" aria-label="Language">
          <button className={language === "fr" ? "active" : ""} onClick={() => setLanguage("fr")}>FR</button>
          <button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
        </div>

        <nav className="nav">
          <button className={section === "home" ? "active" : ""} onClick={() => setSection("home")}>
            <span className="nav-icon">⌂</span> {appText(language, "home")}
          </button>
          <div className="nav-detail-group">
            <button
              type="button"
              className="nav-detail-heading"
              aria-expanded={detailsExpanded}
              aria-controls="detailed-warframe-links"
              onClick={() => setDetailsExpanded((expanded) => !expanded)}
            >
              <span><span className="nav-icon">◇</span> {appText(language, "detail")}</span>
              <span className="nav-count">4</span>
              <span className="nav-chevron" aria-hidden="true">{detailsExpanded ? "⌄" : "›"}</span>
            </button>
            <div className="nav-detail-links" id="detailed-warframe-links" hidden={!detailsExpanded}>
              <button className={section === "mesa" ? "active" : ""} onClick={() => openDetailedWarframe("Mesa")}>Mesa</button>
              <button className={section === "mesaPrime" ? "active" : ""} onClick={() => openDetailedWarframe("Mesa Prime")}>Mesa Prime</button>
              <button className={section === "ash" ? "active" : ""} onClick={() => openDetailedWarframe("Ash")}>Ash</button>
              <button className={section === "ashPrime" ? "active" : ""} onClick={() => openDetailedWarframe("Ash Prime")}>Ash Prime</button>
            </div>
          </div>
          <button className={section === "catalog" ? "active" : ""} onClick={() => openCatalog("warframes")}>
            <span className="nav-icon">▦</span> {appText(language, "catalog")}
          </button>
        </nav>

        <div className="sidebar-section">
          <p>{appText(language, "collections")}</p>
          {catalogs.map((catalog) => (
            <button
              className={section === "catalog" && catalogId === catalog.id ? "collection active" : "collection"}
              key={catalog.id}
              onClick={() => openCatalog(catalog.id)}
            >
              <span>{catalog.label}</span>
              <b>{catalog.count}</b>
            </button>
          ))}
        </div>

        <div className="sidebar-footer">
          <span className="status-dot" />
          <div>
            <strong>{appText(language, "localData")}</strong>
            <small>{appText(language, "synced")} 12 déc. 2026</small>
          </div>
        </div>
      </aside>

      <main>
        {section === "home" && (
          <Home
            onOpenMesa={() => openDetailedWarframe("Mesa")}
            onOpenCatalog={openCatalog}
            language={language}
          />
        )}
        {section === "mesa" && <MesaDetail language={language} variantName="Mesa" />}
        {section === "mesaPrime" && <MesaDetail language={language} variantName="Mesa Prime" />}
        {section === "ash" && <AshDetail language={language} variantName="Ash" />}
        {section === "ashPrime" && <AshDetail language={language} variantName="Ash Prime" />}
        {section === "catalog" && (
          <Catalog
            catalog={activeCatalog}
            items={activeCatalog.items}
            query={query}
            onQuery={setQuery}
            onOpenWarframeDetail={catalogId === "warframes" ? openDetailedWarframe : null}
            language={language}
            onOpenDetail={(item, kind) => {
              setSelectedDetail({ item, kind });
              setSection("item");
            }}
          />
        )}
        {section === "item" && selectedDetail && (
          <ItemDetail
            item={selectedDetail.item}
            kind={selectedDetail.kind}
            language={language}
            onBack={() => setSection("catalog")}
          />
        )}
        {section === "saryn" && <SarynDetail language={language} />}
      </main>
    </div>
  );
}

function Home({ onOpenMesa, onOpenCatalog, language }) {
  return (
    <div className="page home-page">
      <header className="topbar">
        <div className="crumb"><span>{appText(language, "terminal")}</span><b>/</b><strong>{appText(language, "home")}</strong></div>
        <span className="phase">{appText(language, "phase")}</span>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-copy">
          <span className="eyebrow">{appText(language, "encyclopedia")}</span>
          <h1>{language === "both" ? (
            <>La connaissance est / Knowledge is<br /><em>une arme. / a weapon.</em></>
          ) : (
            <>{appText(language, "heroLine1")}<br /><em>{appText(language, "heroLine2")}</em></>
          )}</h1>
          <p>{appText(language, "heroText")}</p>
        </div>
        <div className="hero-art">
          <img
            src="/images/hero/warframe-tau-keyart.webp"
            alt="Illustration officielle de Warframe : Tau"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="collection-panel">
        <div className="section-heading">
          <div>
            <span className="kicker">01 / COLLECTIONS</span>
            <h2>{appText(language, "collectionsTitle")}</h2>
          </div>
          <button onClick={() => onOpenCatalog("warframes")}>{appText(language, "explore")} <span>↗</span></button>
        </div>

        <div className="collection-grid">
          {catalogs.slice(0, 4).map((catalog, index) => (
            <button className="collection-card" key={catalog.id} onClick={() => onOpenCatalog(catalog.id)}>
              <span className="card-index">0{index + 1}</span>
              <span className="card-glyph">{["W", "P", "S", "M"][index]}</span>
              <div>
                <h3>{catalog.label}</h3>
                <p>{catalog.count} fiches</p>
              </div>
              <span className="card-arrow">→</span>
            </button>
          ))}
        </div>
      </section>

      <section className="featured">
        <div className="section-heading">
          <div>
            <span className="kicker">02 / ENRICHIES</span>
            <h2>{appText(language, "verifiedTitle")}</h2>
          </div>
        </div>
        <button className="mesa-feature" onClick={onOpenMesa}>
          <div className="mesa-sigil">M</div>
          <div className="mesa-feature-copy">
            <span>WARFRAME · DPS</span>
            <h3>Mesa <small>+ Mesa Prime</small></h3>
            <p>Gunslinger · Peacemaker · Stat priority · Acquisition</p>
          </div>
          <span className="verified">✓ {appText(language, "verified")}</span>
          <span className="feature-arrow">↗</span>
        </button>
      </section>
    </div>
  );
}

function Catalog({ catalog, items, query, onQuery, onOpenWarframeDetail, language, onOpenDetail }) {
  const enriched = catalog.id === "mods"
    ? enrichedMods
    : catalog.id === "arcanes"
      ? enrichedArcanes
      : null;
  const [rarityFilter, setRarityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [polarityFilter, setPolarityFilter] = useState("");
  const [cardFilter, setCardFilter] = useState("all");
  const [sortMode, setSortMode] = useState("name-asc");
  const [viewMode, setViewMode] = useState("grid");
  const [visibleCount, setVisibleCount] = useState(80);

  useEffect(() => {
    setRarityFilter("");
    setCategoryFilter("");
    setPolarityFilter("");
    setCardFilter("all");
    setSortMode("name-asc");
    setViewMode("grid");
    setVisibleCount(80);
  }, [catalog.id]);

  const sourceItems = enriched || items;

  function broadCategory(detail) {
    const type = `${detail.type || ""} ${detail.compatName || ""}`.toLowerCase();
    if (type.includes("warframe") || type.includes("aura")) return "Warframe";
    if (type.includes("rifle") || type.includes("shotgun") || type.includes("primary")) return "Principale";
    if (type.includes("pistol") || type.includes("secondary") || type.includes("throwing")) return "Secondaire";
    if (type.includes("melee") || type.includes("stance") || type.includes("gunblade") || type.includes("sword") || type.includes("blade")) return "Mêlée";
    if (type.includes("companion") || type.includes("beast") || type.includes("sentinel") || type.includes("kavat") || type.includes("kubrow") || type.includes("hound")) return "Compagnon";
    if (type.includes("archwing") || type.includes("archgun") || type.includes("arch-melee")) return "Archwing";
    if (type.includes("k-drive")) return "K-Drive";
    if (type.includes("railjack")) return "Railjack";
    if (type.includes("necramech")) return "Necramech";
    if (type.includes("zaw")) return "Zaw";
    return detail.compatName || detail.type || "Autre";
  }

  const rarityRank = { Common: 1, Uncommon: 2, Rare: 3, Legendary: 4 };
  const displayName = (item) =>
    language === "fr"
      ? item.nameFr || item.translations?.fr?.name || item.name
      : item.name;

  const filterOptions = useMemo(() => {
    const rarities = [...new Set(sourceItems.map((item) => item.rarity).filter(Boolean))].sort();
    const categories = [...new Set(sourceItems.map((item) => broadCategory(item)).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, "fr"));
    const polarities = [...new Set(sourceItems.map((item) => item.polarity).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, "fr"));
    return { rarities, categories, polarities };
  }, [sourceItems, catalog.id]);

  const duplicateCounts = useMemo(() => {
    const counts = {};
    for (const item of sourceItems) {
      const key = `${displayName(item)}\u001f${item.type || ""}`;
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, [sourceItems, language]);

  const duplicateCountFor = (item) =>
    duplicateCounts[`${displayName(item)}\u001f${item.type || ""}`] || 1;

  const cardAvailable = (item) => {
    if (catalog.id === "arcanes") {
      return Boolean(language === "fr" ? item.cardImageFr || item.cardImageEn : item.cardImageEn);
    }
    return language === "fr" ? Boolean(item.cardImageFr) : Boolean(item.cardImageEn);
  };

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = sourceItems.filter((item) => {
      if (normalized) {
        const nameFr = item.nameFr || item.translations?.fr?.name || "";
        const haystack = `${item.name} ${nameFr} ${item.uniqueName || ""}`.toLowerCase();
        if (!haystack.includes(normalized)) return false;
      }
      if (rarityFilter && item.rarity !== rarityFilter) return false;
      if (categoryFilter && broadCategory(item) !== categoryFilter) return false;
      if (polarityFilter && item.polarity !== polarityFilter) return false;
      if (cardFilter === "yes" && !cardAvailable(item)) return false;
      if (cardFilter === "no" && cardAvailable(item)) return false;
      return true;
    });

    return [...result].sort((a, b) => {
      if (sortMode === "name-desc") return displayName(b).localeCompare(displayName(a), language === "fr" ? "fr" : "en");
      if (sortMode === "rarity") {
        return (rarityRank[b.rarity] || 0) - (rarityRank[a.rarity] || 0)
          || displayName(a).localeCompare(displayName(b), language === "fr" ? "fr" : "en");
      }
      if (sortMode === "image") {
        return Number(cardAvailable(b)) - Number(cardAvailable(a))
          || displayName(a).localeCompare(displayName(b), language === "fr" ? "fr" : "en");
      }
      return displayName(a).localeCompare(displayName(b), language === "fr" ? "fr" : "en");
    });
  }, [sourceItems, query, rarityFilter, categoryFilter, polarityFilter, cardFilter, sortMode, language, catalog.id]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const duplicateVariants = Object.values(duplicateCounts).filter((count) => count > 1).length;

  const renderCardImage = (item) => {
    const imageClass = catalog.id === "warframes"
      ? "catalog-card-image warframe-portrait"
      : "catalog-card-image";
    if (catalog.id === "arcanes") {
      const card = language === "fr"
        ? item.cardImageFr || item.cardImageEn
        : item.cardImageEn;
      return card
        ? <img className={imageClass} src={card} alt="" loading="lazy" />
        : <span className="catalog-card-missing">—</span>;
    }
    if (catalog.id !== "mods") {
      const localImage = item.localImage || catalogImageManifest.images?.[item.uniqueName];
      return localImage
        ? <img className={imageClass} src={localImage} alt="" loading="lazy" />
        : <span className="catalog-card-missing">—</span>;
    }
    const card = language === "fr" ? item.cardImageFr : item.cardImageEn;
    return card
      ? <img className={imageClass} src={card} alt="" loading="lazy" />
      : <span className="catalog-card-missing">—</span>;
  };

  const openItem = (item) => {
    const hasDetailedPage = catalog.id === "warframes"
      && ["Mesa", "Mesa Prime", "Ash", "Ash Prime"].includes(item.name);
    if (hasDetailedPage) return onOpenWarframeDetail(item.name);
    if (catalog.id === "warframes" && item.name === "Saryn") return setSection("saryn");
    if (catalog.id === "mods" || catalog.id === "arcanes") {
      return onOpenDetail(item, catalog.id === "arcanes" ? "arcane" : "mod");
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div className="crumb"><span>{appText(language, "archives")}</span><b>/</b><strong>{catalog.label}</strong></div>
        <span className="phase">{catalog.count} {appText(language, "entryCount")}</span>
      </header>
      <section className="catalog-page">
        <div className="catalog-heading">
          <div>
            <span className="kicker">{appText(language, "masterCatalog")}</span>
            <h1>{catalog.label}</h1>
          </div>
          <div className="catalog-heading-actions">
            {catalog.id !== "mods" && (
              <label className="search catalog-search">
                <span>⌕</span>
                <input
                  value={query}
                  onChange={(event) => { onQuery(event.target.value); setVisibleCount(80); }}
                  placeholder={appText(language, "search")}
                />
              </label>
            )}
            <div className="view-switch" aria-label="Affichage">
              <button className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")} title="Grille">▦</button>
              <button className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")} title="Liste">≡</button>
            </div>
          </div>
        </div>

        {catalog.id === "mods" && (
          <div className="catalog-filterbar">
            <label className="catalog-search">
              <span>⌕</span>
              <input
                value={query}
                onChange={(event) => { onQuery(event.target.value); setVisibleCount(80); }}
                placeholder={language === "fr" ? "Rechercher un mod..." : "Search mod..."}
              />
            </label>
            <select value={rarityFilter} onChange={(event) => { setRarityFilter(event.target.value); setVisibleCount(80); }}>
              <option value="">Toutes les raretés</option>
              {filterOptions.rarities.map((rarity) => <option key={rarity} value={rarity}>{rarity}</option>)}
            </select>
            <select value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setVisibleCount(80); }}>
              <option value="">Toutes les catégories</option>
              {filterOptions.categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
            <select value={polarityFilter} onChange={(event) => { setPolarityFilter(event.target.value); setVisibleCount(80); }}>
              <option value="">Toutes les polarités</option>
              {filterOptions.polarities.map((polarity) => <option key={polarity} value={polarity}>{polarity}</option>)}
            </select>
            <select value={cardFilter} onChange={(event) => { setCardFilter(event.target.value); setVisibleCount(80); }}>
              <option value="all">Carte FR/EN : toutes</option>
              <option value="yes">Carte disponible : oui</option>
              <option value="no">Carte disponible : non</option>
            </select>
            <select value={sortMode} onChange={(event) => setSortMode(event.target.value)}>
              <option value="name-asc">Nom A → Z</option>
              <option value="name-desc">Nom Z → A</option>
              <option value="rarity">Rareté</option>
              <option value="image">Disponibilité image</option>
            </select>
          </div>
        )}

        <div className="catalog-result-summary">
          <span><strong>{filteredItems.length}</strong> résultat{filteredItems.length > 1 ? "s" : ""}</span>
          {catalog.id === "mods" && duplicateVariants > 0 && (
            <span className="duplicate-note">{duplicateVariants} noms ont plusieurs entrées distinctes ; les variantes restent séparées.</span>
          )}
        </div>

        {viewMode === "grid" ? (
          <div className="catalog-card-grid">
            {visibleItems.map((item) => (
              <button className="mod-catalog-card" key={item.uniqueName} onClick={() => openItem(item)}>
                <div className="mod-catalog-image">{renderCardImage(item)}</div>
                <div className="mod-catalog-info">
                  <strong>{displayName(item)}</strong>
                  <span>{item.rarity || "Rareté inconnue"}</span>
                  <small>{broadCategory(item)}</small>
                  {catalog.id === "mods" && duplicateCountFor(item) > 1 && (
                    <b className="variant-count">{duplicateCountFor(item)} variantes</b>
                  )}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="catalog-table">
            <div className="table-head">
              <span>Visuel</span>
              <span>{appText(language, "name")}</span>
              <span>{enriched ? appText(language, "rarity") : appText(language, "type")}</span>
              <span>{enriched ? appText(language, "acquisition") : appText(language, "uniqueId")}</span>
            </div>
            {visibleItems.map((item) => {
              const hasDetailedPage = catalog.id === "warframes"
                && ["Mesa", "Mesa Prime", "Ash", "Ash Prime"].includes(item.name);
              return (
                <button
                  className="table-row"
                  key={item.uniqueName}
                  onClick={() => openItem(item)}
                >
                  {renderCardImage(item)}
                  <strong>
                    {displayName(item)}
                    {catalog.id === "mods" && duplicateCountFor(item) > 1 && (
                      <small className="variant-inline">{duplicateCountFor(item)} variantes</small>
                    )}
                  </strong>
                  {enriched ? (
                    <>
                      <span>{item.rarity || "—"}</span>
                      <code>{item.acquisition?.count > 0 ? `${item.acquisition.count} source${item.acquisition.count > 1 ? "s" : ""}` : "Source non renseignée"}</code>
                    </>
                  ) : (
                    <>
                      <span>{item.type || "—"}</span>
                      <code>{item.uniqueName}</code>
                    </>
                  )}
                  {hasDetailedPage && <b className="mesa-badge">Fiche</b>}
                </button>
              );
            })}
          </div>
        )}

        {visibleCount < filteredItems.length && (
          <button className="load-more" onClick={() => setVisibleCount((count) => count + 80)}>
            Voir plus · {visibleItems.length}/{filteredItems.length}
          </button>
        )}
      </section>
    </div>
  );
}

function rankStatSegments(currentStat, previousStat) {
  const tokenize = (stat) => stat.match(/\s+|[+-]?\d+(?:[.,]\d+)?%?|[^\s\d]+/gu) || [];
  const currentTokens = tokenize(currentStat);
  if (previousStat === undefined) {
    return currentTokens.map((text) => ({ text, changed: false }));
  }

  const previousTokens = tokenize(previousStat);
  const lengths = Array.from(
    { length: currentTokens.length + 1 },
    () => new Uint16Array(previousTokens.length + 1),
  );

  for (let currentIndex = currentTokens.length - 1; currentIndex >= 0; currentIndex -= 1) {
    for (let previousIndex = previousTokens.length - 1; previousIndex >= 0; previousIndex -= 1) {
      lengths[currentIndex][previousIndex] = currentTokens[currentIndex] === previousTokens[previousIndex]
        ? lengths[currentIndex + 1][previousIndex + 1] + 1
        : Math.max(lengths[currentIndex + 1][previousIndex], lengths[currentIndex][previousIndex + 1]);
    }
  }

  const changedTokens = new Set();
  let currentIndex = 0;
  let previousIndex = 0;
  while (currentIndex < currentTokens.length && previousIndex < previousTokens.length) {
    if (currentTokens[currentIndex] === previousTokens[previousIndex]) {
      currentIndex += 1;
      previousIndex += 1;
    } else if (lengths[currentIndex + 1][previousIndex] >= lengths[currentIndex][previousIndex + 1]) {
      changedTokens.add(currentIndex);
      currentIndex += 1;
    } else {
      previousIndex += 1;
    }
  }
  while (currentIndex < currentTokens.length) {
    changedTokens.add(currentIndex);
    currentIndex += 1;
  }

  return currentTokens.map((text, index) => ({ text, changed: changedTokens.has(index) }));
}

function ItemDetail({ item, kind, language, onBack }) {
  const [imageExpanded, setImageExpanded] = useState(false);
  const [openRank, setOpenRank] = useState(0);
  const enName = item.translations?.en?.name || item.name;
  const frName = item.translations?.fr?.name || enName;
  const enDescription = item.translations?.en?.description;
  const frDescription = item.translations?.fr?.description;
  const displayedRankStats =
    language === "fr" && item.levelStatsFr?.length
      ? item.levelStatsFr
      : item.levelStats || [];
  const enCard = item.cardImageEn || null;
  const frCard = kind === "arcane"
    ? item.cardImageFr || enCard
    : item.cardImageFr || null;
  const isFrench = language === "fr";
  const rarityLabel = formatAcquisitionRarity(item.rarity, language);
  const acquisitionDrops = item.acquisition?.drops || [];

  function RealCard({ locale, expanded = false }) {
    const card = locale === "fr" ? frCard : enCard;
    if (!card) {
      return (
        <div className={`real-card-missing ${expanded ? "lightbox" : ""}`}>
          <span>{locale === "fr" ? "FR" : "EN"}</span>
          <strong>
            {locale === "fr"
              ? "Image officielle française introuvable"
              : "Image officielle anglaise introuvable"}
          </strong>
        </div>
      );
    }
    return (
      <img
        className={expanded ? "real-card expanded" : "real-card"}
        src={card}
        alt={kind === "arcane"
          ? (locale === "fr" ? frName : enName)
          : `${locale.toUpperCase()} - ${locale === "fr" ? frName : enName}`}
      />
    );
  }

  useEffect(() => {
    if (!imageExpanded) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") setImageExpanded(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [imageExpanded]);

  return (
    <div className="page detail-page">
      <header className="topbar">
        <div className="crumb">
          <button className="back-link" onClick={onBack}>←</button>
          <span>{kind === "arcane" ? "Arcanes" : "Mods"}</span>
          <b>/</b>
          <strong>{language === "fr" ? frName : enName}</strong>
        </div>
        <span className="phase">{kind === "arcane" ? "ARCANE" : "MOD"}</span>
      </header>

      <section className="item-detail-hero">
        <div className="item-detail-identity">
          <span className="kicker">{item.type || (kind === "arcane" ? "ARCANE" : "MOD")}</span>
          <h1>{language === "fr" ? frName : enName}</h1>
          {language === "both" && frName !== enName && (
            <p className="alternate-name">English / Anglais : {enName}</p>
          )}
          {language === "both" ? (
            <div className="bilingual-description">
              {enDescription && <p><b>EN</b> {enDescription}</p>}
              {frDescription && <p><b>FR</b> {frDescription}</p>}
              {!enDescription && !frDescription && (
                <p>{item.description || "Consultez les statistiques par rang ci-dessous."}</p>
              )}
            </div>
          ) : (
            <p>
              {language === "fr"
                ? frDescription || item.description || "Consultez les statistiques par rang ci-dessous."
                : enDescription || item.description || "See the ranked stats below."}
            </p>
          )}
          <div className="role-tags">
            {item.rarity && <span>{item.rarity}</span>}
            {item.compatName && <span>{item.compatName}</span>}
            {item.isPrime && <span>Prime</span>}
            {item.isAugment && <span>Augment</span>}
            {item.isExilus && <span>Exilus</span>}
          </div>
        </div>
        {(kind === "mod" || kind === "arcane") && language !== "both" && (
          <button
            className="item-card-wrap real-card-wrap"
            type="button"
            onClick={() => setImageExpanded(true)}
            aria-label={language === "fr" ? "Agrandir la carte" : "Expand card"}
          >
            <RealCard locale={language === "fr" ? "fr" : "en"} />
            {(language === "fr" ? frCard : enCard) && <span className="zoom-hint">↗</span>}
          </button>
        )}
      </section>
      {imageExpanded && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setImageExpanded(false)}
          aria-label={language === "fr" ? "Fermer l'image agrandie" : "Close expanded image"}
        >
          <span className="lightbox-backdrop" />
          <figure className="card-lightbox-content" onClick={(event) => event.stopPropagation()}>
            <RealCard locale={language === "fr" ? "fr" : "en"} expanded />
          </figure>
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setImageExpanded(false)}
          >
            ×
          </button>
        </div>
      )}

      <div className="detail-layout item-detail-layout">
        <article className="detail-main">
          <section className="content-section">
            <div className="section-label">
              {language === "fr" ? "STATISTIQUES PAR RANG" : "STATS BY RANK"}
            </div>
            <div className={`rank-stats ${kind === "arcane" ? "rank-stats-accordion" : "rank-stats-grid"}`}>
              {displayedRankStats?.length ? displayedRankStats.map((rank, index) => {
                const rankLabel = index === displayedRankStats.length - 1
                  ? "Max"
                  : `${isFrench ? "Rang" : "Rank"} ${index}`;

                if (kind !== "arcane") {
                  return (
                    <div className="rank-row rank-row-static" key={index}>
                      <span>{rankLabel}</span>
                      <div className="rank-detail">
                        {(rank.stats || []).map((stat, statIndex) => <p key={statIndex}>{stat}</p>)}
                      </div>
                    </div>
                  );
                }

                return (
                  <section className={`rank-row ${openRank === index ? "is-open" : ""}`} key={index}>
                    <button
                      className="rank-toggle"
                      type="button"
                      aria-expanded={openRank === index}
                      aria-controls={openRank === index ? `rank-detail-${index}` : undefined}
                      onClick={() => setOpenRank((current) => current === index ? null : index)}
                    >
                      <span>{rankLabel}</span>
                      <span className="rank-chevron" aria-hidden="true" />
                    </button>
                    {openRank === index && (
                      <div className="rank-detail" id={`rank-detail-${index}`}>
                        {(rank.stats || []).map((stat, statIndex) => {
                          const previousStat = index > 0
                            ? displayedRankStats[index - 1]?.stats?.[statIndex]
                            : undefined;
                          return (
                            <p key={statIndex}>
                              {rankStatSegments(stat, previousStat).map((segment, segmentIndex) => (
                                segment.changed
                                  ? <strong className="rank-stat-change" key={segmentIndex}>{segment.text}</strong>
                                  : segment.text
                              ))}
                            </p>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              }) : <p className="empty-state">Aucune statistique détaillée n'est disponible.</p>}
            </div>
          </section>
        </article>

        <aside className="detail-aside">
          <section className="aside-card">
            <div className="aside-title">{language === "fr" ? "INFORMATIONS" : "INFORMATION"}</div>
            <dl className="item-properties">
              {item.rarity && <div><dt>{isFrench ? "Rareté" : "Rarity"}</dt><dd>{rarityLabel}</dd></div>}
              {item.type && <div><dt>Type</dt><dd>{item.type}</dd></div>}
              {item.polarity && <div><dt>{isFrench ? "Polarité" : "Polarity"}</dt><dd>{item.polarity}</dd></div>}
              {item.baseDrain !== null && <div><dt>Drain</dt><dd>{item.baseDrain}</dd></div>}
              {item.fusionLimit !== null && <div><dt>Fusion</dt><dd>{item.fusionLimit}</dd></div>}
              {item.tradable !== null && (
                <div>
                  <dt>{isFrench ? "Échangeable" : "Tradable"}</dt>
                  <dd>{item.tradable ? (isFrench ? "Oui" : "Yes") : (isFrench ? "Non" : "No")}</dd>
                </div>
              )}
              {item.releaseDate && <div><dt>{isFrench ? "Sortie" : "Release"}</dt><dd>{item.releaseDate}</dd></div>}
            </dl>
          </section>

          <section className="aside-card">
            <div className="aside-title">{language === "fr" ? "OBTENTION" : "ACQUISITION"}</div>
            {acquisitionDrops.length ? (
              <div className="drop-list">
                {(kind === "arcane" ? acquisitionDrops : acquisitionDrops.slice(0, 12)).map((drop, index) => (
                  <div className="drop-row" key={`${drop.location}-${index}`}>
                    <strong>{drop.location}</strong>
                    {typeof drop.chance === "number" && (
                      <span>{(drop.chance * 100).toFixed(drop.chance < 0.01 ? 2 : 1)}%</span>
                    )}
                  </div>
                ))}
                {kind !== "arcane" && acquisitionDrops.length > 12 && (
                  <small>+{item.acquisition.drops.length - 12} autres sources</small>
                )}
              </div>
            ) : (
              <p className="empty-state">
                {isFrench ? "Source non renseignée dans WFCD" : "Source not reported by WFCD"}
              </p>
            )}
          </section>

          {item.wikiUrl && (
            <a className="wiki-link" href={item.wikiUrl} target="_blank" rel="noreferrer">
              Wiki officiel / Official Wiki <span>↗</span>
            </a>
          )}
        </aside>
      </div>
    </div>
  );
}

function WarframeArsenal({ frameName, language, recommendedModNames = [], recommendedArcanes = [] }) {
  const exclusiveFamilies = [
    [/intensif|intensity/i, "intensite"],
    [/continu|continuit/i, "continuite"],
    [/flow|flux/i, "flux"],
    [/range|portee|stretch|etend/i, "range"],
    [/streamline|rational|fleeting/i, "efficiency"],
    [/flow|flux/i, "flux"],
  ];
  const selectedFamilies = new Set();
  const modItems = [];
  for (const name of recommendedModNames) {
    const mod = enrichedMods.find((item) =>
      item.name === name ||
      item.nameFr === name ||
      item.translations?.fr?.name === name,
    );
    if (!mod) continue;
    if (mod.name === "Growing Power" || mod.name === "Mesa's Waltz" || mod.isUtility) continue;
    const haystack = `${mod.name} ${mod.nameFr || ""}`;
    const family = exclusiveFamilies.find(([pattern]) => pattern.test(haystack))?.[1];
    if (family && selectedFamilies.has(family)) continue;
    if (family) selectedFamilies.add(family);
    modItems.push(mod);
    if (modItems.length === 8) break;
  }

  while (modItems.length < 8) modItems.push(null);

  const auraBonus = 14;
  const exilusBonus = 7;
  const baseCapacity = 60;
  let used = 0;
  for (const mod of modItems) {
    if (!mod) continue;
    const drain = mod.baseDrain || 0;
    used += drain;
  }

  const capacity = baseCapacity + auraBonus + exilusBonus;
  const remaining = capacity - used;

  const isMesa = frameName.startsWith("Mesa");
  const isAsh = frameName.startsWith("Ash");
  const auraMod = isMesa
    ? enrichedMods.find((item) => item.name === "Growing Power")
    : isAsh
      ? enrichedMods.find((item) => item.name === "Steel Charge")
      : enrichedMods.find((item) => item.name === "Pistol Amp");
  const exilusMod = isMesa
    ? enrichedMods.find((item) => item.name === "Mesa's Waltz")
    : isAsh
      ? enrichedMods.find((item) => item.name === "Power Drift")
      : enrichedMods.find((item) => item.name === "Cunning Drift");

  const renderMod = (mod, index) => {
    if (!mod) {
      return (
        <div className="arsenal-slot empty" key={`empty-${index}`}>
          <span>MOD</span>
        </div>
      );
    }
    const card = language === "fr" ? mod.cardImageFr : mod.cardImageEn;
    const name = language === "fr"
      ? mod.nameFr || mod.translations?.fr?.name || mod.name
      : mod.name;
    return (
      <div className="arsenal-slot mod" key={mod.uniqueName}>
        {card ? <img src={card} alt={name} loading="lazy" /> : <span>M</span>}
        <strong>{name}</strong>
        <small>{mod.baseDrain || 0}</small>
      </div>
    );
  };

  return (
    <section className="arsenal-section">
      <div className="arsenal-heading">
        <div>
          <span className="kicker">{language === "fr" ? "AMÉLIORATIONS" : "ENHANCEMENTS"} / BUILD</span>
          <h2>{frameName} — {language === "fr" ? "Configuration proposée" : "Suggested build"}</h2>
        </div>
        <div className="arsenal-tools">
          <div className="capacity-meter">
            <span>{language === "fr" ? "Capacité" : "Capacity"}</span>
            <strong>{used} / {capacity}</strong>
            <small>{remaining >= 0 ? `${remaining} disponibles` : "Dépassement"}</small>
          </div>
        </div>
      </div>
      <div className="arsenal-grid">
        <div className="arsenal-main">
          <div className="arsenal-special">
            <div className="arsenal-slot aura">
              <span className="slot-label">AURA</span>
              {auraMod?.cardImageFr || auraMod?.cardImageEn
                ? <img src={language === "fr" ? auraMod.cardImageFr || auraMod.cardImageEn : auraMod.cardImageEn} alt="" loading="lazy" />
                : <span className="slot-placeholder">AURA · FR/EN indisponible</span>}
              <strong>{language === "fr" ? auraMod?.nameFr || auraMod?.name || "+14" : auraMod?.name || "+14"}</strong>
            </div>
            <div className="arsenal-slot exilus">
              <span className="slot-label">EXILUS</span>
              {exilusMod?.cardImageFr || exilusMod?.cardImageEn
                ? <img src={language === "fr" ? exilusMod.cardImageFr || exilusMod.cardImageEn : exilusMod.cardImageEn} alt="" loading="lazy" />
                : <span className="slot-placeholder">EXILUS · FR/EN indisponible</span>}
              <strong>{language === "fr" ? exilusMod?.nameFr || exilusMod?.name || "+7" : exilusMod?.name || "+7"}</strong>
            </div>
          </div>
          <div className="arsenal-mods">
            {modItems.map((mod, index) => renderMod(mod, index))}
          </div>
        </div>
        <aside className="arsenal-arcanes">
          {Array.from({ length: 2 }, (_, index) => {
            const arcaneName = recommendedArcanes[index];
            const arcane = arcaneName
              ? enrichedArcanes.find((item) => item.name === arcaneName)
              : null;
            const arcaneCard = language === "fr"
              ? arcane?.cardImageFr || arcane?.cardImageEn
              : arcane?.cardImageEn;
            return (
              <div className="arsenal-slot arcane" key={`arcane-${index}`}>
                <div className="arcane-art">
                  {arcaneCard
                    ? <img src={arcaneCard} alt={arcane.name} loading="lazy" />
                    : <span className="arcane-placeholder">—</span>}
                </div>
                <strong>{arcane ? (language === "fr" ? arcane.nameFr || arcane.name : arcane.name) : "Arcane"}</strong>
                <small>{language === "fr" ? "Rang 5" : "Rank 5"}</small>
              </div>
            );
          })}
        </aside>
      </div>
      <p className="arsenal-note">
        {language === "fr"
          ? "Capacité calculée avec le Réacteur/Catalyseur standard, bonus Aura et bonus Exilus. Une polarité correspondante réduit de moitié le coût des Mods."
          : "Capacity calculated with a standard Reactor/Catalyst, Aura and Exilus bonuses. Matching polarity halves a Mod's cost."}
      </p>
    </section>
  );
}

function SarynDetail({ language }) {
  const base = saryn.variantsData[0];
  const prime = saryn.variantsData[1];
  const localized = saryn.localized?.fr;
  return (
    <div className="page detail-page">
      <header className="topbar">
        <div className="crumb"><span>Warframes</span><b>/</b><strong>Saryn</strong></div>
        <span className="phase verified-phase">✓ Fiche vérifiée</span>
      </header>
      <section className="detail-hero">
        <div className="detail-identity">
          <span className="kicker">WARFRAME · DPS · DÉGÂTS SUR LA DURÉE</span>
          <h1>{language === "fr" ? "Saryn" : "Saryn"}</h1>
          <p>{language === "fr" ? localized?.description : saryn.description}</p>
          <div className="role-tags">
            {(language === "fr" ? localized?.role : saryn.role)?.map((role) => <span key={role}>{role}</span>)}
          </div>
        </div>
        <div className="detail-sigil"><img src="/images/warframes/saryn.webp" alt="Saryn" /></div>
      </section>
      <div className="detail-layout">
        <article className="detail-main">
          <section className="content-section">
            <div className="section-label">PASSIF</div>
            <div className="passive-card">
              <img className="ability-icon passive-icon" src="/images/abilities/passive-ability-icon.webp" alt="" />
              <div>
                <h3>{language === "fr" ? saryn.passive.nameFr : saryn.passive.name}</h3>
                <p>{language === "fr" ? saryn.passive.descriptionFr : saryn.passive.description}</p>
              </div>
            </div>
          </section>
          <section className="content-section">
            <div className="section-label">CAPACITÉS</div>
            <div className="abilities">
              {saryn.abilities.map((ability) => (
                <div className="ability-card" key={ability.name}>
                  {(() => {
                    const icon = abilityManifest.warframes?.Saryn?.find((entry) =>
                      entry.name === ability.name,
                    )?.localImage;
                    return icon
                      ? <img className="ability-icon" src={icon} alt="" />
                      : <span className="ability-number">{ability.type}</span>;
                  })()}
                  <div>
                    <h3>{language === "fr" ? ability.nameFr : ability.name}</h3>
                    <p>{language === "fr" ? ability.descriptionFr : ability.description}</p>
                    <div className="ability-stats">
                      {ability.strength && <span><b>{language === "fr" ? "Puissance" : "Strength"}</b> {ability.strength}</span>}
                      {ability.duration && <span><b>{language === "fr" ? "Durée" : "Duration"}</b> {ability.duration}</span>}
                      {ability.range && <span><b>{language === "fr" ? "Portée" : "Range"}</b> {ability.range}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="content-section">
            <div className="section-label">ACQUISITION</div>
            <div className="acquisition-grid">
              <div className="acquisition-card">
                <span className="variant-label">SARYN</span>
                <h3>{language === "fr" ? "Assassinat & Circuit" : "Assassination & Circuit"}</h3>
                {saryn.acquisition.saryn.components.map((component) => (
                  <div className="component-row" key={component.name}>
                    <strong>{language === "fr" ? component.nameFr : component.name}</strong>
                    <span>{component.chance}</span>
                  </div>
                ))}
              </div>
              <div className="acquisition-card">
                <span className="variant-label prime">SARYN PRIME · {language === "fr" ? saryn.acquisition.sarynPrime.statusFr : saryn.acquisition.sarynPrime.status}</span>
                <h3>{language === "fr" ? "Reliques du Néant" : "Void Relics"}</h3>
                {saryn.acquisition.sarynPrime.components.map((component) => (
                  <div className="relic-row" key={component.name}>
                    <strong>{language === "fr" ? component.nameFr : component.name}</strong>
                    <span>{component.relicHint}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </article>
        <aside className="detail-aside">
          <section className="aside-card">
            <div className="aside-title">{language === "fr" ? "STATISTIQUES" : "STATISTICS"}</div>
            <div className="variant-tabs"><span className="active">Saryn</span><span>Saryn Prime</span></div>
            <StatBar label={language === "fr" ? "Santé" : "Health"} value={base.base.health / 5} />
            <StatBar label={language === "fr" ? "Boucliers" : "Shield"} value={base.base.shield / 5} />
            <StatBar label={language === "fr" ? "Armure" : "Armor"} value={base.base.armor / 2} />
            <StatBar label={language === "fr" ? "Énergie" : "Energy"} value={base.base.energy} accent />
            <div className="variant-compare">
              <span>Prime</span>
              <b>+{prime.base.armor - base.base.armor} {language === "fr" ? "armure" : "armor"}</b>
              <b>+{prime.base.energy - base.base.energy} {language === "fr" ? "énergie" : "energy"}</b>
            </div>
          </section>
          <section className="aside-card">
            <div className="aside-title">{language === "fr" ? "PRIORITÉ DES STATS" : "STAT PRIORITY"}</div>
            {saryn.localized?.fr?.statPriority?.map((text, index) => (
              <div className="priority-row" key={text}>
                <span>{index + 1}</span>
                <div><strong>{language === "fr" ? ["Puissance","Durée","Portée","Efficacité"][index] : ["Strength","Duration","Range","Efficiency"][index]}</strong><p>{language === "fr" ? text : saryn.statPriority[index]?.reason}</p></div>
              </div>
            ))}
          </section>
          <section className="aside-card">
            <div className="aside-title">{language === "fr" ? "SYNERGIES" : "SYNERGY"}</div>
            <div className="tag-list">
              {saryn.synergies.focusSchool.map((school) => <span key={school}>{school}</span>)}
              {saryn.arcanes.warframe.slice(0, 3).map((arcane) => <span key={arcane.name}>{language === "fr" ? arcane.name : arcane.name}</span>)}
            </div>
          </section>
        </aside>
      </div>
      <WarframeArsenal
        frameName="Saryn"
        language={language}
        recommendedModNames={saryn.builds?.general?.recommendedMods || []}
        recommendedArcanes={saryn.arcanes?.warframe?.map((arcane) => arcane.name).slice(0, 2) || []}
      />
    </div>
  );
}

function MesaDetail({ language, variantName = "Mesa" }) {
  const base = mesa.variantsData[0];
  const prime = mesa.variantsData[1];
  const selectedVariant = mesa.variantsData.find((variant) => variant.name === variantName) || base;
  const maxBaseStats = {
    health: Math.max(base.base.health, prime.base.health),
    shield: Math.max(base.base.shield, prime.base.shield),
    armor: Math.max(base.base.armor, prime.base.armor),
    energy: Math.max(base.base.energy, prime.base.energy),
    sprintSpeed: Math.max(base.base.sprintSpeed, prime.base.sprintSpeed),
  };
  const selectedBuild = mesa.builds.variants?.[selectedVariant.name] || mesa.builds.general;
  const portrait = selectedVariant.name === prime.name
    ? "/images/warframes/mesa-prime.webp"
    : "/images/warframes/mesa.webp";
  const mesaTranslation = warframeTranslations[
    "/Lotus/Powersuits/Cowgirl/Cowgirl"
  ];
  const frenchDescription = mesaTranslation?.description;
  return (
    <div className="page detail-page">
      <header className="topbar">
        <div className="crumb"><span>Warframes</span><b>/</b><strong>{selectedVariant.name}</strong></div>
        <span className="phase verified-phase">✓ Fiche vérifiée</span>
      </header>

      <section className="detail-hero">
        <div className="detail-identity">
          <span className="kicker">WARFRAME · DPS · CONTRÔLE</span>
          <h1>{selectedVariant.name}</h1>
          {language === "en" ? (
            <p>{mesa.description}</p>
          ) : language === "fr" ? (
            <p>{frenchDescription || mesa.description}</p>
          ) : (
            <p>{mesa.description}<br /><em>{frenchDescription}</em></p>
          )}
          <div className="role-tags">
            {mesa.role.map((role) => <span key={role}>{role}</span>)}
          </div>
        </div>
        <div className="detail-sigil"><img src={portrait} alt={selectedVariant.name} /></div>
      </section>

      <div className="detail-layout">
        <article className="detail-main">
          <section className="content-section">
            <div className="section-label">PASSIF</div>
            <div className="passive-card">
              <img className="ability-icon passive-icon" src="/images/abilities/passive-ability-icon.webp" alt="" />
              <div>
                <h3>{language === "fr" ? mesa.localized?.fr?.passiveName || "Tireuse" : mesa.passive.name}</h3>
                <p>{language === "fr" ? mesa.localized?.fr?.passiveDescription || mesa.passive.description : mesa.passive.description}</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <div className="section-label">CAPACITÉS</div>
            <div className="abilities">
              {mesa.abilities.map((ability) => (
                <div className="ability-card" key={ability.name}>
                  {(() => {
                    const icon = abilityManifest.warframes?.Mesa?.find((entry) =>
                      entry.name === ability.name,
                    )?.localImage;
                    return icon
                      ? <img className="ability-icon" src={icon} alt="" />
                      : <span className="ability-number">{ability.type}</span>;
                  })()}
                  <div>
                    <h3>{language === "fr" ? ability.nameFr || ability.name : ability.name}</h3>
                    <p>{language === "fr" ? ability.descriptionFr || ability.description : ability.description}</p>
                    <div className="ability-stats">
                      {ability.strength && <span><b>Puissance</b> {ability.strength}</span>}
                      {ability.duration && <span><b>Durée</b> {ability.duration}</span>}
                      {ability.range && <span><b>Portée</b> {ability.range}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="content-section">
            <div className="section-label">ACQUISITION</div>
            <div className="acquisition-grid">
              {selectedVariant.name === base.name ? (
                <div className="acquisition-card">
                  <span className="variant-label">MESA</span>
                  <h3>{language === "fr" ? "Assassinat & Circuit" : "Assassination & Circuit"}</h3>
                  <p>{language === "fr"
                    ? `Plan principal : Acheter au Marché en jeu · ${mesa.acquisition.mesa.mainBlueprint.costCredits.toLocaleString("fr-FR")} crédits`
                    : `Main blueprint: Purchase in the in-game Market · ${mesa.acquisition.mesa.mainBlueprint.costCredits.toLocaleString("en-US")} credits`}</p>
                  {mesa.acquisition.mesa.components.map((component) => (
                    <div className="component-row" key={component.name}>
                      <strong>{component.name}</strong>
                      <span>{component.chance}</span>
                    </div>
                  ))}
                  <small>{mesa.acquisition.mesa.questRequirementForBossKey} · {mesa.acquisition.mesa.bossKey}</small>
                </div>
              ) : (
                <div className="acquisition-card">
                  <span className="variant-label prime">MESA PRIME · {mesa.acquisition.mesaPrime.status}</span>
                  <h3>Relique du Néant</h3>
                  {mesa.acquisition.mesaPrime.components.map((component) => (
                    <div className="relic-row" key={component.name}>
                      <strong>{component.name}</strong>
                      <span>{component.relics.slice(0, 4).join(" · ")}{component.relics.length > 4 ? " · +" : ""}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </article>

        <aside className="detail-aside">
          <section className="aside-card">
            <div className="aside-title">STATISTIQUES</div>
            <StatBar
              label="Santé"
              value={selectedVariant.base.health}
              fill={selectedVariant.base.health / maxBaseStats.health * 100}
            />
            <StatBar
              label="Boucliers"
              value={selectedVariant.base.shield}
              fill={selectedVariant.base.shield / maxBaseStats.shield * 100}
            />
            <StatBar
              label="Armure"
              value={selectedVariant.base.armor}
              fill={selectedVariant.base.armor / maxBaseStats.armor * 100}
            />
            <StatBar
              label="Énergie"
              value={selectedVariant.base.energy}
              fill={selectedVariant.base.energy / maxBaseStats.energy * 100}
              accent
            />
          </section>

          <section className="aside-card">
            <div className="aside-title">PRIORITÉ DES STATS</div>
            {mesa.statPriority.map((priority) => (
              <div className="priority-row" key={priority.stat}>
                <span>{priority.rank}</span>
                <div>
                  <strong>{language === "fr" ? ({
                    Strength: "Puissance",
                    Efficiency: "Efficacité",
                    Duration: "Durée",
                    Range: "Portée",
                  })[priority.stat] : priority.stat}</strong>
                  <p>{priority.reason}</p>
                </div>
              </div>
            ))}
          </section>

          <section className="aside-card">
            <div className="aside-title">SYNERGIES</div>
            <div className="tag-list">
              {mesa.synergies.focusSchool.map((school) => <span key={school}>{school}</span>)}
              {mesa.arcanes.warframe.slice(0, 3).map((arcane) => <span key={arcane.name}>{arcane.name}</span>)}
            </div>
          </section>
        </aside>
      </div>
      <WarframeArsenal
        frameName={selectedVariant.name}
        language={language}
        recommendedModNames={selectedBuild.recommendedMods || []}
        recommendedArcanes={mesa.arcanes?.warframe?.map((arcane) => arcane.name).slice(0, 2) || []}
      />
    </div>
  );
}

function AshDetail({ language, variantName = "Ash" }) {
  const base = ash.variantsData[0];
  const prime = ash.variantsData[1];
  const variant = ash.variantsData.find((entry) => entry.name === variantName) || base;
  const isPrime = variant.name === prime.name;
  const isFrench = language === "fr";
  const localized = ash.localized?.[language] || ash.localized.en;
  const build = ash.builds.variants?.[variant.name] || ash.builds.general;
  const portrait = isPrime ? "/images/warframes/ash-prime.webp" : "/images/warframes/ash.webp";
  const maxBaseStats = {
    health: Math.max(base.base.health, prime.base.health),
    shield: Math.max(base.base.shield, prime.base.shield),
    armor: Math.max(base.base.armor, prime.base.armor),
    energy: Math.max(base.base.energy, prime.base.energy),
  };
  const statNames = isFrench
    ? { Strength: "Puissance", Duration: "Durée", Range: "Portée", Efficiency: "Efficacité" }
    : {};
  const acquisition = isPrime ? ash.acquisition.ashPrime : ash.acquisition.ash;
  const orokinCellCount = ash.acquisition.ash.crafting.orokinCells;
  const orokinCellName = isFrench
    ? orokinCellCount === 1 ? "Cellule Orokin" : "Cellules Orokin"
    : orokinCellCount === 1 ? "Orokin Cell" : "Orokin Cells";

  return (
    <div className="page detail-page">
      <header className="topbar">
        <div className="crumb"><span>Warframes</span><b>/</b><strong>{variant.name}</strong></div>
        <span className="phase verified-phase">✓ {isFrench ? "Fiche détaillée" : "Detailed record"}</span>
      </header>

      <section className="detail-hero">
        <div className="detail-identity">
          <span className="kicker">WARFRAME · STEALTH · FINISHER</span>
          <h1>{variant.name}</h1>
          <p>{localized.description}</p>
          <div className="role-tags">
            {(localized.role || ash.role).map((role) => <span key={role}>{role}</span>)}
          </div>
        </div>
        <div className="detail-sigil"><img src={portrait} alt={variant.name} /></div>
      </section>

      <div className="detail-layout">
        <article className="detail-main">
          <section className="content-section">
            <div className="section-label">{isFrench ? "PASSIF" : "PASSIVE"}</div>
            <div className="passive-card">
              <img className="ability-icon passive-icon" src="/images/abilities/passive-ability-icon.webp" alt="" />
              <div>
                <h3>{isFrench ? ash.passive.nameFr : ash.passive.name}</h3>
                <p>{isFrench ? ash.passive.descriptionFr : ash.passive.description}</p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <div className="section-label">{isFrench ? "CAPACITÉS" : "ABILITIES"}</div>
            <div className="abilities">
              {ash.abilities.map((ability) => {
                const icon = abilityManifest.warframes?.[variant.name]?.find((entry) =>
                  entry.name === ability.name,
                )?.localImage;
                const details = [
                  [isFrench ? "Énergie" : "Energy", isFrench ? ability.energyFr || ability.energy : ability.energy],
                  [isFrench ? "Puissance" : "Strength", isFrench ? ability.strengthFr || ability.strength : ability.strength],
                  [isFrench ? "Durée" : "Duration", isFrench ? ability.durationFr || ability.duration : ability.duration],
                  [isFrench ? "Portée" : "Range", isFrench ? ability.rangeFr || ability.range : ability.range],
                ].filter(([, value]) => value);
                const notes = isFrench ? ability.notesFr : ability.notes;
                return (
                  <div className="ability-card" key={ability.name}>
                    {icon
                      ? <img className="ability-icon" src={icon} alt="" />
                      : <span className="ability-number">{ability.type}</span>}
                    <div>
                      <h3>{isFrench ? ability.nameFr : ability.name}</h3>
                      <p>{isFrench ? ability.descriptionFr : ability.description}</p>
                      <div className="ability-stats">
                        {details.map(([label, value]) => <span key={label}><b>{label}</b> {value}</span>)}
                      </div>
                      {notes?.map((note) => <small key={note}>{note}</small>)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="content-section acquisition-section-wide">
            <div className="section-label">{isFrench ? "OBTENTION" : "ACQUISITION"}</div>
            <div className="acquisition-grid">
              {!isPrime ? (
                <div className="acquisition-card acquisition-card--wide">
                  <span className="variant-label">ASH</span>
                  <h3>{isFrench ? "Schéma et composants" : "Blueprint and components"}</h3>
                  <p>{isFrench ? acquisition.mainBlueprint.methodFr : acquisition.mainBlueprint.method} · {acquisition.mainBlueprint.costCredits.toLocaleString(isFrench ? "fr-FR" : "en-US")} {isFrench ? "crédits" : "Credits"}</p>
                  <div className="acquisition-components">
                    {acquisition.components.map((component) => (
                      <div className="acquisition-component" key={component.name}>
                        <div className="component-row"><strong>{isFrench ? component.nameFr : component.name}</strong></div>
                        {component.drops.map((drop) => (
                          <div className="relic-row" key={drop.location}>
                            <strong>{formatAcquisitionLocation(drop.location, language)}</strong>
                            <span>{formatAcquisitionRarity(drop.rarity, language)} · {(drop.chance * 100).toLocaleString(isFrench ? "fr-FR" : "en-US", { maximumFractionDigits: 2 })}%</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <small>
                    {isFrench ? "Construction" : "Crafting"}: {acquisition.crafting.credits.toLocaleString(isFrench ? "fr-FR" : "en-US")} {isFrench ? "crédits" : "credits"} · {acquisition.crafting.orokinCells} {orokinCellName} · {isFrench ? "72 heures" : acquisition.crafting.buildTime}
                  </small>
                </div>
              ) : (
                <div className="acquisition-card acquisition-card--wide">
                  <span className="variant-label prime">ASH PRIME · {isFrench ? acquisition.statusFr : acquisition.status}</span>
                  <h3>{isFrench ? "Accès et reliques" : "Access and relics"}</h3>
                  <p>{isFrench ? acquisition.methodFr : acquisition.method}</p>
                  <div className="acquisition-components">
                    {acquisition.components.map((component) => (
                      <div className="acquisition-component" key={component.name}>
                        <div className="component-row"><strong>{isFrench ? component.nameFr : component.name}</strong></div>
                        <p className="prime-relic-list">{component.relics.join(" · ")}</p>
                      </div>
                    ))}
                  </div>
                  <small>{isFrench ? "Reliques répertoriées par WFCD; l'accès actuel passe par Perita." : "WFCD-listed relics; current access is through Perita."}</small>
                </div>
              )}
            </div>
          </section>
        </article>

        <aside className="detail-aside">
          <section className="aside-card">
            <div className="aside-title">{isFrench ? "STATISTIQUES" : "STATISTICS"}</div>
            <StatBar label={isFrench ? "Santé" : "Health"} value={variant.base.health} fill={variant.base.health / maxBaseStats.health * 100} />
            <StatBar label={isFrench ? "Boucliers" : "Shields"} value={variant.base.shield} fill={variant.base.shield / maxBaseStats.shield * 100} />
            <StatBar label={isFrench ? "Armure" : "Armor"} value={variant.base.armor} fill={variant.base.armor / maxBaseStats.armor * 100} />
            <StatBar label={isFrench ? "Énergie" : "Energy"} value={variant.base.energy} fill={variant.base.energy / maxBaseStats.energy * 100} accent />
            <StatBar label={isFrench ? "Vitesse" : "Sprint speed"} value={variant.base.sprintSpeed} fill={variant.base.sprintSpeed / maxBaseStats.sprintSpeed * 100} />
            <div className="variant-compare">
              <span>{isFrench ? "Polarités" : "Polarities"}</span>
              <b>{variant.polarities.join(" · ")}</b>
            </div>
          </section>

          <section className="aside-card">
            <div className="aside-title">{isFrench ? "PRIORITÉ DES STATS" : "STAT PRIORITY"}</div>
            {ash.statPriority.map((priority, index) => (
              <div className="priority-row" key={priority.stat}>
                <span>{priority.rank}</span>
                <div>
                  <strong>{statNames[priority.stat] || priority.stat}</strong>
                  <p>{isFrench ? localized.statPriority[index].replace(/^[^:]+:\s*/, "") : priority.reason}</p>
                </div>
              </div>
            ))}
          </section>

          <section className="aside-card">
            <div className="aside-title">{isFrench ? "BUILD PROPOSÉ" : "SUGGESTED BUILD"}</div>
            <p>{isFrench ? ash.builds.general.summaryFr : ash.builds.general.summary}</p>
            <div className="tag-list">
              {ash.arcanes.warframe.slice(0, 2).map((arcane) => (
                <span key={arcane.name}>{isFrench ? arcane.nameFr : arcane.name}</span>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <WarframeArsenal
        frameName={variant.name}
        language={language}
        recommendedModNames={build.recommendedMods || []}
        recommendedArcanes={ash.arcanes.warframe.slice(0, 2).map((arcane) => arcane.name)}
      />
    </div>
  );
}

export default App;

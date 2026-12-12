(async function warframeFrenchModCardDownloader() {
  const LOT_SIZE = 50;
  const PAUSE_MS = 1500;
  const STATE_KEY = "wrfwiki-fr-mod-cards-v1";
  const LIST_HASH = "1733:1459:abating-link:zodiac-shred";
  const MODS = [
  {
    "en": "Abating Link",
    "fr": "Lien Dégradant",
    "slug": "abating-link"
  },
  {
    "en": "Abundant Mutation",
    "fr": "Mutation Abondante",
    "slug": "abundant-mutation"
  },
  {
    "en": "Accelerated Blast",
    "fr": "Souffle Accéléré",
    "slug": "accelerated-blast"
  },
  {
    "en": "Accelerated Deflection",
    "fr": "Déviation Accélérée",
    "slug": "accelerated-deflection"
  },
  {
    "en": "Accelerated Isotope",
    "fr": "Isotope Accéléré",
    "slug": "accelerated-isotope"
  },
  {
    "en": "Accumulating Whipclaw",
    "fr": "Fouet Acéré Accumulé",
    "slug": "accumulating-whipclaw"
  },
  {
    "en": "Acid Shells",
    "fr": "Cartouches Acides",
    "slug": "acid-shells"
  },
  {
    "en": "Acidic Spittle",
    "fr": "Synovie Acide",
    "slug": "acidic-spittle"
  },
  {
    "en": "Adaptation",
    "fr": "Adaptation",
    "slug": "adaptation"
  },
  {
    "en": "Adept Surge",
    "fr": "Montée d'Adepte",
    "slug": "adept-surge"
  },
  {
    "en": "Adhesive Blast",
    "fr": "Grenade Adhésive",
    "slug": "adhesive-blast"
  },
  {
    "en": "Adrenaline Boost",
    "fr": "Montée d'Adrénaline",
    "slug": "adrenaline-boost"
  },
  {
    "en": "Aegis Gale",
    "fr": "Bourrasque de l'Égide",
    "slug": "aegis-gale"
  },
  {
    "en": "Aerial Ace",
    "fr": "Acrobate Aérien",
    "slug": "aerial-ace"
  },
  {
    "en": "Aerial Bond",
    "fr": "Lien Aérien",
    "slug": "aerial-bond"
  },
  {
    "en": "Aerial Prospectus",
    "fr": "Programme Aérien",
    "slug": "aerial-prospectus"
  },
  {
    "en": "Aero Agility",
    "fr": "Agilité Aéro",
    "slug": "aero-agility"
  },
  {
    "en": "Aero Periphery",
    "fr": "Périphérie Aéro",
    "slug": "aero-periphery"
  },
  {
    "en": "Aero Vantage",
    "fr": "Avantage Aéro",
    "slug": "aero-vantage"
  },
  {
    "en": "Aerodynamic",
    "fr": "Aérodynamique",
    "slug": "aerodynamic"
  },
  {
    "en": "Affinity Spike",
    "fr": "Affinity Spike",
    "slug": "affinity-spike"
  },
  {
    "en": "Afterburn",
    "fr": "Ire Spectrale",
    "slug": "afterburn"
  },
  {
    "en": "Afterburner",
    "fr": "Postcombustion",
    "slug": "afterburner"
  },
  {
    "en": "Agile Aim",
    "fr": "Visée Agile",
    "slug": "agile-aim"
  },
  {
    "en": "Agility Drift",
    "fr": "Art de l'Agilité",
    "slug": "agility-drift"
  },
  {
    "en": "Air Martial",
    "fr": "Air Martial",
    "slug": "air-martial"
  },
  {
    "en": "Air Recon",
    "fr": "Reconnaissance Aérienne",
    "slug": "air-recon"
  },
  {
    "en": "Air Thrusters",
    "fr": "Propulseurs Aériens",
    "slug": "air-thrusters"
  },
  {
    "en": "Air Time",
    "fr": "Temps de Vol",
    "slug": "air-time"
  },
  {
    "en": "Airburst Rounds",
    "fr": "Rafale de Coups",
    "slug": "airburst-rounds"
  },
  {
    "en": "Amalgam Argonak Metal Auger",
    "fr": "Pointe Métallique Argonak Amalgame",
    "slug": "amalgam-argonak-metal-auger"
  },
  {
    "en": "Amalgam Barrel Diffusion",
    "fr": "Canon à Diffusion Amalgame",
    "slug": "amalgam-barrel-diffusion"
  },
  {
    "en": "Amalgam Daikyu Target Acquired",
    "fr": "Cible Acquise Daikyu Amalgame",
    "slug": "amalgam-daikyu-target-acquired"
  },
  {
    "en": "Amalgam Furax Body Count",
    "fr": "Décompte des Morts Furax Amalgame",
    "slug": "amalgam-furax-body-count"
  },
  {
    "en": "Amalgam Javlok Magazine Warp",
    "fr": "Mutation de Chargeur Javlok Amalgame",
    "slug": "amalgam-javlok-magazine-warp"
  },
  {
    "en": "Amalgam Organ Shatter",
    "fr": "Fracas d'Organes Amalgame",
    "slug": "amalgam-organ-shatter"
  },
  {
    "en": "Amalgam Ripkas True Steel",
    "fr": "Acier Véritable Ripkas Amalgame",
    "slug": "amalgam-ripkas-true-steel"
  },
  {
    "en": "Amalgam Serration",
    "fr": "Dentelure Amalgame",
    "slug": "amalgam-serration"
  },
  {
    "en": "Amalgam Shotgun Barrage",
    "fr": "Barrage au Fusil à Pompe Amalgame",
    "slug": "amalgam-shotgun-barrage"
  },
  {
    "en": "Amanata Pressure",
    "fr": "Pression Amanata",
    "slug": "amanata-pressure"
  },
  {
    "en": "Amar's Anguish",
    "fr": "Angoisse d'Amar",
    "slug": "amar-s-anguish"
  },
  {
    "en": "Amar's Contempt",
    "fr": "Mépris d'Amar",
    "slug": "amar-s-contempt"
  },
  {
    "en": "Amar's Hatred",
    "fr": "Haine d'Amar",
    "slug": "amar-s-hatred"
  },
  {
    "en": "Amarsetmod",
    "fr": "Amarsetmod",
    "slug": "amarsetmod"
  },
  {
    "en": "Ambush",
    "fr": "Embuscade",
    "slug": "ambush"
  },
  {
    "en": "Ambush Optics",
    "fr": "Viseur d'Embuscade",
    "slug": "ambush-optics"
  },
  {
    "en": "Ammo Case",
    "fr": "Caisse à Munitions",
    "slug": "ammo-case"
  },
  {
    "en": "Ammo Chain",
    "fr": "Chaîne de Munitions",
    "slug": "ammo-chain"
  },
  {
    "en": "Ammo Drum",
    "fr": "Tambour de Munitions",
    "slug": "ammo-drum"
  },
  {
    "en": "Ammo Stock",
    "fr": "Stock de Balles",
    "slug": "ammo-stock"
  },
  {
    "en": "Amp Spike",
    "fr": "Amp Spike",
    "slug": "amp-spike"
  },
  {
    "en": "Anabolic Pollination",
    "fr": "Pollinisation Anabolique",
    "slug": "anabolic-pollination"
  },
  {
    "en": "Anchored Glide",
    "fr": "Planeur Ancré",
    "slug": "anchored-glide"
  },
  {
    "en": "Anemic Agility",
    "fr": "Agilité Anémique",
    "slug": "anemic-agility"
  },
  {
    "en": "Animal Instinct",
    "fr": "Instinct Animal",
    "slug": "animal-instinct"
  },
  {
    "en": "Anti-Flak Plating",
    "fr": "Blindage Anti-Aérien",
    "slug": "anti-flak-plating"
  },
  {
    "en": "Anti-Grav Array",
    "fr": "Réseau Anti-Grav",
    "slug": "anti-grav-array"
  },
  {
    "en": "Anti-Grav Grenade",
    "fr": "Grenade Anti-grav",
    "slug": "anti-grav-grenade"
  },
  {
    "en": "Anti-V",
    "fr": "Anti-V",
    "slug": "anti-v"
  },
  {
    "en": "Anticipation",
    "fr": "Anticipation",
    "slug": "anticipation"
  },
  {
    "en": "Antimatter Absorb",
    "fr": "Absorption d'Antimatière",
    "slug": "antimatter-absorb"
  },
  {
    "en": "Antimatter Mine",
    "fr": "Mine à Antimatière",
    "slug": "antimatter-mine"
  },
  {
    "en": "Antitoxin",
    "fr": "Antitoxine",
    "slug": "antitoxin"
  },
  {
    "en": "Apex Predator",
    "fr": "Grand Prédateur",
    "slug": "apex-predator"
  },
  {
    "en": "Arc Coil",
    "fr": "Bobine Foudroyante",
    "slug": "arc-coil"
  },
  {
    "en": "Archgun Ace",
    "fr": "Virtuose de l'Arch-Fusil",
    "slug": "archgun-ace"
  },
  {
    "en": "Archgun Riven Mod",
    "fr": "Mod Riven d'Arch-Fusil",
    "slug": "archgun-riven-mod"
  },
  {
    "en": "Archon Continuity",
    "fr": "Continuité Archonte",
    "slug": "archon-continuity"
  },
  {
    "en": "Archon Flow",
    "fr": "Flux Archonte",
    "slug": "archon-flow"
  },
  {
    "en": "Archon Intensify",
    "fr": "Intensité Archonte",
    "slug": "archon-intensify"
  },
  {
    "en": "Archon Stretch",
    "fr": "Allonge Archonte",
    "slug": "archon-stretch"
  },
  {
    "en": "Archon Vitality",
    "fr": "Vitalité Archonte",
    "slug": "archon-vitality"
  },
  {
    "en": "Argent Scourge",
    "fr": "Fléau d'Argent",
    "slug": "argent-scourge"
  },
  {
    "en": "Argon Plating",
    "fr": "Placage d'Argon",
    "slug": "argon-plating"
  },
  {
    "en": "Argon Scope",
    "fr": "Viseur à Argon",
    "slug": "argon-scope"
  },
  {
    "en": "Armored Acrobatics",
    "fr": "Acrobaties Blindées",
    "slug": "armored-acrobatics"
  },
  {
    "en": "Armored Agility",
    "fr": "Agilité Blindée",
    "slug": "armored-agility"
  },
  {
    "en": "Armored Evade",
    "fr": "Évasion Blindée",
    "slug": "armored-evade"
  },
  {
    "en": "Armored Recovery",
    "fr": "Récupération Blindée",
    "slug": "armored-recovery"
  },
  {
    "en": "Arrow Mutation",
    "fr": "Mutation de Flèches",
    "slug": "arrow-mutation"
  },
  {
    "en": "Artillery Cheap Shot",
    "fr": "Artillerie Facile",
    "slug": "artillery-cheap-shot"
  },
  {
    "en": "Ashensetmod",
    "fr": "Ashensetmod",
    "slug": "ashensetmod"
  },
  {
    "en": "Assassin Posture",
    "fr": "Posture Assassine",
    "slug": "assassin-posture"
  },
  {
    "en": "Assault Mode",
    "fr": "Mode Assaut",
    "slug": "assault-mode"
  },
  {
    "en": "Assimilate",
    "fr": "Assimilation",
    "slug": "assimilate"
  },
  {
    "en": "Astral Autopsy",
    "fr": "Autopsie Astrale",
    "slug": "astral-autopsy"
  },
  {
    "en": "Astral Bond",
    "fr": "Lien Astral",
    "slug": "astral-bond"
  },
  {
    "en": "Astral Slash",
    "fr": "Tranchant Astral",
    "slug": "astral-slash"
  },
  {
    "en": "Astral Twilight",
    "fr": "Crépuscule Astral",
    "slug": "astral-twilight"
  },
  {
    "en": "Atlantis Vulcan",
    "fr": "Vulcain d'Atlantis",
    "slug": "atlantis-vulcan"
  },
  {
    "en": "Atomic Fallout",
    "fr": "Retombée Atomique",
    "slug": "atomic-fallout"
  },
  {
    "en": "Auger Strike",
    "fr": "Frappe Vrillée",
    "slug": "auger-strike"
  },
  {
    "en": "Augmented Sonar",
    "fr": "Sonar Suraigu",
    "slug": "augmented-sonar"
  },
  {
    "en": "Augur Accord",
    "fr": "Accord de l'Augure",
    "slug": "augur-accord"
  },
  {
    "en": "Augur Message",
    "fr": "Message de l'Augure",
    "slug": "augur-message"
  },
  {
    "en": "Augur Pact",
    "fr": "Pacte de l'Augure",
    "slug": "augur-pact"
  },
  {
    "en": "Augur Reach",
    "fr": "Influence de l'Augure",
    "slug": "augur-reach"
  },
  {
    "en": "Augur Secrets",
    "fr": "Secrets de l'Augure",
    "slug": "augur-secrets"
  },
  {
    "en": "Augur Seeker",
    "fr": "Sourcier de l'Augure",
    "slug": "augur-seeker"
  },
  {
    "en": "Augursetmod",
    "fr": "Augursetmod",
    "slug": "augursetmod"
  },
  {
    "en": "Auto Breach",
    "fr": "Piratage Auto",
    "slug": "auto-breach"
  },
  {
    "en": "Auto Omni",
    "fr": "Auto Omni",
    "slug": "auto-omni"
  },
  {
    "en": "Automatic Trigger",
    "fr": "Détente Automatique",
    "slug": "automatic-trigger"
  },
  {
    "en": "Auxiliary Power",
    "fr": "Alimentation Auxiliaire",
    "slug": "auxiliary-power"
  },
  {
    "en": "Avenging Truth",
    "fr": "Vérité Vengeresse",
    "slug": "avenging-truth"
  },
  {
    "en": "Aviator",
    "fr": "Aviateur",
    "slug": "aviator"
  },
  {
    "en": "Axios Javelineers",
    "fr": "Javeliniers d'Axios",
    "slug": "axios-javelineers"
  },
  {
    "en": "Balanced Posture",
    "fr": "Posture Équilibrée",
    "slug": "balanced-posture"
  },
  {
    "en": "Balefire Surge",
    "fr": "Surcharge Incandescente",
    "slug": "balefire-surge"
  },
  {
    "en": "Ballista Measure",
    "fr": "Mesure de Baliste",
    "slug": "ballista-measure"
  },
  {
    "en": "Ballistic Bullseye",
    "fr": "Cible Balistique",
    "slug": "ballistic-bullseye"
  },
  {
    "en": "Bane Of Corpus",
    "fr": "Fléau des Corpus",
    "slug": "bane-of-corpus"
  },
  {
    "en": "Bane Of Grineer",
    "fr": "Fléau des Grineers",
    "slug": "bane-of-grineer"
  },
  {
    "en": "Bane Of Infested",
    "fr": "Fléau des Infestés",
    "slug": "bane-of-infested"
  },
  {
    "en": "Bane Of Orokin",
    "fr": "Fléau des Orokins",
    "slug": "bane-of-orokin"
  },
  {
    "en": "Bane Of The Murmur",
    "fr": "Fléau du Murmure",
    "slug": "bane-of-the-murmur"
  },
  {
    "en": "Barrel Diffusion",
    "fr": "Canon à Diffusion",
    "slug": "barrel-diffusion"
  },
  {
    "en": "Basilisk Gaze",
    "fr": "Basilisk Gaze",
    "slug": "basilisk-gaze"
  },
  {
    "en": "Basilisk Scales",
    "fr": "Basilisk Scales",
    "slug": "basilisk-scales"
  },
  {
    "en": "Battering Maneuver",
    "fr": "Manœuvre Fracassante",
    "slug": "battering-maneuver"
  },
  {
    "en": "Battle Forge",
    "fr": "Forge de Combat",
    "slug": "battle-forge"
  },
  {
    "en": "Battle Stations",
    "fr": "Stations de combat",
    "slug": "battle-stations"
  },
  {
    "en": "Beguiling Lantern",
    "fr": "Lanterne Séduisante",
    "slug": "beguiling-lantern"
  },
  {
    "en": "Bell Ringer",
    "fr": "Son de Cloche",
    "slug": "bell-ringer"
  },
  {
    "en": "Berserker Fury",
    "fr": "Furie du Berserker",
    "slug": "berserker-fury"
  },
  {
    "en": "Bhisaj-Bal",
    "fr": "Bhisaj-Bal",
    "slug": "bhisaj-bal"
  },
  {
    "en": "Biotic Rounds",
    "fr": "Munitions Biotiques",
    "slug": "biotic-rounds"
  },
  {
    "en": "Bite",
    "fr": "Morsure",
    "slug": "bite"
  },
  {
    "en": "Biting Frost",
    "fr": "Froid Mordant",
    "slug": "biting-frost"
  },
  {
    "en": "Biting Piranha",
    "fr": "Piranha Mordant",
    "slug": "biting-piranha"
  },
  {
    "en": "Blackout Pulse",
    "fr": "Impulsion Atonique",
    "slug": "blackout-pulse"
  },
  {
    "en": "Blade Of Truth",
    "fr": "Lames de la Vérité",
    "slug": "blade-of-truth"
  },
  {
    "en": "Bladed Rounds",
    "fr": "Salves de Lames",
    "slug": "bladed-rounds"
  },
  {
    "en": "Blast Shield",
    "fr": "Charge Isolante",
    "slug": "blast-shield"
  },
  {
    "en": "Blaze",
    "fr": "Flamboiement",
    "slug": "blaze"
  },
  {
    "en": "Blazing Dash",
    "fr": "Blazing Dash",
    "slug": "blazing-dash"
  },
  {
    "en": "Blazing Pillage",
    "fr": "Pillage Ardent",
    "slug": "blazing-pillage"
  },
  {
    "en": "Blazing Steel",
    "fr": "Acier Flamboyant",
    "slug": "blazing-steel"
  },
  {
    "en": "Bleeding Edge",
    "fr": "Rebord Saignant",
    "slug": "bleeding-edge"
  },
  {
    "en": "Bleeding Willow",
    "fr": "Saule Saignant",
    "slug": "bleeding-willow"
  },
  {
    "en": "Blending Talons",
    "fr": "Serres Composées",
    "slug": "blending-talons"
  },
  {
    "en": "Blind Justice",
    "fr": "Justice Aveugle",
    "slug": "blind-justice"
  },
  {
    "en": "Blind Rage",
    "fr": "Colère Aveugle",
    "slug": "blind-rage"
  },
  {
    "en": "Blind Shot",
    "fr": "Tir Aveugle",
    "slug": "blind-shot"
  },
  {
    "en": "Blinding Reave",
    "fr": "Pillage Aveuglant",
    "slug": "blinding-reave"
  },
  {
    "en": "Blood For Ammo",
    "fr": "Munitions Ensanglantées",
    "slug": "blood-for-ammo"
  },
  {
    "en": "Blood For Energy",
    "fr": "Énergie Ensanglantée",
    "slug": "blood-for-energy"
  },
  {
    "en": "Blood For Life",
    "fr": "Vie Ensanglantée",
    "slug": "blood-for-life"
  },
  {
    "en": "Blood Forge",
    "fr": "Forge Ensanglantée",
    "slug": "blood-forge"
  },
  {
    "en": "Blood Rush",
    "fr": "Coup de Sang",
    "slug": "blood-rush"
  },
  {
    "en": "Bloodthirst",
    "fr": "Soif de Sang",
    "slug": "bloodthirst"
  },
  {
    "en": "Blunderbuss",
    "fr": "Tromblon",
    "slug": "blunderbuss"
  },
  {
    "en": "Body Count",
    "fr": "Décompte des Morts",
    "slug": "body-count"
  },
  {
    "en": "Bomb The Landin'",
    "fr": "Atterrissage de fou",
    "slug": "bomb-the-landin"
  },
  {
    "en": "Bonebladesetmod",
    "fr": "Bonebladesetmod",
    "slug": "bonebladesetmod"
  },
  {
    "en": "Bore",
    "fr": "Perceur",
    "slug": "bore"
  },
  {
    "en": "Boreal's Anguish",
    "fr": "Angoisse de Boréal",
    "slug": "boreal-s-anguish"
  },
  {
    "en": "Boreal's Contempt",
    "fr": "Mépris de Boréal",
    "slug": "boreal-s-contempt"
  },
  {
    "en": "Boreal's Hatred",
    "fr": "Haine de Boréal",
    "slug": "boreal-s-hatred"
  },
  {
    "en": "Borealsetmod",
    "fr": "Borealsetmod",
    "slug": "borealsetmod"
  },
  {
    "en": "Botanist",
    "fr": "Botaniste",
    "slug": "botanist"
  },
  {
    "en": "Bounty Hunter",
    "fr": "Chasseur de Prime",
    "slug": "bounty-hunter"
  },
  {
    "en": "Brain Storm",
    "fr": "Tempête Cérébrale",
    "slug": "brain-storm"
  },
  {
    "en": "Breach Loader",
    "fr": "Faiseur de Brèche",
    "slug": "breach-loader"
  },
  {
    "en": "Breach Quanta",
    "fr": "Brèche Quanta",
    "slug": "breach-quanta"
  },
  {
    "en": "Brief Respite",
    "fr": "Court Répit",
    "slug": "brief-respite"
  },
  {
    "en": "Bright Purity",
    "fr": "Pureté Lumineuse",
    "slug": "bright-purity"
  },
  {
    "en": "Broad Eye",
    "fr": "Grand Œil",
    "slug": "broad-eye"
  },
  {
    "en": "Brutal Tide",
    "fr": "Marée Brutale",
    "slug": "brutal-tide"
  },
  {
    "en": "Brute Conditioning",
    "fr": "Conditionnement Brut",
    "slug": "brute-conditioning"
  },
  {
    "en": "Bullet Dance",
    "fr": "Valse de Balles",
    "slug": "bullet-dance"
  },
  {
    "en": "Burdened Magazine",
    "fr": "Chargeur Chargé",
    "slug": "burdened-magazine"
  },
  {
    "en": "Burning Claws",
    "fr": "Griffes Brûlantes",
    "slug": "burning-claws"
  },
  {
    "en": "Burning Hate",
    "fr": "Haine Brûlante",
    "slug": "burning-hate"
  },
  {
    "en": "Burning Wasp",
    "fr": "Guêpe Brûlante",
    "slug": "burning-wasp"
  },
  {
    "en": "Bursting Mass",
    "fr": "Masse éclatante",
    "slug": "bursting-mass"
  },
  {
    "en": "Butcher's Revelry",
    "fr": "Fête de la Viande",
    "slug": "butcher-s-revelry"
  },
  {
    "en": "Buzz Kill",
    "fr": "Rabat-Joie",
    "slug": "buzz-kill"
  },
  {
    "en": "Byteryte",
    "fr": "Sécuroctet",
    "slug": "byteryte"
  },
  {
    "en": "Calculated Redirection",
    "fr": "Redirection Calculée",
    "slug": "calculated-redirection"
  },
  {
    "en": "Calculated Shot",
    "fr": "Tir Calculé",
    "slug": "calculated-shot"
  },
  {
    "en": "Calculated Spring",
    "fr": "Bond Calculé",
    "slug": "calculated-spring"
  },
  {
    "en": "Calculated Victory",
    "fr": "Victoire Calculée",
    "slug": "calculated-victory"
  },
  {
    "en": "Calm & Frenzy",
    "fr": "Calme & Frénésie",
    "slug": "calm-frenzy"
  },
  {
    "en": "Cannonade",
    "fr": "Canonnade",
    "slug": "cannonade"
  },
  {
    "en": "Capacitance",
    "fr": "Surtension",
    "slug": "capacitance"
  },
  {
    "en": "Carnis Carapace",
    "fr": "Carapace Carnis",
    "slug": "carnis-carapace"
  },
  {
    "en": "Carnis Mandible",
    "fr": "Mandibule Carnis",
    "slug": "carnis-mandible"
  },
  {
    "en": "Carnis Stinger",
    "fr": "Dard Carnis",
    "slug": "carnis-stinger"
  },
  {
    "en": "Carving Mantis",
    "fr": "Taillade de Mante",
    "slug": "carving-mantis"
  },
  {
    "en": "Cat's Eye",
    "fr": "Œil de chat",
    "slug": "cat-s-eye"
  },
  {
    "en": "Cataclysmic Continuum",
    "fr": "Continuum Cataclysmique",
    "slug": "cataclysmic-continuum"
  },
  {
    "en": "Cataclysmic Gate",
    "fr": "Porte Cataclysmique",
    "slug": "cataclysmic-gate"
  },
  {
    "en": "Catalyzer Link",
    "fr": "Lien Catalyseur",
    "slug": "catalyzer-link"
  },
  {
    "en": "Catalyzing Shields",
    "fr": "Boucliers Catalysants",
    "slug": "catalyzing-shields"
  },
  {
    "en": "Catapult",
    "fr": "Catapulte",
    "slug": "catapult"
  },
  {
    "en": "Cathode Current",
    "fr": "Courant cathodique",
    "slug": "cathode-current"
  },
  {
    "en": "Caustic Strike",
    "fr": "Caustic Strike",
    "slug": "caustic-strike"
  },
  {
    "en": "Cautious Shot",
    "fr": "Tir Prudent",
    "slug": "cautious-shot"
  },
  {
    "en": "Celestial Nightfall",
    "fr": "Crépuscule Céleste",
    "slug": "celestial-nightfall"
  },
  {
    "en": "Celestial Stomp",
    "fr": "Impact Céleste",
    "slug": "celestial-stomp"
  },
  {
    "en": "Chained Sling",
    "fr": "Chained Sling",
    "slug": "chained-sling"
  },
  {
    "en": "Champion's Blessing",
    "fr": "Bénédiction du Champion",
    "slug": "champion-s-blessing"
  },
  {
    "en": "Chaos Sphere",
    "fr": "Sphère de Chaos",
    "slug": "chaos-sphere"
  },
  {
    "en": "Charged Bullets",
    "fr": "Balles Chargées",
    "slug": "charged-bullets"
  },
  {
    "en": "Charged Chamber",
    "fr": "Chambre Chargée",
    "slug": "charged-chamber"
  },
  {
    "en": "Charged Shell",
    "fr": "Cartouche Chargée",
    "slug": "charged-shell"
  },
  {
    "en": "Charm",
    "fr": "Charme",
    "slug": "charm"
  },
  {
    "en": "Chilling Claws",
    "fr": "Griffes Glaçantes",
    "slug": "chilling-claws"
  },
  {
    "en": "Chilling Globe",
    "fr": "Boule de Glas",
    "slug": "chilling-globe"
  },
  {
    "en": "Chilling Grasp",
    "fr": "Étreinte Glaciale",
    "slug": "chilling-grasp"
  },
  {
    "en": "Chilling Reload",
    "fr": "Rechargement Frissonnant",
    "slug": "chilling-reload"
  },
  {
    "en": "Chromatic Blade",
    "fr": "Lame Chromatique",
    "slug": "chromatic-blade"
  },
  {
    "en": "Clashing Forest",
    "fr": "Affrontement de la Forêt",
    "slug": "clashing-forest"
  },
  {
    "en": "Cleanse Corpus",
    "fr": "Purifie-Corpus",
    "slug": "cleanse-corpus"
  },
  {
    "en": "Cleanse Grineer",
    "fr": "Purifie-Grineers",
    "slug": "cleanse-grineer"
  },
  {
    "en": "Cleanse Infested",
    "fr": "Purifie-Infestés",
    "slug": "cleanse-infested"
  },
  {
    "en": "Cleanse Orokin",
    "fr": "Purifie-Orokins",
    "slug": "cleanse-orokin"
  },
  {
    "en": "Cleanse The Murmur",
    "fr": "Purifie-Murmure",
    "slug": "cleanse-the-murmur"
  },
  {
    "en": "Cleaving Whirlwind",
    "fr": "Entaille Tornade",
    "slug": "cleaving-whirlwind"
  },
  {
    "en": "Clip Delegation",
    "fr": "Chargeur Surchargé",
    "slug": "clip-delegation"
  },
  {
    "en": "Coaction Drift",
    "fr": "Art de la Coaction",
    "slug": "coaction-drift"
  },
  {
    "en": "Coil Recharge",
    "fr": "Recharge des Spires",
    "slug": "coil-recharge"
  },
  {
    "en": "Coiling Viper",
    "fr": "Étreinte de la Vipère",
    "slug": "coiling-viper"
  },
  {
    "en": "Cold Arrival",
    "fr": "Atterrissage Frigide",
    "slug": "cold-arrival"
  },
  {
    "en": "Cold Snap",
    "fr": "Coup de Froid",
    "slug": "cold-snap"
  },
  {
    "en": "Collision Force",
    "fr": "Force de Choc",
    "slug": "collision-force"
  },
  {
    "en": "Combat Discipline",
    "fr": "Discipline de Combat",
    "slug": "combat-discipline"
  },
  {
    "en": "Combat Reload",
    "fr": "Rechargement de Combat",
    "slug": "combat-reload"
  },
  {
    "en": "Combo Fury",
    "fr": "Combo Furie",
    "slug": "combo-fury"
  },
  {
    "en": "Combo Killer",
    "fr": "Combo Meurtrier",
    "slug": "combo-killer"
  },
  {
    "en": "Combustion Beam",
    "fr": "Rayon à Combustion",
    "slug": "combustion-beam"
  },
  {
    "en": "Combustion Rounds",
    "fr": "Cartouches à Combustion",
    "slug": "combustion-rounds"
  },
  {
    "en": "Comet Blast",
    "fr": "Comète Explosive",
    "slug": "comet-blast"
  },
  {
    "en": "Comet Rounds",
    "fr": "Cartouches Comètes",
    "slug": "comet-rounds"
  },
  {
    "en": "Companion Weapon Riven Mod",
    "fr": "Mod Riven d'Arme de Compagnon",
    "slug": "companion-weapon-riven-mod"
  },
  {
    "en": "Computer Cop",
    "fr": "Police Informatique",
    "slug": "computer-cop"
  },
  {
    "en": "Concealed Explosives",
    "fr": "Explosifs Dissimulés",
    "slug": "concealed-explosives"
  },
  {
    "en": "Concentrated Arrow",
    "fr": "Flèche Concentrée",
    "slug": "concentrated-arrow"
  },
  {
    "en": "Concussion Rounds",
    "fr": "Balles de Commotion",
    "slug": "concussion-rounds"
  },
  {
    "en": "Condition Overload",
    "fr": "Surcharge d'État",
    "slug": "condition-overload"
  },
  {
    "en": "Condition's Perfection",
    "fr": "Condition Parfaite",
    "slug": "condition-s-perfection"
  },
  {
    "en": "Conductive Blade",
    "fr": "Lame Conductrice",
    "slug": "conductive-blade"
  },
  {
    "en": "Conductive Sphere",
    "fr": "Sphère Conductrice",
    "slug": "conductive-sphere"
  },
  {
    "en": "Conductor",
    "fr": "Chef d'orchestre",
    "slug": "conductor"
  },
  {
    "en": "Conic Nozzle",
    "fr": "Jet conique",
    "slug": "conic-nozzle"
  },
  {
    "en": "Constitution",
    "fr": "Constitution",
    "slug": "constitution"
  },
  {
    "en": "Contagion Cloud",
    "fr": "Brume de Contagion",
    "slug": "contagion-cloud"
  },
  {
    "en": "Contagious Bond",
    "fr": "Lien Contagieux",
    "slug": "contagious-bond"
  },
  {
    "en": "Contagious Spread",
    "fr": "Propagation Contagieuse",
    "slug": "contagious-spread"
  },
  {
    "en": "Containment Breach",
    "fr": "Brèche de Confinement",
    "slug": "containment-breach"
  },
  {
    "en": "Contamination Casing",
    "fr": "Charge Contaminée",
    "slug": "contamination-casing"
  },
  {
    "en": "Contamination Wave",
    "fr": "Contamination Wave",
    "slug": "contamination-wave"
  },
  {
    "en": "Continuity",
    "fr": "Continuité",
    "slug": "continuity"
  },
  {
    "en": "Continuous Misery",
    "fr": "Souffrances Continues",
    "slug": "continuous-misery"
  },
  {
    "en": "Controlled Slide",
    "fr": "Glissade Contrôlée",
    "slug": "controlled-slide"
  },
  {
    "en": "Convulsion",
    "fr": "Convulsion",
    "slug": "convulsion"
  },
  {
    "en": "Coolant Leak",
    "fr": "Fuite de Réfrigérant",
    "slug": "coolant-leak"
  },
  {
    "en": "Cordon",
    "fr": "Cordon",
    "slug": "cordon"
  },
  {
    "en": "Corrosive Projection",
    "fr": "Projection Corrosive",
    "slug": "corrosive-projection"
  },
  {
    "en": "Corrupt Charge",
    "fr": "Charge Corrompue",
    "slug": "corrupt-charge"
  },
  {
    "en": "Counter Pulse",
    "fr": "Polarisation Inversée",
    "slug": "counter-pulse"
  },
  {
    "en": "Counterbalance",
    "fr": "Contrepoids",
    "slug": "counterbalance"
  },
  {
    "en": "Countermeasures",
    "fr": "Contre-mesures",
    "slug": "countermeasures"
  },
  {
    "en": "Counterweight",
    "fr": "Percussion",
    "slug": "counterweight"
  },
  {
    "en": "Covert Bond",
    "fr": "Lien Secret",
    "slug": "covert-bond"
  },
  {
    "en": "Covert Lethality",
    "fr": "Létalité Furtive",
    "slug": "covert-lethality"
  },
  {
    "en": "Crash Course",
    "fr": "Collision Imminente",
    "slug": "crash-course"
  },
  {
    "en": "Crash Shot",
    "fr": "Tir Crash",
    "slug": "crash-shot"
  },
  {
    "en": "Crashing Havoc",
    "fr": "Ravage Tonitruant",
    "slug": "crashing-havoc"
  },
  {
    "en": "Crashing Timber",
    "fr": "Rondin Écrasant",
    "slug": "crashing-timber"
  },
  {
    "en": "Creeping Bullseye",
    "fr": "Mire Rampante",
    "slug": "creeping-bullseye"
  },
  {
    "en": "Creeping Terrify",
    "fr": "Terreur Insidieuse",
    "slug": "creeping-terrify"
  },
  {
    "en": "Crescent Charge",
    "fr": "Charge Ascendante",
    "slug": "crescent-charge"
  },
  {
    "en": "Crescent Devolution",
    "fr": "Régression Nocturne",
    "slug": "crescent-devolution"
  },
  {
    "en": "Crimson Dervish",
    "fr": "Derviche Cramoisi",
    "slug": "crimson-dervish"
  },
  {
    "en": "Crimson Fugue",
    "fr": "Passe Pourpre",
    "slug": "crimson-fugue"
  },
  {
    "en": "Crippling Dash",
    "fr": "Crippling Dash",
    "slug": "crippling-dash"
  },
  {
    "en": "Critical Deceleration",
    "fr": "Décélération Critique",
    "slug": "critical-deceleration"
  },
  {
    "en": "Critical Delay",
    "fr": "Délai Critique",
    "slug": "critical-delay"
  },
  {
    "en": "Critical Focus",
    "fr": "Focus Critique",
    "slug": "critical-focus"
  },
  {
    "en": "Critical Meltdown",
    "fr": "Fusion Critique",
    "slug": "critical-meltdown"
  },
  {
    "en": "Critical Mutation",
    "fr": "Mutation Critique",
    "slug": "critical-mutation"
  },
  {
    "en": "Critical Precision",
    "fr": "Précision Critique",
    "slug": "critical-precision"
  },
  {
    "en": "Critical Surge",
    "fr": "Surcharge Critique",
    "slug": "critical-surge"
  },
  {
    "en": "Crossing Snakes",
    "fr": "Serpents Croisés",
    "slug": "crossing-snakes"
  },
  {
    "en": "Crowd Dispersion",
    "fr": "Dispersion des Foules",
    "slug": "crowd-dispersion"
  },
  {
    "en": "Cruising Speed",
    "fr": "Vitesse de Croisière",
    "slug": "cruising-speed"
  },
  {
    "en": "Crushing Ruin",
    "fr": "Ruine Dévastatrice",
    "slug": "crushing-ruin"
  },
  {
    "en": "Cryo Coating",
    "fr": "Recouvrement Cryo",
    "slug": "cryo-coating"
  },
  {
    "en": "Cryo Rounds",
    "fr": "Balles Cryogéniques",
    "slug": "cryo-rounds"
  },
  {
    "en": "Cull The Weak",
    "fr": "Loi de la Jungle",
    "slug": "cull-the-weak"
  },
  {
    "en": "Cunning Aspect",
    "fr": "Aspect Rusé",
    "slug": "cunning-aspect"
  },
  {
    "en": "Cunning Drift",
    "fr": "Art de la Ruse",
    "slug": "cunning-drift"
  },
  {
    "en": "Cutting Edge",
    "fr": "Rebord Tranchant",
    "slug": "cutting-edge"
  },
  {
    "en": "Cyclone Kraken",
    "fr": "Kraken Cyclonique",
    "slug": "cyclone-kraken"
  },
  {
    "en": "Damage Decoy",
    "fr": "Leurre de Dégâts",
    "slug": "damage-decoy"
  },
  {
    "en": "Damzav-Vati",
    "fr": "Damzav-Vati",
    "slug": "damzav-vati"
  },
  {
    "en": "Dark Propagation",
    "fr": "Propagation Sombre",
    "slug": "dark-propagation"
  },
  {
    "en": "Dead Eye",
    "fr": "Tireur d’Élite",
    "slug": "dead-eye"
  },
  {
    "en": "Deadly Efficiency",
    "fr": "Efficacité Mortelle",
    "slug": "deadly-efficiency"
  },
  {
    "en": "Deadly Maneuvers",
    "fr": "Manœuvres Mortelles",
    "slug": "deadly-maneuvers"
  },
  {
    "en": "Deadly Sequence",
    "fr": "Séquence Meurtrière",
    "slug": "deadly-sequence"
  },
  {
    "en": "Death Blossom",
    "fr": "Floraison mortelle",
    "slug": "death-blossom"
  },
  {
    "en": "Deceptive Bond",
    "fr": "Lien Trompeur",
    "slug": "deceptive-bond"
  },
  {
    "en": "Decisive Judgement",
    "fr": "Jugement Décisif",
    "slug": "decisive-judgement"
  },
  {
    "en": "Deep Freeze",
    "fr": "Froid Pénétrant",
    "slug": "deep-freeze"
  },
  {
    "en": "Defensive Fire",
    "fr": "Tir défensif",
    "slug": "defensive-fire"
  },
  {
    "en": "Defiled Reckoning",
    "fr": "Jugement Profané",
    "slug": "defiled-reckoning"
  },
  {
    "en": "Defiled Snapdragon",
    "fr": "Ire Souillée du Dragon",
    "slug": "defiled-snapdragon"
  },
  {
    "en": "Deft Tempo",
    "fr": "Cadence Habile",
    "slug": "deft-tempo"
  },
  {
    "en": "Depleted Reload",
    "fr": "Recharge Réduite",
    "slug": "depleted-reload"
  },
  {
    "en": "Desiccation's Curse",
    "fr": "Malédiction de la Dessiccation",
    "slug": "desiccation-s-curse"
  },
  {
    "en": "Despoil",
    "fr": "Exhumation",
    "slug": "despoil"
  },
  {
    "en": "Detect Vulnerability",
    "fr": "Détection de Vulnérabilité",
    "slug": "detect-vulnerability"
  },
  {
    "en": "Diamond Skin",
    "fr": "Peau de Diamant",
    "slug": "diamond-skin"
  },
  {
    "en": "Dig",
    "fr": "Déterrement",
    "slug": "dig"
  },
  {
    "en": "Directed Convergence",
    "fr": "Convergence Maîtrisée",
    "slug": "directed-convergence"
  },
  {
    "en": "Disabling Conditioning",
    "fr": "Conditionnement de Neutralisation",
    "slug": "disabling-conditioning"
  },
  {
    "en": "Disarming Blast",
    "fr": "Disarming Blast",
    "slug": "disarming-blast"
  },
  {
    "en": "Disarming Purity",
    "fr": "Pureté Désarmante",
    "slug": "disarming-purity"
  },
  {
    "en": "Disarming Sling",
    "fr": "Disarming Sling",
    "slug": "disarming-sling"
  },
  {
    "en": "Discharge Strike",
    "fr": "Frappe Spoliante",
    "slug": "discharge-strike"
  },
  {
    "en": "Discipline's Merit",
    "fr": "Mérite de la Discipline",
    "slug": "discipline-s-merit"
  },
  {
    "en": "Disorienting Blast",
    "fr": "Disorienting Blast",
    "slug": "disorienting-blast"
  },
  {
    "en": "Dispatch Overdrive",
    "fr": "Surcharge Expéditive",
    "slug": "dispatch-overdrive"
  },
  {
    "en": "Disruptor",
    "fr": "Perturbateur",
    "slug": "disruptor"
  },
  {
    "en": "Distilled Contamination",
    "fr": "Distilled Contamination",
    "slug": "distilled-contamination"
  },
  {
    "en": "Diversified Denial",
    "fr": "Déni Diversifié",
    "slug": "diversified-denial"
  },
  {
    "en": "Dividing Blades",
    "fr": "Lames Scindantes",
    "slug": "dividing-blades"
  },
  {
    "en": "Divine Retribution",
    "fr": "Rétribution Divine",
    "slug": "divine-retribution"
  },
  {
    "en": "Dizzying Rounds",
    "fr": "Tirs Déroutants",
    "slug": "dizzying-rounds"
  },
  {
    "en": "Double Tap",
    "fr": "Double Coup",
    "slug": "double-tap"
  },
  {
    "en": "Double-Barrel Drift",
    "fr": "Canon Double Amorti",
    "slug": "double-barrel-drift"
  },
  {
    "en": "Draining Bite",
    "fr": "Morsure Vampirique",
    "slug": "draining-bite"
  },
  {
    "en": "Draining Gloom",
    "fr": "Morosité Épuisante",
    "slug": "draining-gloom"
  },
  {
    "en": "Dread Ward",
    "fr": "Protection de l'angoisse",
    "slug": "dread-ward"
  },
  {
    "en": "Dreamer's Bond",
    "fr": "Lien du Rêveur",
    "slug": "dreamer-s-bond"
  },
  {
    "en": "Dreamer's Wrath",
    "fr": "Colère du Rêveur",
    "slug": "dreamer-s-wrath"
  },
  {
    "en": "Drifting Contact",
    "fr": "Contact Errant",
    "slug": "drifting-contact"
  },
  {
    "en": "Drive-Duster",
    "fr": "Le Nettoyeur",
    "slug": "drive-duster"
  },
  {
    "en": "Dual Rounds",
    "fr": "Coups Doubles",
    "slug": "dual-rounds"
  },
  {
    "en": "Duality",
    "fr": "Dualité",
    "slug": "duality"
  },
  {
    "en": "Duplex Bond",
    "fr": "Lien Duplex",
    "slug": "duplex-bond"
  },
  {
    "en": "Eagle Eye",
    "fr": "Œil d'Aigle",
    "slug": "eagle-eye"
  },
  {
    "en": "Efficient Beams",
    "fr": "Rayons efficaces",
    "slug": "efficient-beams"
  },
  {
    "en": "Efficient Transferral",
    "fr": "Transfert Efficace",
    "slug": "efficient-transferral"
  },
  {
    "en": "Eject Magazine",
    "fr": "Chargeur Éjectable",
    "slug": "eject-magazine"
  },
  {
    "en": "Electrified Barrel",
    "fr": "Canon Électrifié",
    "slug": "electrified-barrel"
  },
  {
    "en": "Electro Pulse",
    "fr": "Impulsion Électrique",
    "slug": "electro-pulse"
  },
  {
    "en": "Electromagnetic Shielding",
    "fr": "Bouclier Électromagnétique",
    "slug": "electromagnetic-shielding"
  },
  {
    "en": "Elemental Sandstorm",
    "fr": "Tempête de Sable Élémentaire",
    "slug": "elemental-sandstorm"
  },
  {
    "en": "Eleventh Storm",
    "fr": "Onzième Tempête",
    "slug": "eleventh-storm"
  },
  {
    "en": "Elusive Posture",
    "fr": "Posture Insaisissable",
    "slug": "elusive-posture"
  },
  {
    "en": "Elusive Retribution",
    "fr": "Rétribution Insaisissable",
    "slug": "elusive-retribution"
  },
  {
    "en": "Embedded Catalyzer",
    "fr": "Catalyseur Incorporé",
    "slug": "embedded-catalyzer"
  },
  {
    "en": "Emergent Aftermath",
    "fr": "Conséquence Inattendue",
    "slug": "emergent-aftermath"
  },
  {
    "en": "Emp Aura",
    "fr": "Aura IEM",
    "slug": "emp-aura"
  },
  {
    "en": "Empowered Blades",
    "fr": "Lames Surchargées",
    "slug": "empowered-blades"
  },
  {
    "en": "Empowered Quiver",
    "fr": "Carquois Surchargé",
    "slug": "empowered-quiver"
  },
  {
    "en": "Endless Lullaby",
    "fr": "Accalmie Infinie",
    "slug": "endless-lullaby"
  },
  {
    "en": "Endoparasitic Vector",
    "fr": "Vecteur Endoparasite",
    "slug": "endoparasitic-vector"
  },
  {
    "en": "Endurance Drift",
    "fr": "Art de l'Endurance",
    "slug": "endurance-drift"
  },
  {
    "en": "Enduring Affliction",
    "fr": "Affliction Persistante",
    "slug": "enduring-affliction"
  },
  {
    "en": "Enduring Strike",
    "fr": "Frappe Durable",
    "slug": "enduring-strike"
  },
  {
    "en": "Enduring Tides",
    "fr": "Enduring Tides",
    "slug": "enduring-tides"
  },
  {
    "en": "Enemy Radar",
    "fr": "Radar Ennemi",
    "slug": "enemy-radar"
  },
  {
    "en": "Enemy Sense",
    "fr": "Perception des Ennemis",
    "slug": "enemy-sense"
  },
  {
    "en": "Energizing Shot",
    "fr": "Tir Énergisant",
    "slug": "energizing-shot"
  },
  {
    "en": "Energy Amplifier",
    "fr": "Amplificateur d'Énergie",
    "slug": "energy-amplifier"
  },
  {
    "en": "Energy Channel",
    "fr": "Canalisation d'Énergie",
    "slug": "energy-channel"
  },
  {
    "en": "Energy Conversion",
    "fr": "Conversion d'Énergie",
    "slug": "energy-conversion"
  },
  {
    "en": "Energy Field",
    "fr": "Champ d'Énergie",
    "slug": "energy-field"
  },
  {
    "en": "Energy Generator",
    "fr": "Générateur d'Énergie",
    "slug": "energy-generator"
  },
  {
    "en": "Energy Inversion",
    "fr": "Inversion d'Énergie",
    "slug": "energy-inversion"
  },
  {
    "en": "Energy Nexus",
    "fr": "Nexus d'Énergie",
    "slug": "energy-nexus"
  },
  {
    "en": "Energy Pulse",
    "fr": "Energy Pulse",
    "slug": "energy-pulse"
  },
  {
    "en": "Energy Siphon",
    "fr": "Siphon d'Énergie",
    "slug": "energy-siphon"
  },
  {
    "en": "Energy Transfer",
    "fr": "Transfert d'Énergie",
    "slug": "energy-transfer"
  },
  {
    "en": "Enhanced Durability",
    "fr": "Durabilité Améliorée",
    "slug": "enhanced-durability"
  },
  {
    "en": "Enhanced Vitality",
    "fr": "Vitalité Améliorée",
    "slug": "enhanced-vitality"
  },
  {
    "en": "Enraged",
    "fr": "Enragée",
    "slug": "enraged"
  },
  {
    "en": "Entropy Burst",
    "fr": "Rafale Entropique",
    "slug": "entropy-burst"
  },
  {
    "en": "Entropy Detonation",
    "fr": "Détonation Entropique",
    "slug": "entropy-detonation"
  },
  {
    "en": "Entropy Flight",
    "fr": "Vol Entropique",
    "slug": "entropy-flight"
  },
  {
    "en": "Entropy Spike",
    "fr": "Pointe Entropique",
    "slug": "entropy-spike"
  },
  {
    "en": "Enveloping Cloud",
    "fr": "Nuage Enveloppant",
    "slug": "enveloping-cloud"
  },
  {
    "en": "Equilibrium",
    "fr": "Équilibre",
    "slug": "equilibrium"
  },
  {
    "en": "Equilibrium Audit",
    "fr": "Audit d'Équilibre",
    "slug": "equilibrium-audit"
  },
  {
    "en": "Eroding Blight",
    "fr": "Fléau Érodant",
    "slug": "eroding-blight"
  },
  {
    "en": "Escape Velocity",
    "fr": "Terrier de Lapin",
    "slug": "escape-velocity"
  },
  {
    "en": "Eternal Gaze",
    "fr": "Eternal Gaze",
    "slug": "eternal-gaze"
  },
  {
    "en": "Eternal War",
    "fr": "Guerre Éternelle",
    "slug": "eternal-war"
  },
  {
    "en": "Evasive Denial",
    "fr": "Déni Évasif",
    "slug": "evasive-denial"
  },
  {
    "en": "Everlasting Ward",
    "fr": "Protection Éternelle",
    "slug": "everlasting-ward"
  },
  {
    "en": "Executing Dash",
    "fr": "Executing Dash",
    "slug": "executing-dash"
  },
  {
    "en": "Eximus Advantage",
    "fr": "Avantage Eximus",
    "slug": "eximus-advantage"
  },
  {
    "en": "Exothermic",
    "fr": "Exothermique",
    "slug": "exothermic"
  },
  {
    "en": "Expel Corpus",
    "fr": "Expulse-Corpus",
    "slug": "expel-corpus"
  },
  {
    "en": "Expel Grineer",
    "fr": "Expulse-Grineers",
    "slug": "expel-grineer"
  },
  {
    "en": "Expel Infested",
    "fr": "Expulse-Infestés",
    "slug": "expel-infested"
  },
  {
    "en": "Expel Orokin",
    "fr": "Expulse-Orokins",
    "slug": "expel-orokin"
  },
  {
    "en": "Expel The Murmur",
    "fr": "Expulse-Murmure",
    "slug": "expel-the-murmur"
  },
  {
    "en": "Explosive Demise",
    "fr": "Fin Explosive",
    "slug": "explosive-demise"
  },
  {
    "en": "Explosive Legerdemain",
    "fr": "Prestidigitation Explosive",
    "slug": "explosive-legerdemain"
  },
  {
    "en": "Exposing Harpoon",
    "fr": "Harpon Inquisiteur",
    "slug": "exposing-harpoon"
  },
  {
    "en": "Extend",
    "fr": "Prolongement",
    "slug": "extend"
  },
  {
    "en": "Extreme Velocity",
    "fr": "Vélocité Extrême",
    "slug": "extreme-velocity"
  },
  {
    "en": "Failsafe",
    "fr": "Sécurité Intégrée",
    "slug": "failsafe"
  },
  {
    "en": "Fanged Fusillade",
    "fr": "Fusillade de Crocs",
    "slug": "fanged-fusillade"
  },
  {
    "en": "Far Sling",
    "fr": "Far Sling",
    "slug": "far-sling"
  },
  {
    "en": "Fass",
    "fr": "Fass",
    "slug": "fass"
  },
  {
    "en": "Fass Canticle",
    "fr": "Cantique de Fass",
    "slug": "fass-canticle"
  },
  {
    "en": "Fast Deflection",
    "fr": "Déviation Rapide",
    "slug": "fast-deflection"
  },
  {
    "en": "Fast Hands",
    "fr": "Mains Rapides",
    "slug": "fast-hands"
  },
  {
    "en": "Fatal Acceleration",
    "fr": "Accélération Fatale",
    "slug": "fatal-acceleration"
  },
  {
    "en": "Fatal Attraction",
    "fr": "Attraction Fatale",
    "slug": "fatal-attraction"
  },
  {
    "en": "Fateful Truth",
    "fr": "Vérité Fatidique",
    "slug": "fateful-truth"
  },
  {
    "en": "Fear Sense",
    "fr": "Perception de la Peur",
    "slug": "fear-sense"
  },
  {
    "en": "Feathered Arrows",
    "fr": "Flèches Empennées",
    "slug": "feathered-arrows"
  },
  {
    "en": "Femursetmod",
    "fr": "Femursetmod",
    "slug": "femursetmod"
  },
  {
    "en": "Ferocity",
    "fr": "Férocité",
    "slug": "ferocity"
  },
  {
    "en": "Fetch",
    "fr": "Va chercher",
    "slug": "fetch"
  },
  {
    "en": "Fever Strike",
    "fr": "Frappe de Fièvre",
    "slug": "fever-strike"
  },
  {
    "en": "Final Act",
    "fr": "Acte Final",
    "slug": "final-act"
  },
  {
    "en": "Final Harbinger",
    "fr": "Dernier Présage",
    "slug": "final-harbinger"
  },
  {
    "en": "Final Tap",
    "fr": "Coup Final",
    "slug": "final-tap"
  },
  {
    "en": "Finishing Touch",
    "fr": "Coup de Grâce",
    "slug": "finishing-touch"
  },
  {
    "en": "Fire Suppression",
    "fr": "Suppression d'incendie",
    "slug": "fire-suppression"
  },
  {
    "en": "Fireball Frenzy",
    "fr": "Feu Frénétique",
    "slug": "fireball-frenzy"
  },
  {
    "en": "Fired Up",
    "fr": "Allumage",
    "slug": "fired-up"
  },
  {
    "en": "Firestorm",
    "fr": "Tempête de Feu",
    "slug": "firestorm"
  },
  {
    "en": "Firewalker",
    "fr": "Mise à Feu",
    "slug": "firewalker"
  },
  {
    "en": "Firewall",
    "fr": "Pare-Feu",
    "slug": "firewall"
  },
  {
    "en": "Fizzbang Flourish",
    "fr": "Éclosion Fizzbang",
    "slug": "fizzbang-flourish"
  },
  {
    "en": "Flailing Branch",
    "fr": "Branche Battante",
    "slug": "flailing-branch"
  },
  {
    "en": "Flak Shot",
    "fr": "Tir antiaérien",
    "slug": "flak-shot"
  },
  {
    "en": "Flame Blast",
    "fr": "Flame Blast",
    "slug": "flame-blast"
  },
  {
    "en": "Flame Gland",
    "fr": "Glande Inflammable",
    "slug": "flame-gland"
  },
  {
    "en": "Flame Repellent",
    "fr": "Ignifugé",
    "slug": "flame-repellent"
  },
  {
    "en": "Flechette",
    "fr": "Fléchette",
    "slug": "flechette"
  },
  {
    "en": "Fleeting Expertise",
    "fr": "Expertise Éphémère",
    "slug": "fleeting-expertise"
  },
  {
    "en": "Flow",
    "fr": "Flux",
    "slug": "flow"
  },
  {
    "en": "Flow Burn",
    "fr": "Flux brûlant",
    "slug": "flow-burn"
  },
  {
    "en": "Flux Overdrive",
    "fr": "Surcharge de Flux",
    "slug": "flux-overdrive"
  },
  {
    "en": "Focus Energy",
    "fr": "Concentration d'Énergie",
    "slug": "focus-energy"
  },
  {
    "en": "Focus Radon",
    "fr": "Radon Concentré",
    "slug": "focus-radon"
  },
  {
    "en": "Focused Acceleration",
    "fr": "Accélération Convergente",
    "slug": "focused-acceleration"
  },
  {
    "en": "Focused Defense",
    "fr": "Défense Focalisée",
    "slug": "focused-defense"
  },
  {
    "en": "Focused Prospectus",
    "fr": "Programme Ciblé",
    "slug": "focused-prospectus"
  },
  {
    "en": "Follow Through",
    "fr": "Poursuivant",
    "slug": "follow-through"
  },
  {
    "en": "Fomorian Accelerant",
    "fr": "Poudre Fomorienne",
    "slug": "fomorian-accelerant"
  },
  {
    "en": "Form Up",
    "fr": "Rassemblement",
    "slug": "form-up"
  },
  {
    "en": "Fortifying Fire",
    "fr": "Tir Fortifiant",
    "slug": "fortifying-fire"
  },
  {
    "en": "Fortitude",
    "fr": "Courage",
    "slug": "fortitude"
  },
  {
    "en": "Forward Artillery",
    "fr": "Pièce Principale",
    "slug": "forward-artillery"
  },
  {
    "en": "Four Riders",
    "fr": "Quatre Cavaliers",
    "slug": "four-riders"
  },
  {
    "en": "Fracturing Crush",
    "fr": "Écrasement Fracturant",
    "slug": "fracturing-crush"
  },
  {
    "en": "Fracturing Wind",
    "fr": "Vent Fracturant",
    "slug": "fracturing-wind"
  },
  {
    "en": "Frail Momentum",
    "fr": "Élan Frêle",
    "slug": "frail-momentum"
  },
  {
    "en": "Freeze Force",
    "fr": "Force de Gel",
    "slug": "freeze-force"
  },
  {
    "en": "Frenzied Posture",
    "fr": "Posture Frénétique",
    "slug": "frenzied-posture"
  },
  {
    "en": "Frigid Blast",
    "fr": "Explosion Glaciale",
    "slug": "frigid-blast"
  },
  {
    "en": "Frost Jaw",
    "fr": "Mâchoire Gelée",
    "slug": "frost-jaw"
  },
  {
    "en": "Frostbite",
    "fr": "Engelure",
    "slug": "frostbite"
  },
  {
    "en": "Full Capacity",
    "fr": "Pleine Capacité",
    "slug": "full-capacity"
  },
  {
    "en": "Full Contact",
    "fr": "Full-Contact",
    "slug": "full-contact"
  },
  {
    "en": "Fulmination",
    "fr": "Fulmination",
    "slug": "fulmination"
  },
  {
    "en": "Funnel Clouds",
    "fr": "Tourbillons",
    "slug": "funnel-clouds"
  },
  {
    "en": "Furious Javelin",
    "fr": "Javelot Furieux",
    "slug": "furious-javelin"
  },
  {
    "en": "Furor",
    "fr": "Débordement",
    "slug": "furor"
  },
  {
    "en": "Fury",
    "fr": "Furie",
    "slug": "fury"
  },
  {
    "en": "Fused Crucible",
    "fr": "Fusion du Creuset",
    "slug": "fused-crucible"
  },
  {
    "en": "Fused Reservoir",
    "fr": "Fusion des Réservoirs",
    "slug": "fused-reservoir"
  },
  {
    "en": "Gaia's Tragedy",
    "fr": "Tragédie de Gaïa",
    "slug": "gaia-s-tragedy"
  },
  {
    "en": "Gale Kick",
    "fr": "Rafale de coups de pied",
    "slug": "gale-kick"
  },
  {
    "en": "Galeforce Dawn",
    "fr": "Bourrasque de l'Aube",
    "slug": "galeforce-dawn"
  },
  {
    "en": "Galvanized Acceleration",
    "fr": "Accélération Galvanisée",
    "slug": "galvanized-acceleration"
  },
  {
    "en": "Galvanized Aptitude",
    "fr": "Aptitude Galvanisée",
    "slug": "galvanized-aptitude"
  },
  {
    "en": "Galvanized Chamber",
    "fr": "Chambre Galvanisée",
    "slug": "galvanized-chamber"
  },
  {
    "en": "Galvanized Crosshairs",
    "fr": "Réticule Galvanisé",
    "slug": "galvanized-crosshairs"
  },
  {
    "en": "Galvanized Diffusion",
    "fr": "Diffusion Galvanisée",
    "slug": "galvanized-diffusion"
  },
  {
    "en": "Galvanized Elementalist",
    "fr": "Elémentaliste Galvanisé",
    "slug": "galvanized-elementalist"
  },
  {
    "en": "Galvanized Hell",
    "fr": "Enfer Galvanisé",
    "slug": "galvanized-hell"
  },
  {
    "en": "Galvanized Reflex",
    "fr": "Réflexe Galvanisé",
    "slug": "galvanized-reflex"
  },
  {
    "en": "Galvanized Savvy",
    "fr": "Habileté Galvanisée",
    "slug": "galvanized-savvy"
  },
  {
    "en": "Galvanized Scope",
    "fr": "Viseur Galvanisé",
    "slug": "galvanized-scope"
  },
  {
    "en": "Galvanized Shot",
    "fr": "Tir Galvanisé",
    "slug": "galvanized-shot"
  },
  {
    "en": "Galvanized Steel",
    "fr": "Acier Galvanisé",
    "slug": "galvanized-steel"
  },
  {
    "en": "Gastro",
    "fr": "Gastro",
    "slug": "gastro"
  },
  {
    "en": "Gemini Cross",
    "fr": "Croisement des Gémeaux",
    "slug": "gemini-cross"
  },
  {
    "en": "Ghost",
    "fr": "Fantôme",
    "slug": "ghost"
  },
  {
    "en": "Gilded Truth",
    "fr": "Vérité Dorée",
    "slug": "gilded-truth"
  },
  {
    "en": "Glacial Edge",
    "fr": "Rebord Glacial",
    "slug": "glacial-edge"
  },
  {
    "en": "Gladiator Aegis",
    "fr": "Égide du Gladiateur",
    "slug": "gladiator-aegis"
  },
  {
    "en": "Gladiator Finesse",
    "fr": "Finesse du Gladiateur",
    "slug": "gladiator-finesse"
  },
  {
    "en": "Gladiator Might",
    "fr": "Puissance du Gladiateur",
    "slug": "gladiator-might"
  },
  {
    "en": "Gladiator Resolve",
    "fr": "Résolution du Gladiateur",
    "slug": "gladiator-resolve"
  },
  {
    "en": "Gladiator Rush",
    "fr": "Ruée du Gladiateur",
    "slug": "gladiator-rush"
  },
  {
    "en": "Gladiator Vice",
    "fr": "Vice du Gladiateur",
    "slug": "gladiator-vice"
  },
  {
    "en": "Gladiatorsetmod",
    "fr": "Gladiatorsetmod",
    "slug": "gladiatorsetmod"
  },
  {
    "en": "Gleaming Blight",
    "fr": "Fléau Brillant",
    "slug": "gleaming-blight"
  },
  {
    "en": "Gleaming Talon",
    "fr": "Serre Étincelante",
    "slug": "gleaming-talon"
  },
  {
    "en": "Gnashing Payara",
    "fr": "Grincement du Payara",
    "slug": "gnashing-payara"
  },
  {
    "en": "Gorgon Frenzy",
    "fr": "Frénésie de Gorgone",
    "slug": "gorgon-frenzy"
  },
  {
    "en": "Gourmand",
    "fr": "Gourmand",
    "slug": "gourmand"
  },
  {
    "en": "Granum's Nemesis",
    "fr": "Tourment de Granum",
    "slug": "granum-s-nemesis"
  },
  {
    "en": "Greedy Pull",
    "fr": "Attraction Avide",
    "slug": "greedy-pull"
  },
  {
    "en": "Grim Fury",
    "fr": "Fureur Sombre",
    "slug": "grim-fury"
  },
  {
    "en": "Grinloked",
    "fr": "Grinloké",
    "slug": "grinloked"
  },
  {
    "en": "Growing Power",
    "fr": "Pouvoir Grandissant",
    "slug": "growing-power"
  },
  {
    "en": "Guardian",
    "fr": "Gardien",
    "slug": "guardian"
  },
  {
    "en": "Guardian Armor",
    "fr": "Armure Gardienne",
    "slug": "guardian-armor"
  },
  {
    "en": "Guardian Blast",
    "fr": "Guardian Blast",
    "slug": "guardian-blast"
  },
  {
    "en": "Guardian Break",
    "fr": "Guardian Break",
    "slug": "guardian-break"
  },
  {
    "en": "Guardian Derision",
    "fr": "Dérision du Gardien",
    "slug": "guardian-derision"
  },
  {
    "en": "Guardian Shell",
    "fr": "Guardian Shell",
    "slug": "guardian-shell"
  },
  {
    "en": "Guided Effigy",
    "fr": "Effigie Guidée",
    "slug": "guided-effigy"
  },
  {
    "en": "Guided Ordnance",
    "fr": "Ordonnance Guidée",
    "slug": "guided-ordnance"
  },
  {
    "en": "Gun Glide",
    "fr": "Tir Glissé",
    "slug": "gun-glide"
  },
  {
    "en": "Gunslinger",
    "fr": "Pistolero",
    "slug": "gunslinger"
  },
  {
    "en": "Hall Of Malevolence",
    "fr": "Galerie de la Malveillance",
    "slug": "hall-of-malevolence"
  },
  {
    "en": "Hallowed Eruption",
    "fr": "Éruption Terrestre",
    "slug": "hallowed-eruption"
  },
  {
    "en": "Hallowed Reckoning",
    "fr": "Jugement Béni",
    "slug": "hallowed-reckoning"
  },
  {
    "en": "Hammer Shot",
    "fr": "Marteau-Pilon",
    "slug": "hammer-shot"
  },
  {
    "en": "Handspring",
    "fr": "Mains sur Ressorts",
    "slug": "handspring"
  },
  {
    "en": "Hard Engage",
    "fr": "Combat Rapproché",
    "slug": "hard-engage"
  },
  {
    "en": "Hard Reset",
    "fr": "Réinitialisation Complète",
    "slug": "hard-reset"
  },
  {
    "en": "Hardened Wellspring",
    "fr": "Hardened Wellspring",
    "slug": "hardened-wellspring"
  },
  {
    "en": "Harkonar Scope",
    "fr": "Viseur Harkonar",
    "slug": "harkonar-scope"
  },
  {
    "en": "Harrowed Hook",
    "fr": "Crochet Scarificateur",
    "slug": "harrowed-hook"
  },
  {
    "en": "Hastened Deflection",
    "fr": "Déviation Précipitée",
    "slug": "hastened-deflection"
  },
  {
    "en": "Hastened Steps",
    "fr": "Démarche Pressée",
    "slug": "hastened-steps"
  },
  {
    "en": "Hata-Satya",
    "fr": "Hata-Satya",
    "slug": "hata-satya"
  },
  {
    "en": "Hawk Eye",
    "fr": "Œil de Faucon",
    "slug": "hawk-eye"
  },
  {
    "en": "Hawksetmod",
    "fr": "Hawksetmod",
    "slug": "hawksetmod"
  },
  {
    "en": "Healing Flame",
    "fr": "Flamme Guérisseuse",
    "slug": "healing-flame"
  },
  {
    "en": "Healing Return",
    "fr": "Renvoi Guérisseur",
    "slug": "healing-return"
  },
  {
    "en": "Health Conversion",
    "fr": "Conversion de Santé",
    "slug": "health-conversion"
  },
  {
    "en": "Heartseeker",
    "fr": "Droit au Cœur",
    "slug": "heartseeker"
  },
  {
    "en": "Hearty Nourishment",
    "fr": "Portion Copieuse",
    "slug": "hearty-nourishment"
  },
  {
    "en": "Heated Charge",
    "fr": "Charge de Chaleur",
    "slug": "heated-charge"
  },
  {
    "en": "Heavy Caliber",
    "fr": "Gros Calibre",
    "slug": "heavy-caliber"
  },
  {
    "en": "Heavy Impact",
    "fr": "Impact Lourd",
    "slug": "heavy-impact"
  },
  {
    "en": "Heavy Trauma",
    "fr": "Traumatisme Lourd",
    "slug": "heavy-trauma"
  },
  {
    "en": "Heavy Warhead",
    "fr": "Ogive Lourde",
    "slug": "heavy-warhead"
  },
  {
    "en": "Heightened Reflexes",
    "fr": "Réflexes Primaires",
    "slug": "heightened-reflexes"
  },
  {
    "en": "Hell's Chamber",
    "fr": "Antre de l'Enfer",
    "slug": "hell-s-chamber"
  },
  {
    "en": "Hellfire",
    "fr": "Feu des Enfers",
    "slug": "hellfire"
  },
  {
    "en": "Helminth Ferocity",
    "fr": "Férocité de Helminth",
    "slug": "helminth-ferocity"
  },
  {
    "en": "Hemorrhage",
    "fr": "Hémorragie",
    "slug": "hemorrhage"
  },
  {
    "en": "Higasa Serration",
    "fr": "Dentelure Higasa",
    "slug": "higasa-serration"
  },
  {
    "en": "High Noon",
    "fr": "Moment de Vérité",
    "slug": "high-noon"
  },
  {
    "en": "High Voltage",
    "fr": "Haute Tension",
    "slug": "high-voltage"
  },
  {
    "en": "Hit And Run",
    "fr": "Délit de fuite",
    "slug": "hit-and-run"
  },
  {
    "en": "Hollow Point",
    "fr": "Pointe Creuse",
    "slug": "hollow-point"
  },
  {
    "en": "Hollowed Bullets",
    "fr": "Balles Creuses",
    "slug": "hollowed-bullets"
  },
  {
    "en": "Holster Amp",
    "fr": "Amélioration d'Étui",
    "slug": "holster-amp"
  },
  {
    "en": "Homing Fang",
    "fr": "Crocs Autoguidés",
    "slug": "homing-fang"
  },
  {
    "en": "Hornet Strike",
    "fr": "Nuée de Dards",
    "slug": "hornet-strike"
  },
  {
    "en": "Howl",
    "fr": "Hurlement",
    "slug": "howl"
  },
  {
    "en": "Hunt",
    "fr": "Chasse",
    "slug": "hunt"
  },
  {
    "en": "Hunter Adrenaline",
    "fr": "Adrénaline du Chasseur",
    "slug": "hunter-adrenaline"
  },
  {
    "en": "Hunter Command",
    "fr": "Commande du Chasseur",
    "slug": "hunter-command"
  },
  {
    "en": "Hunter Munitions",
    "fr": "Munitions du Chasseur",
    "slug": "hunter-munitions"
  },
  {
    "en": "Hunter Recovery",
    "fr": "Récupération du Chasseur",
    "slug": "hunter-recovery"
  },
  {
    "en": "Hunter Synergy",
    "fr": "Synergie du Chasseur",
    "slug": "hunter-synergy"
  },
  {
    "en": "Hunter Track",
    "fr": "Pistage du Chasseur",
    "slug": "hunter-track"
  },
  {
    "en": "Hunter's Bonesaw",
    "fr": "Scie à Os",
    "slug": "hunter-s-bonesaw"
  },
  {
    "en": "Huntersetmod",
    "fr": "Huntersetmod",
    "slug": "huntersetmod"
  },
  {
    "en": "Hush",
    "fr": "Chut",
    "slug": "hush"
  },
  {
    "en": "Hushed Invisibility",
    "fr": "Invisibilité Feutrée",
    "slug": "hushed-invisibility"
  },
  {
    "en": "Hydraulic Barrel",
    "fr": "Canon Hydraulique",
    "slug": "hydraulic-barrel"
  },
  {
    "en": "Hydraulic Chamber",
    "fr": "Chambre Hydraulique",
    "slug": "hydraulic-chamber"
  },
  {
    "en": "Hydraulic Crosshairs",
    "fr": "Réticule Hydraulique",
    "slug": "hydraulic-crosshairs"
  },
  {
    "en": "Hydraulic Gauge",
    "fr": "Jauge Hydraulique",
    "slug": "hydraulic-gauge"
  },
  {
    "en": "Hyperion Thrusters",
    "fr": "Propulseurs Hyperion",
    "slug": "hyperion-thrusters"
  },
  {
    "en": "Hyperstrike",
    "fr": "Hyperstrike",
    "slug": "hyperstrike"
  },
  {
    "en": "Hypothermic Shell",
    "fr": "Cartouche Hypothermique",
    "slug": "hypothermic-shell"
  },
  {
    "en": "Hysterical Assault",
    "fr": "Assaut Hystérique",
    "slug": "hysterical-assault"
  },
  {
    "en": "Hysterical Fixation",
    "fr": "Fixation Hystérique",
    "slug": "hysterical-fixation"
  },
  {
    "en": "Iatric Mycelium",
    "fr": "Mycélium Iatrique",
    "slug": "iatric-mycelium"
  },
  {
    "en": "Ice Spring",
    "fr": "Ressort Gelé",
    "slug": "ice-spring"
  },
  {
    "en": "Ice Storm",
    "fr": "Tempête de Glace",
    "slug": "ice-storm"
  },
  {
    "en": "Ice Wave Impedance",
    "fr": "Vague de Glace Persistante",
    "slug": "ice-wave-impedance"
  },
  {
    "en": "Icy Avalanche",
    "fr": "Avalanche Gelée",
    "slug": "icy-avalanche"
  },
  {
    "en": "Immunity Resistance",
    "fr": "Résistance Immunitaire",
    "slug": "immunity-resistance"
  },
  {
    "en": "Immuno Shield",
    "fr": "Bouclier Immunitaire",
    "slug": "immuno-shield"
  },
  {
    "en": "Impaler Munitions",
    "fr": "Munitions Empalantes",
    "slug": "impaler-munitions"
  },
  {
    "en": "Impenetrable Offense",
    "fr": "Offensive Impénétrable",
    "slug": "impenetrable-offense"
  },
  {
    "en": "Incendiary Coat",
    "fr": "Balles Incendiaires",
    "slug": "incendiary-coat"
  },
  {
    "en": "Indomitable Matrix",
    "fr": "Matrice Indomptable",
    "slug": "indomitable-matrix"
  },
  {
    "en": "Inertia Dampeners",
    "fr": "Amortisseurs d'inertie",
    "slug": "inertia-dampeners"
  },
  {
    "en": "Infected Clip",
    "fr": "Chargeur Infecté",
    "slug": "infected-clip"
  },
  {
    "en": "Infectious Bite",
    "fr": "Morsure Infectieuse",
    "slug": "infectious-bite"
  },
  {
    "en": "Infectious Injection",
    "fr": "Injection Infectée",
    "slug": "infectious-injection"
  },
  {
    "en": "Infested Impedance",
    "fr": "Entrave Infestée",
    "slug": "infested-impedance"
  },
  {
    "en": "Infiltrate",
    "fr": "Infiltration",
    "slug": "infiltrate"
  },
  {
    "en": "Inner Gaze",
    "fr": "Inner Gaze",
    "slug": "inner-gaze"
  },
  {
    "en": "Inner Might",
    "fr": "Inner Might",
    "slug": "inner-might"
  },
  {
    "en": "Insatiable",
    "fr": "Insatiable",
    "slug": "insatiable"
  },
  {
    "en": "Instant Secure",
    "fr": "Sécurité Instantanée",
    "slug": "instant-secure"
  },
  {
    "en": "Insulation",
    "fr": "Isolation",
    "slug": "insulation"
  },
  {
    "en": "Intensify",
    "fr": "Intensité",
    "slug": "intensify"
  },
  {
    "en": "Internal Bleeding",
    "fr": "Hémorragie Interne",
    "slug": "internal-bleeding"
  },
  {
    "en": "Intrepid Stand",
    "fr": "Combat Intrépide",
    "slug": "intrepid-stand"
  },
  {
    "en": "Intruder",
    "fr": "Intrus",
    "slug": "intruder"
  },
  {
    "en": "Intruder Stasis",
    "fr": "Stase d'intrus",
    "slug": "intruder-stasis"
  },
  {
    "en": "Investigator",
    "fr": "Inspecteur",
    "slug": "investigator"
  },
  {
    "en": "Ion Burn",
    "fr": "Brûlure ionique",
    "slug": "ion-burn"
  },
  {
    "en": "Ion Infusion",
    "fr": "Infusion Ionique",
    "slug": "ion-infusion"
  },
  {
    "en": "Iron Phoenix",
    "fr": "Phénix de Fer",
    "slug": "iron-phoenix"
  },
  {
    "en": "Iron Shrapnel",
    "fr": "Shrapnel de fer",
    "slug": "iron-shrapnel"
  },
  {
    "en": "Ironclad Charge",
    "fr": "Charge Cuirassée",
    "slug": "ironclad-charge"
  },
  {
    "en": "Ironclad Flight",
    "fr": "Vol Blindé",
    "slug": "ironclad-flight"
  },
  {
    "en": "Ironclad Matrix",
    "fr": "Matrice cuirassée",
    "slug": "ironclad-matrix"
  },
  {
    "en": "Irradiating Disarm",
    "fr": "Désarmement Irradiant",
    "slug": "irradiating-disarm"
  },
  {
    "en": "Jagged Edge",
    "fr": "Bord Dentelé",
    "slug": "jagged-edge"
  },
  {
    "en": "Jahu",
    "fr": "Jahu",
    "slug": "jahu"
  },
  {
    "en": "Jahu Canticle",
    "fr": "Cantique de Jahu",
    "slug": "jahu-canticle"
  },
  {
    "en": "Jet Stream",
    "fr": "Courant-Jet",
    "slug": "jet-stream"
  },
  {
    "en": "Jolt",
    "fr": "Secousse",
    "slug": "jolt"
  },
  {
    "en": "Jugulus Barbs",
    "fr": "Barbillon Jugulus",
    "slug": "jugulus-barbs"
  },
  {
    "en": "Jugulus Carapace",
    "fr": "Carapace Jugulus",
    "slug": "jugulus-carapace"
  },
  {
    "en": "Jugulus Spines",
    "fr": "Pointes Jugulus",
    "slug": "jugulus-spines"
  },
  {
    "en": "Juice",
    "fr": "Pur Jus",
    "slug": "juice"
  },
  {
    "en": "Justice Blades",
    "fr": "Lames Justicières",
    "slug": "justice-blades"
  },
  {
    "en": "Kavat's Grace",
    "fr": "Grâce du Kavat",
    "slug": "kavat-s-grace"
  },
  {
    "en": "Keep-Clean",
    "fr": "C du Propre",
    "slug": "keep-clean"
  },
  {
    "en": "Khra",
    "fr": "Khra",
    "slug": "khra"
  },
  {
    "en": "Khra Canticle",
    "fr": "Cantique de Khra",
    "slug": "khra-canticle"
  },
  {
    "en": "Kill Switch",
    "fr": "Dispositif d'arrêt d'urgence",
    "slug": "kill-switch"
  },
  {
    "en": "Killer’S Rush",
    "fr": "Killer’s Rush",
    "slug": "killer-s-rush"
  },
  {
    "en": "Killing Blow",
    "fr": "Coup Mortel",
    "slug": "killing-blow"
  },
  {
    "en": "Kinetic Collision",
    "fr": "Collision Cinétique",
    "slug": "kinetic-collision"
  },
  {
    "en": "Kinetic Diversion",
    "fr": "Détournement Cinétique",
    "slug": "kinetic-diversion"
  },
  {
    "en": "Kinetic Friction",
    "fr": "Friction cinétique",
    "slug": "kinetic-friction"
  },
  {
    "en": "Kinetic Ricochet",
    "fr": "Ricochet Kinétique",
    "slug": "kinetic-ricochet"
  },
  {
    "en": "Kitgun Riven Mod",
    "fr": "Mod Riven de Kitgun",
    "slug": "kitgun-riven-mod"
  },
  {
    "en": "Larva Burst",
    "fr": "Éclatement de Larve",
    "slug": "larva-burst"
  },
  {
    "en": "Laser Sight",
    "fr": "Vision Laser",
    "slug": "laser-sight"
  },
  {
    "en": "Lashing Coil",
    "fr": "Volute Fustigeante",
    "slug": "lashing-coil"
  },
  {
    "en": "Last Gasp",
    "fr": "Last Gasp",
    "slug": "last-gasp"
  },
  {
    "en": "Last Herald",
    "fr": "Dernier Héraut",
    "slug": "last-herald"
  },
  {
    "en": "Lasting Covenant",
    "fr": "Pacte Interminable",
    "slug": "lasting-covenant"
  },
  {
    "en": "Lasting Purity",
    "fr": "Pureté Éternelle",
    "slug": "lasting-purity"
  },
  {
    "en": "Lasting Sting",
    "fr": "Piqûre Persistante",
    "slug": "lasting-sting"
  },
  {
    "en": "Leaded Gas",
    "fr": "Gaz au Plomb",
    "slug": "leaded-gas"
  },
  {
    "en": "Lethal Levitation",
    "fr": "Lethal Levitation",
    "slug": "lethal-levitation"
  },
  {
    "en": "Lethal Momentum",
    "fr": "Inertie Létale",
    "slug": "lethal-momentum"
  },
  {
    "en": "Lethal Torrent",
    "fr": "Déluge Mortel",
    "slug": "lethal-torrent"
  },
  {
    "en": "Lie In Wait",
    "fr": "Tireur Patient",
    "slug": "lie-in-wait"
  },
  {
    "en": "Life Strike",
    "fr": "Frappe Vitale",
    "slug": "life-strike"
  },
  {
    "en": "Lightning Dash",
    "fr": "Lightning Dash",
    "slug": "lightning-dash"
  },
  {
    "en": "Lightning Rod",
    "fr": "Paratonnerre",
    "slug": "lightning-rod"
  },
  {
    "en": "Lingering Torment",
    "fr": "Supplice Persistant",
    "slug": "lingering-torment"
  },
  {
    "en": "Link Fiber",
    "fr": "Lien-Fibre",
    "slug": "link-fiber"
  },
  {
    "en": "Link Redirection",
    "fr": "Lien-Redirection",
    "slug": "link-redirection"
  },
  {
    "en": "Link Vitality",
    "fr": "Lien-Vitalité",
    "slug": "link-vitality"
  },
  {
    "en": "Live Wire",
    "fr": "Connexion Électrique",
    "slug": "live-wire"
  },
  {
    "en": "Loaded Capacity",
    "fr": "Capacité Supérieure",
    "slug": "loaded-capacity"
  },
  {
    "en": "Lock And Load",
    "fr": "Cran de Sûreté",
    "slug": "lock-and-load"
  },
  {
    "en": "Lohk",
    "fr": "Lohk",
    "slug": "lohk"
  },
  {
    "en": "Lohk Canticle",
    "fr": "Cantique de Lohk",
    "slug": "lohk-canticle"
  },
  {
    "en": "Loose Chamber",
    "fr": "Chambre Bricolée",
    "slug": "loose-chamber"
  },
  {
    "en": "Loose Hatch",
    "fr": "Culasse Bricolée",
    "slug": "loose-hatch"
  },
  {
    "en": "Loose Magazine",
    "fr": "Chargeur Bricolé",
    "slug": "loose-magazine"
  },
  {
    "en": "Loot Detector",
    "fr": "Détecteur de Butin",
    "slug": "loot-detector"
  },
  {
    "en": "Looter",
    "fr": "Pilleur",
    "slug": "looter"
  },
  {
    "en": "Loyal Companion",
    "fr": "Compagnon Loyal",
    "slug": "loyal-companion"
  },
  {
    "en": "Loyal Merulina",
    "fr": "Méruline Fidèle",
    "slug": "loyal-merulina"
  },
  {
    "en": "Loyal Retriever",
    "fr": "Récupérateur Fidèle",
    "slug": "loyal-retriever"
  },
  {
    "en": "Lucky Shot",
    "fr": "Tir Chanceux",
    "slug": "lucky-shot"
  },
  {
    "en": "Mach Crash",
    "fr": "Superbang",
    "slug": "mach-crash"
  },
  {
    "en": "Mad Stack",
    "fr": "Stack de Malade",
    "slug": "mad-stack"
  },
  {
    "en": "Madurai Transmute Core",
    "fr": "Cœur de Transmutation Madurai",
    "slug": "madurai-transmute-core"
  },
  {
    "en": "Mafic Rain",
    "fr": "Pluie Mafique",
    "slug": "mafic-rain"
  },
  {
    "en": "Mag Locks",
    "fr": "Verrouillages Mag",
    "slug": "mag-locks"
  },
  {
    "en": "Magazine Extension",
    "fr": "Chargeur Profond",
    "slug": "magazine-extension"
  },
  {
    "en": "Magazine Warp",
    "fr": "Mutation de Chargeur",
    "slug": "magazine-warp"
  },
  {
    "en": "Maglev",
    "fr": "Maglev",
    "slug": "maglev"
  },
  {
    "en": "Magma Chamber",
    "fr": "Chambre Magmatique",
    "slug": "magma-chamber"
  },
  {
    "en": "Magnetic Blast",
    "fr": "Magnetic Blast",
    "slug": "magnetic-blast"
  },
  {
    "en": "Magnetic Boost",
    "fr": "Magnetic Boost",
    "slug": "magnetic-boost"
  },
  {
    "en": "Magnetic Capacity",
    "fr": "Capacité Magnétique",
    "slug": "magnetic-capacity"
  },
  {
    "en": "Magnetic Flare",
    "fr": "Magnetic Flare",
    "slug": "magnetic-flare"
  },
  {
    "en": "Magnetic Might",
    "fr": "Puissance Magnétique",
    "slug": "magnetic-might"
  },
  {
    "en": "Magnetic Strafe",
    "fr": "Mitraillage Magnétique",
    "slug": "magnetic-strafe"
  },
  {
    "en": "Magnetic Strike",
    "fr": "Frappe Magnétique",
    "slug": "magnetic-strike"
  },
  {
    "en": "Magnetic Welt",
    "fr": "Bordure Magnétique",
    "slug": "magnetic-welt"
  },
  {
    "en": "Magnetized Core",
    "fr": "Noyau Magnétisé",
    "slug": "magnetized-core"
  },
  {
    "en": "Magnetized Cycle",
    "fr": "Cycle Magnétisé",
    "slug": "magnetized-cycle"
  },
  {
    "en": "Magnetized Discharge",
    "fr": "Décharge Magnétisée",
    "slug": "magnetized-discharge"
  },
  {
    "en": "Magnum Force",
    "fr": "Force Magnum",
    "slug": "magnum-force"
  },
  {
    "en": "Maim",
    "fr": "Mutilation",
    "slug": "maim"
  },
  {
    "en": "Maiming Strike",
    "fr": "Coup Mutilant",
    "slug": "maiming-strike"
  },
  {
    "en": "Malicious Code",
    "fr": "Code Malicieux",
    "slug": "malicious-code"
  },
  {
    "en": "Malicious Raptor",
    "fr": "Rapace Malicieux",
    "slug": "malicious-raptor"
  },
  {
    "en": "Malignant Force",
    "fr": "Force Maligne",
    "slug": "malignant-force"
  },
  {
    "en": "Manifold Bond",
    "fr": "Lien Multiple",
    "slug": "manifold-bond"
  },
  {
    "en": "Mark Of The Beast",
    "fr": "Marque de la Bête",
    "slug": "mark-of-the-beast"
  },
  {
    "en": "Marked Target",
    "fr": "Cible Marquée",
    "slug": "marked-target"
  },
  {
    "en": "Martial Fury",
    "fr": "Fureur Martiale",
    "slug": "martial-fury"
  },
  {
    "en": "Martyr Symbiosis",
    "fr": "Symbiose Martyre",
    "slug": "martyr-symbiosis"
  },
  {
    "en": "Master Key",
    "fr": "Passe-partout",
    "slug": "master-key"
  },
  {
    "en": "Master Thief",
    "fr": "Maître Voleur",
    "slug": "master-thief"
  },
  {
    "en": "Master's Edge",
    "fr": "Lame de Maître",
    "slug": "master-s-edge"
  },
  {
    "en": "Maul",
    "fr": "Mise en Pièces",
    "slug": "maul"
  },
  {
    "en": "Maximum Capacity",
    "fr": "Capacité Maximale",
    "slug": "maximum-capacity"
  },
  {
    "en": "Measured Burst",
    "fr": "Rafale Contrôlée",
    "slug": "measured-burst"
  },
  {
    "en": "Mecha Empowered",
    "fr": "Surcharge Mecha",
    "slug": "mecha-empowered"
  },
  {
    "en": "Mecha Overdrive",
    "fr": "Décharge Mecha",
    "slug": "mecha-overdrive"
  },
  {
    "en": "Mecha Pulse",
    "fr": "Pilonnage Mecha",
    "slug": "mecha-pulse"
  },
  {
    "en": "Mecha Recharge",
    "fr": "Recharge Mecha",
    "slug": "mecha-recharge"
  },
  {
    "en": "Mechasetmod",
    "fr": "Mechasetmod",
    "slug": "mechasetmod"
  },
  {
    "en": "Medi-Pet Kit",
    "fr": "Kit Médi-Animal",
    "slug": "medi-pet-kit"
  },
  {
    "en": "Medi-Ray",
    "fr": "Rayon-Régen",
    "slug": "medi-ray"
  },
  {
    "en": "Melee Elementalist",
    "fr": "Élémentaliste Mêlée",
    "slug": "melee-elementalist"
  },
  {
    "en": "Melee Guidance",
    "fr": "Assistance en Mêlée",
    "slug": "melee-guidance"
  },
  {
    "en": "Melee Prowess",
    "fr": "Prouesse de Mêlée",
    "slug": "melee-prowess"
  },
  {
    "en": "Melee Riven Mod",
    "fr": "Mod Riven de Mêlée",
    "slug": "melee-riven-mod"
  },
  {
    "en": "Mending Shot",
    "fr": "Tir Réparateur",
    "slug": "mending-shot"
  },
  {
    "en": "Mending Soul",
    "fr": "Mending Soul",
    "slug": "mending-soul"
  },
  {
    "en": "Mending Splinters",
    "fr": "Éclats Guérisseurs",
    "slug": "mending-splinters"
  },
  {
    "en": "Mending Unity",
    "fr": "Mending Unity",
    "slug": "mending-unity"
  },
  {
    "en": "Mentor's Legacy",
    "fr": "Héritage du Mentor",
    "slug": "mentor-s-legacy"
  },
  {
    "en": "Merciless Gunfight",
    "fr": "Fusillade Impitoyable",
    "slug": "merciless-gunfight"
  },
  {
    "en": "Merulina Guardian",
    "fr": "Gardien de Méruline",
    "slug": "merulina-guardian"
  },
  {
    "en": "Mesa's Waltz",
    "fr": "Valse de Mesa",
    "slug": "mesa-s-waltz"
  },
  {
    "en": "Mesmer Shield",
    "fr": "Linceul protecteur",
    "slug": "mesmer-shield"
  },
  {
    "en": "Metal Auger",
    "fr": "Pointe Métallique",
    "slug": "metal-auger"
  },
  {
    "en": "Metal Fiber",
    "fr": "Fibre Métallique",
    "slug": "metal-fiber"
  },
  {
    "en": "Metamorphic Magazine",
    "fr": "Chargeur Métamorphique",
    "slug": "metamorphic-magazine"
  },
  {
    "en": "Meteor Crash",
    "fr": "Météore Fracassant",
    "slug": "meteor-crash"
  },
  {
    "en": "Meteor Munitions",
    "fr": "Munitions Météores",
    "slug": "meteor-munitions"
  },
  {
    "en": "Meteoric Dash",
    "fr": "Meteoric Dash",
    "slug": "meteoric-dash"
  },
  {
    "en": "Meticulous Aim",
    "fr": "Visée méticuleuse",
    "slug": "meticulous-aim"
  },
  {
    "en": "Mind Freak",
    "fr": "Caprice Mental",
    "slug": "mind-freak"
  },
  {
    "en": "Mind Sprint",
    "fr": "Mind Sprint",
    "slug": "mind-sprint"
  },
  {
    "en": "Mind Step",
    "fr": "Mind Step",
    "slug": "mind-step"
  },
  {
    "en": "Mischief",
    "fr": "Malice",
    "slug": "mischief"
  },
  {
    "en": "Mobilize",
    "fr": "Mobilisation",
    "slug": "mobilize"
  },
  {
    "en": "Modified Munitions",
    "fr": "Munitions Modifiées",
    "slug": "modified-munitions"
  },
  {
    "en": "Molecular Conversion",
    "fr": "Conversion Moléculaire",
    "slug": "molecular-conversion"
  },
  {
    "en": "Molecular Fission",
    "fr": "Fission Moléculaire",
    "slug": "molecular-fission"
  },
  {
    "en": "Molten Impact",
    "fr": "Impact Brûlant",
    "slug": "molten-impact"
  },
  {
    "en": "Momentary Pause",
    "fr": "Pause Momentanée",
    "slug": "momentary-pause"
  },
  {
    "en": "Momentous Bond",
    "fr": "Lien Capital",
    "slug": "momentous-bond"
  },
  {
    "en": "Morphic Transformer",
    "fr": "Transformateur de Morphic",
    "slug": "morphic-transformer"
  },
  {
    "en": "Mortal Conduct",
    "fr": "Conduit Mortel",
    "slug": "mortal-conduct"
  },
  {
    "en": "Motus Impact",
    "fr": "Impact Motus",
    "slug": "motus-impact"
  },
  {
    "en": "Motus Setup",
    "fr": "Configuration Motus",
    "slug": "motus-setup"
  },
  {
    "en": "Motus Signal",
    "fr": "Signal Motus",
    "slug": "motus-signal"
  },
  {
    "en": "Mountain's Edge",
    "fr": "Falaise rocheuse",
    "slug": "mountain-s-edge"
  },
  {
    "en": "Munitions Vortex",
    "fr": "Vortex de munitions",
    "slug": "munitions-vortex"
  },
  {
    "en": "Muzzle Flash",
    "fr": "Tir Flash",
    "slug": "muzzle-flash"
  },
  {
    "en": "Mystic Bond",
    "fr": "Lien Mystique",
    "slug": "mystic-bond"
  },
  {
    "en": "Nano-Applicator",
    "fr": "Nano-Applicateur",
    "slug": "nano-applicator"
  },
  {
    "en": "Napalm Grenades",
    "fr": "Grenades au Napalm",
    "slug": "napalm-grenades"
  },
  {
    "en": "Naramon Transmute Core",
    "fr": "Cœur de Transmutation Naramon",
    "slug": "naramon-transmute-core"
  },
  {
    "en": "Narrow Barrel",
    "fr": "Canon Étroit",
    "slug": "narrow-barrel"
  },
  {
    "en": "Narrow Minded",
    "fr": "Étroit d'Esprit",
    "slug": "narrow-minded"
  },
  {
    "en": "Natural Talent",
    "fr": "Talent Naturel",
    "slug": "natural-talent"
  },
  {
    "en": "Nebula Bore",
    "fr": "Nébuleuse Perçante",
    "slug": "nebula-bore"
  },
  {
    "en": "Necramech Augur",
    "fr": "Augure du Necramech",
    "slug": "necramech-augur"
  },
  {
    "en": "Necramech Aviator",
    "fr": "Aviateur du Necramech",
    "slug": "necramech-aviator"
  },
  {
    "en": "Necramech Blitz",
    "fr": "Assaut du Necramech",
    "slug": "necramech-blitz"
  },
  {
    "en": "Necramech Continuity",
    "fr": "Continuité du Necramech",
    "slug": "necramech-continuity"
  },
  {
    "en": "Necramech Deflection",
    "fr": "Déviation du Necramech",
    "slug": "necramech-deflection"
  },
  {
    "en": "Necramech Drift",
    "fr": "Force du Necramech",
    "slug": "necramech-drift"
  },
  {
    "en": "Necramech Efficiency",
    "fr": "Efficacité du Necramech",
    "slug": "necramech-efficiency"
  },
  {
    "en": "Necramech Enemy Sense",
    "fr": "Perception des Ennemis du Necramech",
    "slug": "necramech-enemy-sense"
  },
  {
    "en": "Necramech Flow",
    "fr": "Flux du Necramech",
    "slug": "necramech-flow"
  },
  {
    "en": "Necramech Friction",
    "fr": "Friction du Necramech",
    "slug": "necramech-friction"
  },
  {
    "en": "Necramech Fury",
    "fr": "Furie du Necramech",
    "slug": "necramech-fury"
  },
  {
    "en": "Necramech Hydraulics",
    "fr": "Hydrauliques du Necramech",
    "slug": "necramech-hydraulics"
  },
  {
    "en": "Necramech Intensify",
    "fr": "Intensité du Necramech",
    "slug": "necramech-intensify"
  },
  {
    "en": "Necramech Pressure Point",
    "fr": "Point de Pression du Necramech",
    "slug": "necramech-pressure-point"
  },
  {
    "en": "Necramech Rage",
    "fr": "Rage du Necramech",
    "slug": "necramech-rage"
  },
  {
    "en": "Necramech Reach",
    "fr": "Atteinte du Necramech",
    "slug": "necramech-reach"
  },
  {
    "en": "Necramech Rebuke",
    "fr": "Reproche du Necramech",
    "slug": "necramech-rebuke"
  },
  {
    "en": "Necramech Redirection",
    "fr": "Redirection du Necramech",
    "slug": "necramech-redirection"
  },
  {
    "en": "Necramech Refuel",
    "fr": "Ravitaillement du Necramech",
    "slug": "necramech-refuel"
  },
  {
    "en": "Necramech Repair",
    "fr": "Rafistolage du Necramech",
    "slug": "necramech-repair"
  },
  {
    "en": "Necramech Seismic Wave",
    "fr": "Onde Sismique du Necramech",
    "slug": "necramech-seismic-wave"
  },
  {
    "en": "Necramech Slipstream",
    "fr": "Sillage du Necramech",
    "slug": "necramech-slipstream"
  },
  {
    "en": "Necramech Stamina",
    "fr": "Endurance du Necramech",
    "slug": "necramech-stamina"
  },
  {
    "en": "Necramech Steel Fiber",
    "fr": "Fibre d'acier du Necramech",
    "slug": "necramech-steel-fiber"
  },
  {
    "en": "Necramech Streamline",
    "fr": "Rationalisation du Necramech",
    "slug": "necramech-streamline"
  },
  {
    "en": "Necramech Stretch",
    "fr": "Allonge du Necramech",
    "slug": "necramech-stretch"
  },
  {
    "en": "Necramech Thrusters",
    "fr": "Propulseurs du Necramech",
    "slug": "necramech-thrusters"
  },
  {
    "en": "Necramech Vitality",
    "fr": "Vitalité du Necramech",
    "slug": "necramech-vitality"
  },
  {
    "en": "Negate",
    "fr": "Négation",
    "slug": "negate"
  },
  {
    "en": "Negation Armor",
    "fr": "Armure Réfléchissante",
    "slug": "negation-armor"
  },
  {
    "en": "Netra",
    "fr": "Netra",
    "slug": "netra"
  },
  {
    "en": "Netra Invocation",
    "fr": "Invocation de Netra",
    "slug": "netra-invocation"
  },
  {
    "en": "Neutralize",
    "fr": "Neutralisation",
    "slug": "neutralize"
  },
  {
    "en": "Neutralizing Justice",
    "fr": "Justice Neutralisante",
    "slug": "neutralizing-justice"
  },
  {
    "en": "Neutron Star",
    "fr": "Étoile à Neutrons",
    "slug": "neutron-star"
  },
  {
    "en": "Night Stalker",
    "fr": "Stalker Nocturne",
    "slug": "night-stalker"
  },
  {
    "en": "Nightwatch Napalm",
    "fr": "Napalm du Nightwatch",
    "slug": "nightwatch-napalm"
  },
  {
    "en": "Nira's Anguish",
    "fr": "Angoisse de Nira",
    "slug": "nira-s-anguish"
  },
  {
    "en": "Nira's Contempt",
    "fr": "Mépris de Nira",
    "slug": "nira-s-contempt"
  },
  {
    "en": "Nira's Hatred",
    "fr": "Haine de Nira",
    "slug": "nira-s-hatred"
  },
  {
    "en": "Nirasetmod",
    "fr": "Nirasetmod",
    "slug": "nirasetmod"
  },
  {
    "en": "Nitro Boost",
    "fr": "Boost Nitro",
    "slug": "nitro-boost"
  },
  {
    "en": "No Current Leap",
    "fr": "Saut Disjoncté",
    "slug": "no-current-leap"
  },
  {
    "en": "No Quarter",
    "fr": "No Quarter",
    "slug": "no-quarter"
  },
  {
    "en": "No Return",
    "fr": "Sans Retour",
    "slug": "no-return"
  },
  {
    "en": "Noble Cadence",
    "fr": "Cadence Noble",
    "slug": "noble-cadence"
  },
  {
    "en": "North Wind",
    "fr": "Vent du Nord",
    "slug": "north-wind"
  },
  {
    "en": "Null Audit",
    "fr": "Audit Zéro",
    "slug": "null-audit"
  },
  {
    "en": "Odomedic",
    "fr": "Odomédic",
    "slug": "odomedic"
  },
  {
    "en": "Omikuji's Fortune",
    "fr": "Fortune d'Omikuji",
    "slug": "omikuji-s-fortune"
  },
  {
    "en": "Onslaught Matrix",
    "fr": "Matrice d'assaut",
    "slug": "onslaught-matrix"
  },
  {
    "en": "Opening Slam",
    "fr": "Opening Slam",
    "slug": "opening-slam"
  },
  {
    "en": "Opportunity's Reach",
    "fr": "Portée d'Opportunité",
    "slug": "opportunity-s-reach"
  },
  {
    "en": "Ordnance Cheap Shot",
    "fr": "Calamité Facile",
    "slug": "ordnance-cheap-shot"
  },
  {
    "en": "Ordnance Velocity",
    "fr": "Vitesse Calamité",
    "slug": "ordnance-velocity"
  },
  {
    "en": "Ore Gaze",
    "fr": "Regard Minéral",
    "slug": "ore-gaze"
  },
  {
    "en": "Organ Shatter",
    "fr": "Fracas d'Organes",
    "slug": "organ-shatter"
  },
  {
    "en": "Orgone Tuning Matrix",
    "fr": "Matrice d'amélioration Orgone",
    "slug": "orgone-tuning-matrix"
  },
  {
    "en": "Oull",
    "fr": "Oull",
    "slug": "oull"
  },
  {
    "en": "Out Of Sight",
    "fr": "Hors de Vue",
    "slug": "out-of-sight"
  },
  {
    "en": "Overcharge Detectors",
    "fr": "Détecteurs de Surcharge",
    "slug": "overcharge-detectors"
  },
  {
    "en": "Overcharged",
    "fr": "Surchargé",
    "slug": "overcharged"
  },
  {
    "en": "Overextended",
    "fr": "Super-Étendu",
    "slug": "overextended"
  },
  {
    "en": "Overloader",
    "fr": "Surchargeur",
    "slug": "overloader"
  },
  {
    "en": "Overview",
    "fr": "Vue d'Ensemble",
    "slug": "overview"
  },
  {
    "en": "Pacifying Bolts",
    "fr": "Carreaux Pacificateurs",
    "slug": "pacifying-bolts"
  },
  {
    "en": "Pack Leader",
    "fr": "Chef de Meute",
    "slug": "pack-leader"
  },
  {
    "en": "Pain Threshold",
    "fr": "Seuil de Douleur",
    "slug": "pain-threshold"
  },
  {
    "en": "Panzer Devolution",
    "fr": "Régression Panzer",
    "slug": "panzer-devolution"
  },
  {
    "en": "Parallax Scope",
    "fr": "Lunette Parallax",
    "slug": "parallax-scope"
  },
  {
    "en": "Paralytic Spores",
    "fr": "Spores Paralysantes",
    "slug": "paralytic-spores"
  },
  {
    "en": "Parasitic Vitality",
    "fr": "Vitalité Parasitaire",
    "slug": "parasitic-vitality"
  },
  {
    "en": "Parry",
    "fr": "Parade",
    "slug": "parry"
  },
  {
    "en": "Particle Ram",
    "fr": "Bélier à Particules",
    "slug": "particle-ram"
  },
  {
    "en": "Partitioned Mallet",
    "fr": "Maillet Partitionné",
    "slug": "partitioned-mallet"
  },
  {
    "en": "Patagium",
    "fr": "Patagium",
    "slug": "patagium"
  },
  {
    "en": "Path Of Statues",
    "fr": "Allée de Statues",
    "slug": "path-of-statues"
  },
  {
    "en": "Pathogen Rounds",
    "fr": "Balles Pathogènes",
    "slug": "pathogen-rounds"
  },
  {
    "en": "Peaceful Provocation",
    "fr": "Provocation Pacifique",
    "slug": "peaceful-provocation"
  },
  {
    "en": "Peculiar Audience",
    "fr": "Public Atypique",
    "slug": "peculiar-audience"
  },
  {
    "en": "Peculiar Bloom",
    "fr": "Floraison atypique",
    "slug": "peculiar-bloom"
  },
  {
    "en": "Peculiar Growth",
    "fr": "Boursouflure atypique",
    "slug": "peculiar-growth"
  },
  {
    "en": "Perfect Balance",
    "fr": "Équilibre Parfait",
    "slug": "perfect-balance"
  },
  {
    "en": "Perpetual Agony",
    "fr": "Agonie Perpétuelle",
    "slug": "perpetual-agony"
  },
  {
    "en": "Persistent Posture",
    "fr": "Posture Persistante",
    "slug": "persistent-posture"
  },
  {
    "en": "Phoenix Blaze",
    "fr": "Éclat du Phénix",
    "slug": "phoenix-blaze"
  },
  {
    "en": "Phoenix Renewal",
    "fr": "Renouveau du Phénix",
    "slug": "phoenix-renewal"
  },
  {
    "en": "Phoenix Spirit",
    "fr": "Phoenix Spirit",
    "slug": "phoenix-spirit"
  },
  {
    "en": "Phoenix Talons",
    "fr": "Phoenix Talons",
    "slug": "phoenix-talons"
  },
  {
    "en": "Photon Overcharge",
    "fr": "Surcharge de Photons",
    "slug": "photon-overcharge"
  },
  {
    "en": "Photon Repeater",
    "fr": "Répétition photonique",
    "slug": "photon-repeater"
  },
  {
    "en": "Physique",
    "fr": "Physique",
    "slug": "physique"
  },
  {
    "en": "Piercing Caliber",
    "fr": "Calibre Pénétrant",
    "slug": "piercing-caliber"
  },
  {
    "en": "Piercing Fury",
    "fr": "Furie Perforante",
    "slug": "piercing-fury"
  },
  {
    "en": "Piercing Hit",
    "fr": "Coup Perforant",
    "slug": "piercing-hit"
  },
  {
    "en": "Piercing Navigator",
    "fr": "Navigatrice Perçante",
    "slug": "piercing-navigator"
  },
  {
    "en": "Piercing Roar",
    "fr": "Rugissement Perçant",
    "slug": "piercing-roar"
  },
  {
    "en": "Piercing Step",
    "fr": "Pas Perçant",
    "slug": "piercing-step"
  },
  {
    "en": "Pilfering Strangledome",
    "fr": "Dôme Glouton",
    "slug": "pilfering-strangledome"
  },
  {
    "en": "Pilfering Swarm",
    "fr": "Déluge Chapardeur",
    "slug": "pilfering-swarm"
  },
  {
    "en": "Pistol Acuity",
    "fr": "Précision de Pistolet",
    "slug": "pistol-acuity"
  },
  {
    "en": "Pistol Ammo Mutation",
    "fr": "Mutation de Pistolet",
    "slug": "pistol-ammo-mutation"
  },
  {
    "en": "Pistol Amp",
    "fr": "Pistolet Amplifié",
    "slug": "pistol-amp"
  },
  {
    "en": "Pistol Elementalist",
    "fr": "Élémentaliste Pistolet",
    "slug": "pistol-elementalist"
  },
  {
    "en": "Pistol Gambit",
    "fr": "Manœuvre de Pistolet",
    "slug": "pistol-gambit"
  },
  {
    "en": "Pistol Pestilence",
    "fr": "Pistolet de Peste",
    "slug": "pistol-pestilence"
  },
  {
    "en": "Pistol Riven Mod",
    "fr": "Mod Riven de Pistolet",
    "slug": "pistol-riven-mod"
  },
  {
    "en": "Pistol Scavenger",
    "fr": "Récupérateur de Pistolet",
    "slug": "pistol-scavenger"
  },
  {
    "en": "Plan B",
    "fr": "Plan B",
    "slug": "plan-b"
  },
  {
    "en": "Point Blank",
    "fr": "À Bout Portant",
    "slug": "point-blank"
  },
  {
    "en": "Point Strike",
    "fr": "Frappe Tendue",
    "slug": "point-strike"
  },
  {
    "en": "Pointed Wind",
    "fr": "Vent Tranchant",
    "slug": "pointed-wind"
  },
  {
    "en": "Poise",
    "fr": "Poise",
    "slug": "poise"
  },
  {
    "en": "Poisonous Sting",
    "fr": "Piqûre Toxique",
    "slug": "poisonous-sting"
  },
  {
    "en": "Polar Magazine",
    "fr": "Chargeur Polaire",
    "slug": "polar-magazine"
  },
  {
    "en": "Pool Of Life",
    "fr": "Bassin de Vie",
    "slug": "pool-of-life"
  },
  {
    "en": "Pop Top",
    "fr": "Pop Top",
    "slug": "pop-top"
  },
  {
    "en": "Poppin' Vert",
    "fr": "Mont'en Flèche",
    "slug": "poppin-vert"
  },
  {
    "en": "Pounce",
    "fr": "Bond",
    "slug": "pounce"
  },
  {
    "en": "Power Donation",
    "fr": "Don de Puissance",
    "slug": "power-donation"
  },
  {
    "en": "Power Drain",
    "fr": "Drain de Puissance",
    "slug": "power-drain"
  },
  {
    "en": "Power Drift",
    "fr": "Art de la Puissance",
    "slug": "power-drift"
  },
  {
    "en": "Power Of Three",
    "fr": "Le Pouvoir des Trois",
    "slug": "power-of-three"
  },
  {
    "en": "Power Spike",
    "fr": "Power Spike",
    "slug": "power-spike"
  },
  {
    "en": "Power Throw",
    "fr": "Lancer Puissant",
    "slug": "power-throw"
  },
  {
    "en": "Power Transfer",
    "fr": "Power Transfer",
    "slug": "power-transfer"
  },
  {
    "en": "Precision Conditioning",
    "fr": "Conditionnement de Précision",
    "slug": "precision-conditioning"
  },
  {
    "en": "Precision Intensify",
    "fr": "Intensification de Précision",
    "slug": "precision-intensify"
  },
  {
    "en": "Precision Munition",
    "fr": "Munitions de Précision",
    "slug": "precision-munition"
  },
  {
    "en": "Precision Strike",
    "fr": "Frappe de précision",
    "slug": "precision-strike"
  },
  {
    "en": "Predator",
    "fr": "Prédateur",
    "slug": "predator"
  },
  {
    "en": "Preparation",
    "fr": "Préparation",
    "slug": "preparation"
  },
  {
    "en": "Pressure Point",
    "fr": "Point de Pression",
    "slug": "pressure-point"
  },
  {
    "en": "Pressurized Magazine",
    "fr": "Chargeur sous Pression",
    "slug": "pressurized-magazine"
  },
  {
    "en": "Prey Of Dynar",
    "fr": "Proie de Dynar",
    "slug": "prey-of-dynar"
  },
  {
    "en": "Primal Rage",
    "fr": "Rage Primale",
    "slug": "primal-rage"
  },
  {
    "en": "Primary Acuity",
    "fr": "Précision Primaire",
    "slug": "primary-acuity"
  },
  {
    "en": "Primed Ammo Stock",
    "fr": "Stock de Balles Accru",
    "slug": "primed-ammo-stock"
  },
  {
    "en": "Primed Animal Instinct",
    "fr": "Instinct Animal Accru",
    "slug": "primed-animal-instinct"
  },
  {
    "en": "Primed Bane Of Corpus",
    "fr": "Fléau des Corpus Accru",
    "slug": "primed-bane-of-corpus"
  },
  {
    "en": "Primed Bane Of Grineer",
    "fr": "Fléau des Grineers Accru",
    "slug": "primed-bane-of-grineer"
  },
  {
    "en": "Primed Bane Of Infested",
    "fr": "Fléau des Infestés Accru",
    "slug": "primed-bane-of-infested"
  },
  {
    "en": "Primed Bane Of Orokin",
    "fr": "Fléau des Orokins Accru",
    "slug": "primed-bane-of-orokin"
  },
  {
    "en": "Primed Blunderbuss",
    "fr": "Tromblon Accru",
    "slug": "primed-blunderbuss"
  },
  {
    "en": "Primed Chamber",
    "fr": "Chambre Accrue",
    "slug": "primed-chamber"
  },
  {
    "en": "Primed Charged Chamber",
    "fr": "Chambre Chargée Accrue",
    "slug": "primed-charged-chamber"
  },
  {
    "en": "Primed Charged Shell",
    "fr": "Cartouche Chargée Accrue",
    "slug": "primed-charged-shell"
  },
  {
    "en": "Primed Cleanse Corpus",
    "fr": "Purifie-Corpus Accru",
    "slug": "primed-cleanse-corpus"
  },
  {
    "en": "Primed Cleanse Grineer",
    "fr": "Purifie-Grineers Accru",
    "slug": "primed-cleanse-grineer"
  },
  {
    "en": "Primed Cleanse Infested",
    "fr": "Purifie-Infestés Accru",
    "slug": "primed-cleanse-infested"
  },
  {
    "en": "Primed Cleanse Orokin",
    "fr": "Purifie-Orokins Accru",
    "slug": "primed-cleanse-orokin"
  },
  {
    "en": "Primed Continuity",
    "fr": "Continuité Accrue",
    "slug": "primed-continuity"
  },
  {
    "en": "Primed Convulsion",
    "fr": "Convulsion Accrue",
    "slug": "primed-convulsion"
  },
  {
    "en": "Primed Counterbalance",
    "fr": "Contrepoids Accru",
    "slug": "primed-counterbalance"
  },
  {
    "en": "Primed Cryo Rounds",
    "fr": "Balles Cryogéniques Accrues",
    "slug": "primed-cryo-rounds"
  },
  {
    "en": "Primed Deadly Efficiency",
    "fr": "Efficacité Mortelle Accrue",
    "slug": "primed-deadly-efficiency"
  },
  {
    "en": "Primed Dual Rounds",
    "fr": "Coups Doubles Accrus",
    "slug": "primed-dual-rounds"
  },
  {
    "en": "Primed Expel Corpus",
    "fr": "Expulse-Corpus Accru",
    "slug": "primed-expel-corpus"
  },
  {
    "en": "Primed Expel Grineer",
    "fr": "Expulse-Grineers Accru",
    "slug": "primed-expel-grineer"
  },
  {
    "en": "Primed Expel Infested",
    "fr": "Expulse-Infestés Accru",
    "slug": "primed-expel-infested"
  },
  {
    "en": "Primed Expel Orokin",
    "fr": "Expulse-Orokins Accru",
    "slug": "primed-expel-orokin"
  },
  {
    "en": "Primed Fast Deflection",
    "fr": "Déviation Rapide Accrue",
    "slug": "primed-fast-deflection"
  },
  {
    "en": "Primed Fast Hands",
    "fr": "Mains Rapides Accrues",
    "slug": "primed-fast-hands"
  },
  {
    "en": "Primed Fever Strike",
    "fr": "Frappe de Fièvre Accrue",
    "slug": "primed-fever-strike"
  },
  {
    "en": "Primed Firestorm",
    "fr": "Tempête de Feu Accrue",
    "slug": "primed-firestorm"
  },
  {
    "en": "Primed Flow",
    "fr": "Flux Accru",
    "slug": "primed-flow"
  },
  {
    "en": "Primed Fulmination",
    "fr": "Fulmination Accrue",
    "slug": "primed-fulmination"
  },
  {
    "en": "Primed Fury",
    "fr": "Furie Accrue",
    "slug": "primed-fury"
  },
  {
    "en": "Primed Heated Charge",
    "fr": "Charge de Chaleur Accrue",
    "slug": "primed-heated-charge"
  },
  {
    "en": "Primed Heavy Trauma",
    "fr": "Traumatisme Lourd Accru",
    "slug": "primed-heavy-trauma"
  },
  {
    "en": "Primed Magazine Warp",
    "fr": "Mutation de Chargeur Accrue",
    "slug": "primed-magazine-warp"
  },
  {
    "en": "Primed Morphic Transformer",
    "fr": "Transformateur de Morphic Accru",
    "slug": "primed-morphic-transformer"
  },
  {
    "en": "Primed Pack Leader",
    "fr": "Chef de Meute Accru",
    "slug": "primed-pack-leader"
  },
  {
    "en": "Primed Pistol Ammo Mutation",
    "fr": "Mutation de Pistolet Accrue",
    "slug": "primed-pistol-ammo-mutation"
  },
  {
    "en": "Primed Pistol Gambit",
    "fr": "Manœuvre de Pistolet Accrue",
    "slug": "primed-pistol-gambit"
  },
  {
    "en": "Primed Point Blank",
    "fr": "À Bout Portant Accru",
    "slug": "primed-point-blank"
  },
  {
    "en": "Primed Pressure Point",
    "fr": "Point de Pression Accru",
    "slug": "primed-pressure-point"
  },
  {
    "en": "Primed Quickdraw",
    "fr": "Dégaine accrue",
    "slug": "primed-quickdraw"
  },
  {
    "en": "Primed Ravage",
    "fr": "Ravage Accru",
    "slug": "primed-ravage"
  },
  {
    "en": "Primed Reach",
    "fr": "Atteinte Accrue",
    "slug": "primed-reach"
  },
  {
    "en": "Primed Redirection",
    "fr": "Redirection Accrue",
    "slug": "primed-redirection"
  },
  {
    "en": "Primed Regen",
    "fr": "Régénération Accrue",
    "slug": "primed-regen"
  },
  {
    "en": "Primed Rifle Ammo Mutation",
    "fr": "Mutation de Fusil Accrue",
    "slug": "primed-rifle-ammo-mutation"
  },
  {
    "en": "Primed Rubedo-Lined Barrel",
    "fr": "Canon Plaqué Rubedo Accru",
    "slug": "primed-rubedo-lined-barrel"
  },
  {
    "en": "Primed Shotgun Ammo Mutation",
    "fr": "Mutation de Fusil à Pompe Accrue",
    "slug": "primed-shotgun-ammo-mutation"
  },
  {
    "en": "Primed Shred",
    "fr": "Charpie Accrue",
    "slug": "primed-shred"
  },
  {
    "en": "Primed Slip Magazine",
    "fr": "Chargeur Glissant Accru",
    "slug": "primed-slip-magazine"
  },
  {
    "en": "Primed Smite Corpus",
    "fr": "Châtie-Corpus Accru",
    "slug": "primed-smite-corpus"
  },
  {
    "en": "Primed Smite Grineer",
    "fr": "Châtie-Grineers Accru",
    "slug": "primed-smite-grineer"
  },
  {
    "en": "Primed Smite Infested",
    "fr": "Châtie-Infestés Accru",
    "slug": "primed-smite-infested"
  },
  {
    "en": "Primed Smite Orokin",
    "fr": "Châtie-Orokins Accru",
    "slug": "primed-smite-orokin"
  },
  {
    "en": "Primed Sniper Ammo Mutation",
    "fr": "Mutation de Fusil de Sniper Accrue",
    "slug": "primed-sniper-ammo-mutation"
  },
  {
    "en": "Primed Stabilizer",
    "fr": "Stabilisateur Accru",
    "slug": "primed-stabilizer"
  },
  {
    "en": "Primed Steady Hands",
    "fr": "Mains Stables Accrues",
    "slug": "primed-steady-hands"
  },
  {
    "en": "Primed Streamline",
    "fr": "Rationalisation Accrue",
    "slug": "primed-streamline"
  },
  {
    "en": "Primed Sure Footed",
    "fr": "Bien Chaussé Accru",
    "slug": "primed-sure-footed"
  },
  {
    "en": "Primed Tactical Pump",
    "fr": "Pompe Tactique Accrue",
    "slug": "primed-tactical-pump"
  },
  {
    "en": "Primed Target Cracker",
    "fr": "Craque-Cibles Accru",
    "slug": "primed-target-cracker"
  },
  {
    "en": "Primed Vigor",
    "fr": "Vigueur Accrue",
    "slug": "primed-vigor"
  },
  {
    "en": "Primo Flair",
    "fr": "Style Impec'",
    "slug": "primo-flair"
  },
  {
    "en": "Prism Guard",
    "fr": "Garde Prismatique",
    "slug": "prism-guard"
  },
  {
    "en": "Prize Kill",
    "fr": "Fierté Guerrière",
    "slug": "prize-kill"
  },
  {
    "en": "Proboscis",
    "fr": "Proboscis",
    "slug": "proboscis"
  },
  {
    "en": "Prolonged Paralysis",
    "fr": "Paralysie Prolongée",
    "slug": "prolonged-paralysis"
  },
  {
    "en": "Prosperous Retriever",
    "fr": "Récupérateur Prospère",
    "slug": "prosperous-retriever"
  },
  {
    "en": "Protect",
    "fr": "Protection",
    "slug": "protect"
  },
  {
    "en": "Protective Shots",
    "fr": "Tirs Protecteurs",
    "slug": "protective-shots"
  },
  {
    "en": "Protective Sling",
    "fr": "PROTECTIVE SLING",
    "slug": "protective-sling"
  },
  {
    "en": "Protector Posture",
    "fr": "Posture Protectrice",
    "slug": "protector-posture"
  },
  {
    "en": "Proton Jet",
    "fr": "Jet Proton",
    "slug": "proton-jet"
  },
  {
    "en": "Proton Pulse",
    "fr": "Impulsion Proton",
    "slug": "proton-pulse"
  },
  {
    "en": "Proton Snap",
    "fr": "Claquement Proton",
    "slug": "proton-snap"
  },
  {
    "en": "Provoked",
    "fr": "Provocation",
    "slug": "provoked"
  },
  {
    "en": "Pummel",
    "fr": "Martèlement",
    "slug": "pummel"
  },
  {
    "en": "Purging Slash",
    "fr": "Saignée d'Urgence",
    "slug": "purging-slash"
  },
  {
    "en": "Purifying Flames",
    "fr": "Flammes Purifiantes",
    "slug": "purifying-flames"
  },
  {
    "en": "Push & Pull",
    "fr": "Collision & Attraction",
    "slug": "push-pull"
  },
  {
    "en": "Pyroclastic Flow",
    "fr": "Flux Pyroclastique",
    "slug": "pyroclastic-flow"
  },
  {
    "en": "Quaking Hand",
    "fr": "Main Traumatique",
    "slug": "quaking-hand"
  },
  {
    "en": "Quasar Drill",
    "fr": "Foreuse Quasar",
    "slug": "quasar-drill"
  },
  {
    "en": "Quick Charge",
    "fr": "Charge Rapide",
    "slug": "quick-charge"
  },
  {
    "en": "Quick Correct",
    "fr": "Correction Rapide",
    "slug": "quick-correct"
  },
  {
    "en": "Quick Escape",
    "fr": "Échappée Belle",
    "slug": "quick-escape"
  },
  {
    "en": "Quick Reload",
    "fr": "Rechargement Rapide",
    "slug": "quick-reload"
  },
  {
    "en": "Quick Return",
    "fr": "Retour Rapide",
    "slug": "quick-return"
  },
  {
    "en": "Quick Thinking",
    "fr": "Pensée Rapide",
    "slug": "quick-thinking"
  },
  {
    "en": "Quickdraw",
    "fr": "Dégaine",
    "slug": "quickdraw"
  },
  {
    "en": "Quickening",
    "fr": "Accélération",
    "slug": "quickening"
  },
  {
    "en": "Quicklock",
    "fr": "Verrouillage rapide",
    "slug": "quicklock"
  },
  {
    "en": "Radiant Finish",
    "fr": "Bouquet Radial",
    "slug": "radiant-finish"
  },
  {
    "en": "Radiated Reload",
    "fr": "Rechargement Radioactif",
    "slug": "radiated-reload"
  },
  {
    "en": "Radon Claws",
    "fr": "Griffes Radon",
    "slug": "radon-claws"
  },
  {
    "en": "Rage",
    "fr": "Rage",
    "slug": "rage"
  },
  {
    "en": "Raider Matrix",
    "fr": "Matrice de Pillage",
    "slug": "raider-matrix"
  },
  {
    "en": "Rail Guards",
    "fr": "Protège Rampes",
    "slug": "rail-guards"
  },
  {
    "en": "Range Advantage",
    "fr": "Avantage de Portée",
    "slug": "range-advantage"
  },
  {
    "en": "Rapid Resilience",
    "fr": "Résilience Rapide",
    "slug": "rapid-resilience"
  },
  {
    "en": "Raptorsetmod",
    "fr": "Raptorsetmod",
    "slug": "raptorsetmod"
  },
  {
    "en": "Ravage",
    "fr": "Ravage",
    "slug": "ravage"
  },
  {
    "en": "Razor Munitions",
    "fr": "Munitions Rasoirs",
    "slug": "razor-munitions"
  },
  {
    "en": "Razor Shot",
    "fr": "Tir de Rasoir",
    "slug": "razor-shot"
  },
  {
    "en": "Razorwing Blitz",
    "fr": "Rasoirs Zélés",
    "slug": "razorwing-blitz"
  },
  {
    "en": "Reach",
    "fr": "Atteinte",
    "slug": "reach"
  },
  {
    "en": "Reactive Storm",
    "fr": "Tempête Réactive",
    "slug": "reactive-storm"
  },
  {
    "en": "Ready Steel",
    "fr": "Acier Préparé",
    "slug": "ready-steel"
  },
  {
    "en": "Reaping Chakram",
    "fr": "Chakram Faucheur",
    "slug": "reaping-chakram"
  },
  {
    "en": "Reaping Spiral",
    "fr": "Fauchage Tournoyant",
    "slug": "reaping-spiral"
  },
  {
    "en": "Reawaken",
    "fr": "Renaissance",
    "slug": "reawaken"
  },
  {
    "en": "Rebound",
    "fr": "Rebond",
    "slug": "rebound"
  },
  {
    "en": "Recharge Barrier",
    "fr": "Barrière de Recharge",
    "slug": "recharge-barrier"
  },
  {
    "en": "Recover",
    "fr": "Repos",
    "slug": "recover"
  },
  {
    "en": "Recrystalize",
    "fr": "Recristallisation",
    "slug": "recrystalize"
  },
  {
    "en": "Recuperate",
    "fr": "Rétablissement",
    "slug": "recuperate"
  },
  {
    "en": "Redirection",
    "fr": "Redirection",
    "slug": "redirection"
  },
  {
    "en": "Reflect",
    "fr": "Reflet",
    "slug": "reflect"
  },
  {
    "en": "Reflection",
    "fr": "Réflexion",
    "slug": "reflection"
  },
  {
    "en": "Reflex Coil",
    "fr": "Bobine Réflexe",
    "slug": "reflex-coil"
  },
  {
    "en": "Reflex Denial",
    "fr": "Déni Réflexe",
    "slug": "reflex-denial"
  },
  {
    "en": "Reflex Draw",
    "fr": "Geste Réflexe",
    "slug": "reflex-draw"
  },
  {
    "en": "Reflex Guard",
    "fr": "Réflexe de Défense",
    "slug": "reflex-guard"
  },
  {
    "en": "Regen",
    "fr": "Régénération",
    "slug": "regen"
  },
  {
    "en": "Regenerative Molt",
    "fr": "Mue Régénérante",
    "slug": "regenerative-molt"
  },
  {
    "en": "Reinforced Bond",
    "fr": "Lien Renforcé",
    "slug": "reinforced-bond"
  },
  {
    "en": "Reinforced Return",
    "fr": "Reinforced Return",
    "slug": "reinforced-return"
  },
  {
    "en": "Reinforcing Stomp",
    "fr": "Piétinement Renforçant",
    "slug": "reinforcing-stomp"
  },
  {
    "en": "Rejuvenating Tides",
    "fr": "Rejuvenating Tides",
    "slug": "rejuvenating-tides"
  },
  {
    "en": "Rejuvenation",
    "fr": "Rajeunissement",
    "slug": "rejuvenation"
  },
  {
    "en": "Relentless Assault",
    "fr": "Assaut Implacable",
    "slug": "relentless-assault"
  },
  {
    "en": "Relentless Combination",
    "fr": "Combinaison Incessante",
    "slug": "relentless-combination"
  },
  {
    "en": "Rending Crane",
    "fr": "Grue Déchirante",
    "slug": "rending-crane"
  },
  {
    "en": "Rending Strike",
    "fr": "Frappe Déchirante",
    "slug": "rending-strike"
  },
  {
    "en": "Rending Turn",
    "fr": "Tour Déchirant",
    "slug": "rending-turn"
  },
  {
    "en": "Rending Wind",
    "fr": "Vent Violent",
    "slug": "rending-wind"
  },
  {
    "en": "Repair Dispensary",
    "fr": "Dispensaire de Réparation",
    "slug": "repair-dispensary"
  },
  {
    "en": "Repair Kit",
    "fr": "Trousse de Réparation",
    "slug": "repair-kit"
  },
  {
    "en": "Repeater Clip",
    "fr": "Chargeur à Répétition",
    "slug": "repeater-clip"
  },
  {
    "en": "Repelling Bastille",
    "fr": "Bastille Repoussante",
    "slug": "repelling-bastille"
  },
  {
    "en": "Repo Audit",
    "fr": "Audit de Repo",
    "slug": "repo-audit"
  },
  {
    "en": "Resilient Focus",
    "fr": "Persistance",
    "slug": "resilient-focus"
  },
  {
    "en": "Resolute Focus",
    "fr": "Concentration Résolue",
    "slug": "resolute-focus"
  },
  {
    "en": "Resonance",
    "fr": "Résonance",
    "slug": "resonance"
  },
  {
    "en": "Resonating Quake",
    "fr": "Secousse Résonnante",
    "slug": "resonating-quake"
  },
  {
    "en": "Resourceful Retriever",
    "fr": "Récupérateur Débrouillard",
    "slug": "resourceful-retriever"
  },
  {
    "en": "Restorative Bond",
    "fr": "Lien Revigorant",
    "slug": "restorative-bond"
  },
  {
    "en": "Retribution",
    "fr": "Rétribution",
    "slug": "retribution"
  },
  {
    "en": "Retrieve",
    "fr": "Flair",
    "slug": "retrieve"
  },
  {
    "en": "Revealing Spores",
    "fr": "Spores Révélatrices",
    "slug": "revealing-spores"
  },
  {
    "en": "Revenge",
    "fr": "Vengeance",
    "slug": "revenge"
  },
  {
    "en": "Revo Reducer",
    "fr": "Éco Revo",
    "slug": "revo-reducer"
  },
  {
    "en": "Rifle Ammo Mutation",
    "fr": "Mutation de Fusil",
    "slug": "rifle-ammo-mutation"
  },
  {
    "en": "Rifle Amp",
    "fr": "Fusil Amplifié",
    "slug": "rifle-amp"
  },
  {
    "en": "Rifle Aptitude",
    "fr": "Aptitude au Fusil",
    "slug": "rifle-aptitude"
  },
  {
    "en": "Rifle Elementalist",
    "fr": "Élémentaliste Fusil",
    "slug": "rifle-elementalist"
  },
  {
    "en": "Rifle Riven Mod",
    "fr": "Mod Riven de Fusil",
    "slug": "rifle-riven-mod"
  },
  {
    "en": "Rifle Scavenger",
    "fr": "Récupérateur de Fusil",
    "slug": "rifle-scavenger"
  },
  {
    "en": "Rift Haven",
    "fr": "Havre de Faille",
    "slug": "rift-haven"
  },
  {
    "en": "Rift Strike",
    "fr": "Frappe Dimensionnelle",
    "slug": "rift-strike"
  },
  {
    "en": "Rift Torrent",
    "fr": "Torrent Dimensionnel",
    "slug": "rift-torrent"
  },
  {
    "en": "Rime Rounds",
    "fr": "Cartouches Givrées",
    "slug": "rime-rounds"
  },
  {
    "en": "Rime Vault",
    "fr": "Vrille Glaciale",
    "slug": "rime-vault"
  },
  {
    "en": "Ripload",
    "fr": "Amélioration bricolée",
    "slug": "ripload"
  },
  {
    "en": "Ripper Rounds",
    "fr": "Cartouches Déchirantes",
    "slug": "ripper-rounds"
  },
  {
    "en": "Ris",
    "fr": "Ris",
    "slug": "ris"
  },
  {
    "en": "Ris Invocation",
    "fr": "Invocation de Ris",
    "slug": "ris-invocation"
  },
  {
    "en": "Rising Blast",
    "fr": "Rising Blast",
    "slug": "rising-blast"
  },
  {
    "en": "Rising Skill",
    "fr": "Habileté Montante",
    "slug": "rising-skill"
  },
  {
    "en": "Rising Steel",
    "fr": "Acier Montant",
    "slug": "rising-steel"
  },
  {
    "en": "Rising Storm",
    "fr": "Longue Tempête",
    "slug": "rising-storm"
  },
  {
    "en": "Rolling Guard",
    "fr": "Roulade Parade",
    "slug": "rolling-guard"
  },
  {
    "en": "Rousing Plunder",
    "fr": "Flibuste Passionnée",
    "slug": "rousing-plunder"
  },
  {
    "en": "Rubble Heap",
    "fr": "Tas de Gravats",
    "slug": "rubble-heap"
  },
  {
    "en": "Rubedo-Lined Barrel",
    "fr": "Canon Plaqué Rubedo",
    "slug": "rubedo-lined-barrel"
  },
  {
    "en": "Ruinous Extension",
    "fr": "Prolongement Ruineux",
    "slug": "ruinous-extension"
  },
  {
    "en": "Rumbled",
    "fr": "Gargouille",
    "slug": "rumbled"
  },
  {
    "en": "Runtime",
    "fr": "Exécution Rapide",
    "slug": "runtime"
  },
  {
    "en": "Rupture",
    "fr": "Rupture",
    "slug": "rupture"
  },
  {
    "en": "Rush",
    "fr": "Course",
    "slug": "rush"
  },
  {
    "en": "Sabot Rounds",
    "fr": "Munitions Assommantes",
    "slug": "sabot-rounds"
  },
  {
    "en": "Sacrifice",
    "fr": "Sacrifice",
    "slug": "sacrifice"
  },
  {
    "en": "Sacrificesetmod",
    "fr": "Sacrificesetmod",
    "slug": "sacrificesetmod"
  },
  {
    "en": "Sacrificial Pressure",
    "fr": "Pression Sacrificielle",
    "slug": "sacrificial-pressure"
  },
  {
    "en": "Sacrificial Steel",
    "fr": "Acier Sacrificiel",
    "slug": "sacrificial-steel"
  },
  {
    "en": "Safeguard",
    "fr": "Sauvegarde",
    "slug": "safeguard"
  },
  {
    "en": "Safeguard Switch",
    "fr": "Transposition de Sauvegarde",
    "slug": "safeguard-switch"
  },
  {
    "en": "Sanctuary",
    "fr": "Sanctuaire",
    "slug": "sanctuary"
  },
  {
    "en": "Sapping Reach",
    "fr": "Atteinte Épuisante",
    "slug": "sapping-reach"
  },
  {
    "en": "Savage Silence",
    "fr": "Silence Sauvage",
    "slug": "savage-silence"
  },
  {
    "en": "Savagery",
    "fr": "Sauvagerie",
    "slug": "savagery"
  },
  {
    "en": "Savior Decoy",
    "fr": "Leurre Protecteur",
    "slug": "savior-decoy"
  },
  {
    "en": "Sawtooth Clip",
    "fr": "Chargeur en Dents de Scie",
    "slug": "sawtooth-clip"
  },
  {
    "en": "Saxum Carapace",
    "fr": "Carapace Saxum",
    "slug": "saxum-carapace"
  },
  {
    "en": "Saxum Spittle",
    "fr": "Synovie Saxum",
    "slug": "saxum-spittle"
  },
  {
    "en": "Saxum Thorax",
    "fr": "Thorax Saxum",
    "slug": "saxum-thorax"
  },
  {
    "en": "Scan Matter",
    "fr": "Détecteur de Matière",
    "slug": "scan-matter"
  },
  {
    "en": "Scarlet Hurricane",
    "fr": "Tornade Écarlate",
    "slug": "scarlet-hurricane"
  },
  {
    "en": "Scattered Justice",
    "fr": "Justice Dispersée",
    "slug": "scattered-justice"
  },
  {
    "en": "Scattering Inferno",
    "fr": "Brasier Dispersant",
    "slug": "scattering-inferno"
  },
  {
    "en": "Scavenge",
    "fr": "Recherche",
    "slug": "scavenge"
  },
  {
    "en": "Scorch",
    "fr": "Calcination",
    "slug": "scorch"
  },
  {
    "en": "Scourging Warheads",
    "fr": "Ogives Perfides",
    "slug": "scourging-warheads"
  },
  {
    "en": "Searing Leap",
    "fr": "Saut Brûlant",
    "slug": "searing-leap"
  },
  {
    "en": "Searing Steel",
    "fr": "Acier Brûlant",
    "slug": "searing-steel"
  },
  {
    "en": "Secondary Wind",
    "fr": "Seconde Chance",
    "slug": "secondary-wind"
  },
  {
    "en": "Section Density",
    "fr": "Densité de section",
    "slug": "section-density"
  },
  {
    "en": "Security Override",
    "fr": "Désactivation de Sécurité",
    "slug": "security-override"
  },
  {
    "en": "Seeker",
    "fr": "Chercheur",
    "slug": "seeker"
  },
  {
    "en": "Seeker Volley",
    "fr": "Salve de Missiles",
    "slug": "seeker-volley"
  },
  {
    "en": "Seeking Force",
    "fr": "Force de Pénétration",
    "slug": "seeking-force"
  },
  {
    "en": "Seeking Fury",
    "fr": "Furie Vengeresse",
    "slug": "seeking-fury"
  },
  {
    "en": "Seeking Shuriken",
    "fr": "Shuriken Chercheur",
    "slug": "seeking-shuriken"
  },
  {
    "en": "Seismic Bond",
    "fr": "Lien Sismique",
    "slug": "seismic-bond"
  },
  {
    "en": "Seismic Palm",
    "fr": "Paume Sismique",
    "slug": "seismic-palm"
  },
  {
    "en": "Seismic Wave",
    "fr": "Onde Sismique",
    "slug": "seismic-wave"
  },
  {
    "en": "Self Destruct",
    "fr": "Autodestruction",
    "slug": "self-destruct"
  },
  {
    "en": "Semi-Pistol Cannonade",
    "fr": "Canonnade Pistolet semi-auto",
    "slug": "semi-pistol-cannonade"
  },
  {
    "en": "Semi-Rifle Cannonade",
    "fr": "Canonnade Fusil semi-auto",
    "slug": "semi-rifle-cannonade"
  },
  {
    "en": "Semi-Shotgun Cannonade",
    "fr": "Canonnade Fusil à Pompe semi-auto",
    "slug": "semi-shotgun-cannonade"
  },
  {
    "en": "Sentient Barrage",
    "fr": "Barrage Sentient",
    "slug": "sentient-barrage"
  },
  {
    "en": "Sentient Scalpel",
    "fr": "Scalpel Sentient",
    "slug": "sentient-scalpel"
  },
  {
    "en": "Sentient Surge",
    "fr": "Surtension Sentient",
    "slug": "sentient-surge"
  },
  {
    "en": "Sepsis Claws",
    "fr": "Griffes Empoisonnées",
    "slug": "sepsis-claws"
  },
  {
    "en": "Sequence Burn",
    "fr": "Séquence Brûlante",
    "slug": "sequence-burn"
  },
  {
    "en": "Serrated Edges",
    "fr": "Bordures Dentelées",
    "slug": "serrated-edges"
  },
  {
    "en": "Serrated Rounds",
    "fr": "Cartouches Dentelées",
    "slug": "serrated-rounds"
  },
  {
    "en": "Serration",
    "fr": "Dentelure",
    "slug": "serration"
  },
  {
    "en": "Shadow Harvest",
    "fr": "Faucheuse d'Ombre",
    "slug": "shadow-harvest"
  },
  {
    "en": "Shadow Haze",
    "fr": "Ombre Fantôme",
    "slug": "shadow-haze"
  },
  {
    "en": "Sharpened Blade",
    "fr": "Lame Aiguisée",
    "slug": "sharpened-blade"
  },
  {
    "en": "Sharpened Bullets",
    "fr": "Munitions Aiguisées",
    "slug": "sharpened-bullets"
  },
  {
    "en": "Sharpened Claws",
    "fr": "Griffes Aiguisées",
    "slug": "sharpened-claws"
  },
  {
    "en": "Sharpshooter",
    "fr": "Tireur Qualifié",
    "slug": "sharpshooter"
  },
  {
    "en": "Shatter Burst",
    "fr": "Explosion éclatante",
    "slug": "shatter-burst"
  },
  {
    "en": "Shattered Storm",
    "fr": "Tempête Cassante",
    "slug": "shattered-storm"
  },
  {
    "en": "Shattering Impact",
    "fr": "Impact Accablant",
    "slug": "shattering-impact"
  },
  {
    "en": "Shattering Justice",
    "fr": "Justice Accablante",
    "slug": "shattering-justice"
  },
  {
    "en": "Shattering Storm",
    "fr": "Tempête Fracassante",
    "slug": "shattering-storm"
  },
  {
    "en": "Shell Compression",
    "fr": "Balles Comprimées",
    "slug": "shell-compression"
  },
  {
    "en": "Shell Rush",
    "fr": "Ruée d'Obus",
    "slug": "shell-rush"
  },
  {
    "en": "Shell Shock",
    "fr": "Commotion",
    "slug": "shell-shock"
  },
  {
    "en": "Shelter",
    "fr": "Abri",
    "slug": "shelter"
  },
  {
    "en": "Shepherd",
    "fr": "Dresseur",
    "slug": "shepherd"
  },
  {
    "en": "Shield Charger",
    "fr": "Chargeur de Bouclier",
    "slug": "shield-charger"
  },
  {
    "en": "Shield Disruption",
    "fr": "Perturbation du Bouclier",
    "slug": "shield-disruption"
  },
  {
    "en": "Shield Of Shadows",
    "fr": "Rempart d'Ombres",
    "slug": "shield-of-shadows"
  },
  {
    "en": "Shield Overload",
    "fr": "Surcharge de Boucliers",
    "slug": "shield-overload"
  },
  {
    "en": "Shimmering Blight",
    "fr": "Fléau Chatoyant",
    "slug": "shimmering-blight"
  },
  {
    "en": "Shivering Contagion",
    "fr": "Contagion Frissonnante",
    "slug": "shivering-contagion"
  },
  {
    "en": "Shock Absorbers",
    "fr": "Fibre Antichoc",
    "slug": "shock-absorbers"
  },
  {
    "en": "Shock Collar",
    "fr": "Collier Choc",
    "slug": "shock-collar"
  },
  {
    "en": "Shock Trooper",
    "fr": "Unité de Choc",
    "slug": "shock-trooper"
  },
  {
    "en": "Shocking Claws",
    "fr": "Griffes Électriques",
    "slug": "shocking-claws"
  },
  {
    "en": "Shocking Speed",
    "fr": "Vitesse Choquante",
    "slug": "shocking-speed"
  },
  {
    "en": "Shocking Touch",
    "fr": "Toucher Choquant",
    "slug": "shocking-touch"
  },
  {
    "en": "Shockwave Actuators",
    "fr": "Déclencheur Onde de choc",
    "slug": "shockwave-actuators"
  },
  {
    "en": "Shotgun Ammo Mutation",
    "fr": "Mutation de Fusil à Pompe",
    "slug": "shotgun-ammo-mutation"
  },
  {
    "en": "Shotgun Amp",
    "fr": "Fusil à Pompe Amplifié",
    "slug": "shotgun-amp"
  },
  {
    "en": "Shotgun Barrage",
    "fr": "Barrage au Fusil à Pompe",
    "slug": "shotgun-barrage"
  },
  {
    "en": "Shotgun Elementalist",
    "fr": "Élémentaliste Fusil à Pompe",
    "slug": "shotgun-elementalist"
  },
  {
    "en": "Shotgun Riven Mod",
    "fr": "Mod Riven de Fusil à Pompe",
    "slug": "shotgun-riven-mod"
  },
  {
    "en": "Shotgun Savvy",
    "fr": "Habile du Canon",
    "slug": "shotgun-savvy"
  },
  {
    "en": "Shotgun Scavenger",
    "fr": "Récupérateur de Fusil à Pompe",
    "slug": "shotgun-scavenger"
  },
  {
    "en": "Shrapnel Rounds",
    "fr": "Munitions à Éclats",
    "slug": "shrapnel-rounds"
  },
  {
    "en": "Shrapnel Shot",
    "fr": "Tir de Shrapnel",
    "slug": "shrapnel-shot"
  },
  {
    "en": "Shred",
    "fr": "Charpie",
    "slug": "shred"
  },
  {
    "en": "Shred Shot",
    "fr": "Tir Déchiquetant",
    "slug": "shred-shot"
  },
  {
    "en": "Shredder",
    "fr": "Déchiqueteur",
    "slug": "shredder"
  },
  {
    "en": "Signal Flare",
    "fr": "Fusée de Marquage",
    "slug": "signal-flare"
  },
  {
    "en": "Silent Battery",
    "fr": "Batterie Silencieuse",
    "slug": "silent-battery"
  },
  {
    "en": "Singularity",
    "fr": "Singularité",
    "slug": "singularity"
  },
  {
    "en": "Sinister Reach",
    "fr": "Portée Sinistre",
    "slug": "sinister-reach"
  },
  {
    "en": "Sinking Talon",
    "fr": "Serres Acérées",
    "slug": "sinking-talon"
  },
  {
    "en": "Skull Shots",
    "fr": "Tirs Crâniens",
    "slug": "skull-shots"
  },
  {
    "en": "Slay Board",
    "fr": "Planche Tueuse",
    "slug": "slay-board"
  },
  {
    "en": "Slicing Feathers",
    "fr": "Plumes Tranchantes",
    "slug": "slicing-feathers"
  },
  {
    "en": "Sling Strength",
    "fr": "Sling Strength",
    "slug": "sling-strength"
  },
  {
    "en": "Sling Stun",
    "fr": "Sling Stun",
    "slug": "sling-stun"
  },
  {
    "en": "Slip Magazine",
    "fr": "Chargeur Glissant",
    "slug": "slip-magazine"
  },
  {
    "en": "Sly Devolution",
    "fr": "Régression Sournoise",
    "slug": "sly-devolution"
  },
  {
    "en": "Smite Corpus",
    "fr": "Châtie-Corpus",
    "slug": "smite-corpus"
  },
  {
    "en": "Smite Grineer",
    "fr": "Châtie-Grineers",
    "slug": "smite-grineer"
  },
  {
    "en": "Smite Infested",
    "fr": "Châtie-Infestés",
    "slug": "smite-infested"
  },
  {
    "en": "Smite Infusion",
    "fr": "Infusion de Châtiment",
    "slug": "smite-infusion"
  },
  {
    "en": "Smite Orokin",
    "fr": "Châtie-Orokins",
    "slug": "smite-orokin"
  },
  {
    "en": "Smite The Murmur",
    "fr": "Châtie-Murmure",
    "slug": "smite-the-murmur"
  },
  {
    "en": "Smoke Shadow",
    "fr": "Ombre de Fumée",
    "slug": "smoke-shadow"
  },
  {
    "en": "Snap Shot",
    "fr": "Instantané",
    "slug": "snap-shot"
  },
  {
    "en": "Sniper Ammo Mutation",
    "fr": "Mutation de Fusil de Sniper",
    "slug": "sniper-ammo-mutation"
  },
  {
    "en": "Sniper Scavenger",
    "fr": "Récupérateur de Sniper",
    "slug": "sniper-scavenger"
  },
  {
    "en": "Soaring Strike",
    "fr": "Attaque Ascendante",
    "slug": "soaring-strike"
  },
  {
    "en": "Soaring Truth",
    "fr": "Élan Véridique",
    "slug": "soaring-truth"
  },
  {
    "en": "Soft Hands",
    "fr": "Mains Légères",
    "slug": "soft-hands"
  },
  {
    "en": "Soft Safe",
    "fr": "Sécurité Souple",
    "slug": "soft-safe"
  },
  {
    "en": "Sonic Boost",
    "fr": "Boost Sonique",
    "slug": "sonic-boost"
  },
  {
    "en": "Sonic Dash",
    "fr": "Sonic Dash",
    "slug": "sonic-dash"
  },
  {
    "en": "Sonic Fracture",
    "fr": "Fracture Sonique",
    "slug": "sonic-fracture"
  },
  {
    "en": "Soul Survivor",
    "fr": "Âme Survivante",
    "slug": "soul-survivor"
  },
  {
    "en": "Sovereign Outcast",
    "fr": "Souverain Proscrit",
    "slug": "sovereign-outcast"
  },
  {
    "en": "Spare Parts",
    "fr": "Pièces de Rechange",
    "slug": "spare-parts"
  },
  {
    "en": "Spectral Serration",
    "fr": "Dentelure Spectrale",
    "slug": "spectral-serration"
  },
  {
    "en": "Spectral Spirit",
    "fr": "Esprit Spectral",
    "slug": "spectral-spirit"
  },
  {
    "en": "Spectrosiphon",
    "fr": "Spectrosiphon",
    "slug": "spectrosiphon"
  },
  {
    "en": "Speed Drift",
    "fr": "Art de la Vitesse",
    "slug": "speed-drift"
  },
  {
    "en": "Speed Trigger",
    "fr": "Détente Rapide",
    "slug": "speed-trigger"
  },
  {
    "en": "Spellbound Harvest",
    "fr": "Moisson Enchanteresse",
    "slug": "spellbound-harvest"
  },
  {
    "en": "Spidersetmod",
    "fr": "Spidersetmod",
    "slug": "spidersetmod"
  },
  {
    "en": "Spinning Needle",
    "fr": "Aiguille Tourbillonnante",
    "slug": "spinning-needle"
  },
  {
    "en": "Split Chamber",
    "fr": "Chambre Divisée",
    "slug": "split-chamber"
  },
  {
    "en": "Split Flights",
    "fr": "Salves divisées",
    "slug": "split-flights"
  },
  {
    "en": "Spoiled Strike",
    "fr": "Frappe Corrompue",
    "slug": "spoiled-strike"
  },
  {
    "en": "Spring-Loaded Blade",
    "fr": "Lame à Ressorts",
    "slug": "spring-loaded-blade"
  },
  {
    "en": "Spring-Loaded Broadhead",
    "fr": "Pointe de Flèche à Ressort",
    "slug": "spring-loaded-broadhead"
  },
  {
    "en": "Spring-Loaded Chamber",
    "fr": "Chambre sur Ressorts",
    "slug": "spring-loaded-chamber"
  },
  {
    "en": "Sprint Boost",
    "fr": "Accélération Rapide",
    "slug": "sprint-boost"
  },
  {
    "en": "Spry Sights",
    "fr": "Regard Vif",
    "slug": "spry-sights"
  },
  {
    "en": "Squad Regen",
    "fr": "Squad Regen",
    "slug": "squad-regen"
  },
  {
    "en": "Squad Renew",
    "fr": "Renouvellement d'escouade",
    "slug": "squad-renew"
  },
  {
    "en": "Stabilizer",
    "fr": "Stabilisateur",
    "slug": "stabilizer"
  },
  {
    "en": "Staggering Shield",
    "fr": "Bouclier Déstabilisant",
    "slug": "staggering-shield"
  },
  {
    "en": "Stalk",
    "fr": "Traque",
    "slug": "stalk"
  },
  {
    "en": "Stalking Fan",
    "fr": "Éventail Harcelant",
    "slug": "stalking-fan"
  },
  {
    "en": "Stand Ground",
    "fr": "Prise de Terre",
    "slug": "stand-ground"
  },
  {
    "en": "Stand United",
    "fr": "Front Commun",
    "slug": "stand-united"
  },
  {
    "en": "Star Divide",
    "fr": "Dichotomie Stellaire",
    "slug": "star-divide"
  },
  {
    "en": "Stasis Field",
    "fr": "Champ de stase",
    "slug": "stasis-field"
  },
  {
    "en": "Static Alacrity",
    "fr": "Alacrité Statique",
    "slug": "static-alacrity"
  },
  {
    "en": "Static Discharge",
    "fr": "Décharge Statique",
    "slug": "static-discharge"
  },
  {
    "en": "Static Purge",
    "fr": "Static Purge",
    "slug": "static-purge"
  },
  {
    "en": "Steady Hands",
    "fr": "Mains Stables",
    "slug": "steady-hands"
  },
  {
    "en": "Stealth Drift",
    "fr": "Art de la Furtivité",
    "slug": "stealth-drift"
  },
  {
    "en": "Steel Charge",
    "fr": "Charge d'Acier",
    "slug": "steel-charge"
  },
  {
    "en": "Steel Fiber",
    "fr": "Fibre d'Acier",
    "slug": "steel-fiber"
  },
  {
    "en": "Stinging Thorn",
    "fr": "Épine Cinglante",
    "slug": "stinging-thorn"
  },
  {
    "en": "Stinging Truth",
    "fr": "Vérité Piquante",
    "slug": "stinging-truth"
  },
  {
    "en": "Stockpiled Blight",
    "fr": "Fléau Accumulé",
    "slug": "stockpiled-blight"
  },
  {
    "en": "Stone Skin",
    "fr": "Stone Skin",
    "slug": "stone-skin"
  },
  {
    "en": "Stormbringer",
    "fr": "Porte-Tempête",
    "slug": "stormbringer"
  },
  {
    "en": "Strafing Slide",
    "fr": "Mitraillage Glissé",
    "slug": "strafing-slide"
  },
  {
    "en": "Strain Consume",
    "fr": "Absorption de Souche",
    "slug": "strain-consume"
  },
  {
    "en": "Strain Eruption",
    "fr": "Éruption de Souche",
    "slug": "strain-eruption"
  },
  {
    "en": "Strain Fever",
    "fr": "Fièvre de Souche",
    "slug": "strain-fever"
  },
  {
    "en": "Strain Infection",
    "fr": "Infection de Souche",
    "slug": "strain-infection"
  },
  {
    "en": "Strainsetmod",
    "fr": "Strainsetmod",
    "slug": "strainsetmod"
  },
  {
    "en": "Streamline",
    "fr": "Rationalisation",
    "slug": "streamline"
  },
  {
    "en": "Streamlined Form",
    "fr": "Forme Profilée",
    "slug": "streamlined-form"
  },
  {
    "en": "Stretch",
    "fr": "Allonge",
    "slug": "stretch"
  },
  {
    "en": "Stunning Speed",
    "fr": "Vitesse Hallucinante",
    "slug": "stunning-speed"
  },
  {
    "en": "Sudden Impact",
    "fr": "Impact Soudain",
    "slug": "sudden-impact"
  },
  {
    "en": "Sudden Justice",
    "fr": "Justice Soudaine",
    "slug": "sudden-justice"
  },
  {
    "en": "Summoner’S Wrath",
    "fr": "Colère de l'Invocateur",
    "slug": "summoner-s-wrath"
  },
  {
    "en": "Sundering Dash",
    "fr": "Sundering Dash",
    "slug": "sundering-dash"
  },
  {
    "en": "Sundering Strike",
    "fr": "Frappe Fracassante",
    "slug": "sundering-strike"
  },
  {
    "en": "Sundering Weave",
    "fr": "Tresse Scindante",
    "slug": "sundering-weave"
  },
  {
    "en": "Superior Defenses",
    "fr": "Défenses Supérieures",
    "slug": "superior-defenses"
  },
  {
    "en": "Suppress",
    "fr": "Silencieux",
    "slug": "suppress"
  },
  {
    "en": "Sure Footed",
    "fr": "Bien Chaussé",
    "slug": "sure-footed"
  },
  {
    "en": "Sure Shot",
    "fr": "Tir Assuré",
    "slug": "sure-shot"
  },
  {
    "en": "Surging Blades",
    "fr": "Lames Déferlantes",
    "slug": "surging-blades"
  },
  {
    "en": "Surging Dash",
    "fr": "Élan Déferlant",
    "slug": "surging-dash"
  },
  {
    "en": "Surplus Diverters",
    "fr": "Partiteurs de Surplus",
    "slug": "surplus-diverters"
  },
  {
    "en": "Survival Instinct",
    "fr": "Instinct de Survie",
    "slug": "survival-instinct"
  },
  {
    "en": "Sweeping Serration",
    "fr": "Dentelure Balayante",
    "slug": "sweeping-serration"
  },
  {
    "en": "Swift Bite",
    "fr": "Morsure Rapide",
    "slug": "swift-bite"
  },
  {
    "en": "Swift Mercy",
    "fr": "Miséricorde Rapide",
    "slug": "swift-mercy"
  },
  {
    "en": "Swift Momentum",
    "fr": "Élan Rapide",
    "slug": "swift-momentum"
  },
  {
    "en": "Swing Line",
    "fr": "Ligne Pivotante",
    "slug": "swing-line"
  },
  {
    "en": "Swipe",
    "fr": "Balayage",
    "slug": "swipe"
  },
  {
    "en": "Swirling Tiger",
    "fr": "Tigre Tourbillonnant",
    "slug": "swirling-tiger"
  },
  {
    "en": "Swooping Falcon",
    "fr": "Attaque de faucon",
    "slug": "swooping-falcon"
  },
  {
    "en": "Sword Alone",
    "fr": "La Voie du Sabre",
    "slug": "sword-alone"
  },
  {
    "en": "Synergized Prospectus",
    "fr": "Programme Synergie",
    "slug": "synergized-prospectus"
  },
  {
    "en": "Synth Charge",
    "fr": "Charge Synth",
    "slug": "synth-charge"
  },
  {
    "en": "Synth Deconstruct",
    "fr": "Déconstruction Synth",
    "slug": "synth-deconstruct"
  },
  {
    "en": "Synth Fiber",
    "fr": "Fibre Synth",
    "slug": "synth-fiber"
  },
  {
    "en": "Synth Reflex",
    "fr": "Réflexe Synth",
    "slug": "synth-reflex"
  },
  {
    "en": "Synthsetmod",
    "fr": "Synthsetmod",
    "slug": "synthsetmod"
  },
  {
    "en": "System Reroute",
    "fr": "Redirection de Système",
    "slug": "system-reroute"
  },
  {
    "en": "Tactical Pump",
    "fr": "Pompe Tactique",
    "slug": "tactical-pump"
  },
  {
    "en": "Tactical Reload",
    "fr": "Recharge Tactique",
    "slug": "tactical-reload"
  },
  {
    "en": "Tactical Retreat",
    "fr": "Retraite Tactique",
    "slug": "tactical-retreat"
  },
  {
    "en": "Tainted Clip",
    "fr": "Chargeur Contaminé",
    "slug": "tainted-clip"
  },
  {
    "en": "Tainted Hydra",
    "fr": "Hydre Entachée",
    "slug": "tainted-hydra"
  },
  {
    "en": "Tainted Mag",
    "fr": "Magasin Contaminé",
    "slug": "tainted-mag"
  },
  {
    "en": "Tainted Shell",
    "fr": "Obus Corrompu",
    "slug": "tainted-shell"
  },
  {
    "en": "Tandem Bond",
    "fr": "Lien Tandem",
    "slug": "tandem-bond"
  },
  {
    "en": "Target Acquired",
    "fr": "Cible Acquise",
    "slug": "target-acquired"
  },
  {
    "en": "Target Cracker",
    "fr": "Craque-Cibles",
    "slug": "target-cracker"
  },
  {
    "en": "Target Fixation",
    "fr": "Fixation Ciblée",
    "slug": "target-fixation"
  },
  {
    "en": "Targeting Receptor",
    "fr": "Récepteur de Ciblage",
    "slug": "targeting-receptor"
  },
  {
    "en": "Targeting Subsystem",
    "fr": "Sous-Système de Ciblage",
    "slug": "targeting-subsystem"
  },
  {
    "en": "Tear Gas",
    "fr": "Gaz Lacrymogène",
    "slug": "tear-gas"
  },
  {
    "en": "Tectonic Fracture",
    "fr": "Fracture Tectonique",
    "slug": "tectonic-fracture"
  },
  {
    "en": "Teeming Virulence",
    "fr": "Virulence Grouillante",
    "slug": "teeming-virulence"
  },
  {
    "en": "Tek Assault",
    "fr": "Assaut Tek",
    "slug": "tek-assault"
  },
  {
    "en": "Tek Collateral",
    "fr": "Garantie Tek",
    "slug": "tek-collateral"
  },
  {
    "en": "Tek Enhance",
    "fr": "Amélioration Tek",
    "slug": "tek-enhance"
  },
  {
    "en": "Tek Gravity",
    "fr": "Gravité Tek",
    "slug": "tek-gravity"
  },
  {
    "en": "Teksetmod",
    "fr": "Teksetmod",
    "slug": "teksetmod"
  },
  {
    "en": "Teleport Rush",
    "fr": "Téléportation Rapide",
    "slug": "teleport-rush"
  },
  {
    "en": "Tempered Blade",
    "fr": "Lame Tempérée",
    "slug": "tempered-blade"
  },
  {
    "en": "Tempered Bound",
    "fr": "Saut Tempéré",
    "slug": "tempered-bound"
  },
  {
    "en": "Tempo Royale",
    "fr": "Tempo Royal",
    "slug": "tempo-royale"
  },
  {
    "en": "Temporal Artillery",
    "fr": "Artillerie Temporelle",
    "slug": "temporal-artillery"
  },
  {
    "en": "Temporal Drag",
    "fr": "Temporal Drag",
    "slug": "temporal-drag"
  },
  {
    "en": "Temporal Erosion",
    "fr": "Érosion Temporelle",
    "slug": "temporal-erosion"
  },
  {
    "en": "Temporal Shot",
    "fr": "Temporal Shot",
    "slug": "temporal-shot"
  },
  {
    "en": "Tenacious Bond",
    "fr": "Lien Tenace",
    "slug": "tenacious-bond"
  },
  {
    "en": "Terminal Velocity",
    "fr": "Vitesse Terminale",
    "slug": "terminal-velocity"
  },
  {
    "en": "Territorial Aggression",
    "fr": "Agression Territoriale",
    "slug": "territorial-aggression"
  },
  {
    "en": "Tesla Bank",
    "fr": "Banque Tesla",
    "slug": "tesla-bank"
  },
  {
    "en": "Tether",
    "fr": "Grelin",
    "slug": "tether"
  },
  {
    "en": "Tether Grenades",
    "fr": "Grenades Liantes",
    "slug": "tether-grenades"
  },
  {
    "en": "The Relentless Lost",
    "fr": "Les Égarées Implacables",
    "slug": "the-relentless-lost"
  },
  {
    "en": "Thermagnetic Shells",
    "fr": "Cartouches Thermagnétiques",
    "slug": "thermagnetic-shells"
  },
  {
    "en": "Thermal Transfer",
    "fr": "Transfert Thermique",
    "slug": "thermal-transfer"
  },
  {
    "en": "Thermite Rounds",
    "fr": "Balles de Thermite",
    "slug": "thermite-rounds"
  },
  {
    "en": "Thief's Wit",
    "fr": "Astuce du Voleur",
    "slug": "thief-s-wit"
  },
  {
    "en": "Thrall Pact",
    "fr": "Pacte des Serfs",
    "slug": "thrall-pact"
  },
  {
    "en": "Thrash Landing",
    "fr": "Atterrissage d'enfer",
    "slug": "thrash-landing"
  },
  {
    "en": "Threat Blocker",
    "fr": "Bloqueur de Menaces",
    "slug": "threat-blocker"
  },
  {
    "en": "Thumper",
    "fr": "Cogneur",
    "slug": "thumper"
  },
  {
    "en": "Thunderbolt",
    "fr": "Coup de Foudre",
    "slug": "thunderbolt"
  },
  {
    "en": "Thundermiter",
    "fr": "DynaMiter",
    "slug": "thundermiter"
  },
  {
    "en": "Tidal Impunity",
    "fr": "Marée Immunisante",
    "slug": "tidal-impunity"
  },
  {
    "en": "Titanic Rumbler",
    "fr": "Golem Titanesque",
    "slug": "titanic-rumbler"
  },
  {
    "en": "Total Eclipse",
    "fr": "Éclipse Totale",
    "slug": "total-eclipse"
  },
  {
    "en": "Toxic Barrage",
    "fr": "Barrage Toxique",
    "slug": "toxic-barrage"
  },
  {
    "en": "Toxic Blight",
    "fr": "Fléau Toxique",
    "slug": "toxic-blight"
  },
  {
    "en": "Toxic Flight",
    "fr": "Vol Toxique",
    "slug": "toxic-flight"
  },
  {
    "en": "Toxic Sequence",
    "fr": "Séquence Toxique",
    "slug": "toxic-sequence"
  },
  {
    "en": "Toxin Resistance",
    "fr": "Résistance aux Toxines",
    "slug": "toxin-resistance"
  },
  {
    "en": "Tractor Beam",
    "fr": "Rayon tracteur",
    "slug": "tractor-beam"
  },
  {
    "en": "Trail Blazer",
    "fr": "Traînée brûlante",
    "slug": "trail-blazer"
  },
  {
    "en": "Trample",
    "fr": "Piétinement",
    "slug": "trample"
  },
  {
    "en": "Tranquil Cleave",
    "fr": "Fente Tranquille",
    "slug": "tranquil-cleave"
  },
  {
    "en": "Transfusion",
    "fr": "Transfusion",
    "slug": "transfusion"
  },
  {
    "en": "Transient Fortitude",
    "fr": "Courage Passager",
    "slug": "transient-fortitude"
  },
  {
    "en": "Transistor Shield",
    "fr": "Bouclier Transistor",
    "slug": "transistor-shield"
  },
  {
    "en": "Transmute Core",
    "fr": "Cœur de Transmutation",
    "slug": "transmute-core"
  },
  {
    "en": "Tribunal",
    "fr": "Tribunal",
    "slug": "tribunal"
  },
  {
    "en": "Trick Mag",
    "fr": "Chargeur Trafiqué",
    "slug": "trick-mag"
  },
  {
    "en": "Triple Tap",
    "fr": "Triple Coup",
    "slug": "triple-tap"
  },
  {
    "en": "Trojan Tracker",
    "fr": "Trojan Tracker",
    "slug": "trojan-tracker"
  },
  {
    "en": "True Punishment",
    "fr": "Véritable Punition",
    "slug": "true-punishment"
  },
  {
    "en": "True Steel",
    "fr": "Acier Véritable",
    "slug": "true-steel"
  },
  {
    "en": "Turbo Protect",
    "fr": "Protection Turbo",
    "slug": "turbo-protect"
  },
  {
    "en": "Turret Velocity",
    "fr": "Vitesse des Tourelles",
    "slug": "turret-velocity"
  },
  {
    "en": "Twirling Spire",
    "fr": "Flèche virevoltante",
    "slug": "twirling-spire"
  },
  {
    "en": "Twitch",
    "fr": "À Cran",
    "slug": "twitch"
  },
  {
    "en": "Ulfrun's Endurance",
    "fr": "Endurance d'Ulfrun",
    "slug": "ulfrun-s-endurance"
  },
  {
    "en": "Umbral Fiber",
    "fr": "Fibre d'Umbra",
    "slug": "umbral-fiber"
  },
  {
    "en": "Umbral Intensify",
    "fr": "Intensité Umbra",
    "slug": "umbral-intensify"
  },
  {
    "en": "Umbral Vitality",
    "fr": "Vitalité Umbra",
    "slug": "umbral-vitality"
  },
  {
    "en": "Umbrasetmod",
    "fr": "Umbrasetmod",
    "slug": "umbrasetmod"
  },
  {
    "en": "Unairu Wisp",
    "fr": "Unairu Wisp",
    "slug": "unairu-wisp"
  },
  {
    "en": "Undying Will",
    "fr": "Volonté de Survie",
    "slug": "undying-will"
  },
  {
    "en": "Unfused Artifact",
    "fr": "Artefact Non-Fusionné",
    "slug": "unfused-artifact"
  },
  {
    "en": "Unleashed",
    "fr": "Déchaînement",
    "slug": "unleashed"
  },
  {
    "en": "Unseen Dread",
    "fr": "Terreur invisible",
    "slug": "unseen-dread"
  },
  {
    "en": "Untraceable",
    "fr": "Intraçable",
    "slug": "untraceable"
  },
  {
    "en": "Vacuum",
    "fr": "Aspirateur",
    "slug": "vacuum"
  },
  {
    "en": "Valence Formation",
    "fr": "Formation de Valence",
    "slug": "valence-formation"
  },
  {
    "en": "Vampire Leech",
    "fr": "Vampire Insatiable",
    "slug": "vampire-leech"
  },
  {
    "en": "Vampiric Grasp",
    "fr": "Étreinte Vampirique",
    "slug": "vampiric-grasp"
  },
  {
    "en": "Vanquished Prey",
    "fr": "Proie Abattue",
    "slug": "vanquished-prey"
  },
  {
    "en": "Vapor Trail",
    "fr": "Fumée dans les yeux",
    "slug": "vapor-trail"
  },
  {
    "en": "Vaporize",
    "fr": "Vaporisation",
    "slug": "vaporize"
  },
  {
    "en": "Vazarin Transmute Core",
    "fr": "Cœur de Transmutation Vazarin",
    "slug": "vazarin-transmute-core"
  },
  {
    "en": "Venari Bodyguard",
    "fr": "Garde du corps Venari",
    "slug": "venari-bodyguard"
  },
  {
    "en": "Venerdo Hoverdrive",
    "fr": "Hoverdrive Venerdo",
    "slug": "venerdo-hoverdrive"
  },
  {
    "en": "Vengeance",
    "fr": "Vengeance",
    "slug": "vengeance"
  },
  {
    "en": "Vengeful Revenant",
    "fr": "Esprit Vengeur",
    "slug": "vengeful-revenant"
  },
  {
    "en": "Venom Dose",
    "fr": "Dose de Venin",
    "slug": "venom-dose"
  },
  {
    "en": "Venom Teeth",
    "fr": "Dents Venimeuses",
    "slug": "venom-teeth"
  },
  {
    "en": "Venomous Clip",
    "fr": "Chargeur Venimeux",
    "slug": "venomous-clip"
  },
  {
    "en": "Venomous Rise",
    "fr": "Envolée Vénéneuse",
    "slug": "venomous-rise"
  },
  {
    "en": "Vermillion Storm",
    "fr": "Tempête Vermillon",
    "slug": "vermillion-storm"
  },
  {
    "en": "Vexing Retaliation",
    "fr": "Vengeance Épineuse",
    "slug": "vexing-retaliation"
  },
  {
    "en": "Vicious Approach",
    "fr": "Approche Vicieuse",
    "slug": "vicious-approach"
  },
  {
    "en": "Vicious Bond",
    "fr": "Lien Vicieux",
    "slug": "vicious-bond"
  },
  {
    "en": "Vicious Frost",
    "fr": "Gel Vicieux",
    "slug": "vicious-frost"
  },
  {
    "en": "Vicious Spread",
    "fr": "Dispersion Vicieuse",
    "slug": "vicious-spread"
  },
  {
    "en": "Vigilante Armaments",
    "fr": "Armement du Vigile",
    "slug": "vigilante-armaments"
  },
  {
    "en": "Vigilante Fervor",
    "fr": "Ferveur du Vigile",
    "slug": "vigilante-fervor"
  },
  {
    "en": "Vigilante Offense",
    "fr": "Offense du Vigile",
    "slug": "vigilante-offense"
  },
  {
    "en": "Vigilante Pursuit",
    "fr": "Poursuite du Vigile",
    "slug": "vigilante-pursuit"
  },
  {
    "en": "Vigilante Supplies",
    "fr": "Ressources du Vigile",
    "slug": "vigilante-supplies"
  },
  {
    "en": "Vigilante Vigor",
    "fr": "Vigueur du Vigile",
    "slug": "vigilante-vigor"
  },
  {
    "en": "Vigilantesetmod",
    "fr": "Vigilantesetmod",
    "slug": "vigilantesetmod"
  },
  {
    "en": "Vigor",
    "fr": "Vigueur",
    "slug": "vigor"
  },
  {
    "en": "Vigorous Swap",
    "fr": "Échange Vigoureux",
    "slug": "vigorous-swap"
  },
  {
    "en": "Vile Acceleration",
    "fr": "Infâme Accélération",
    "slug": "vile-acceleration"
  },
  {
    "en": "Vile Discharge",
    "fr": "Ignoble Décharge",
    "slug": "vile-discharge"
  },
  {
    "en": "Vile Precision",
    "fr": "Infâme Précision",
    "slug": "vile-precision"
  },
  {
    "en": "Viral Quills",
    "fr": "Piques Virales",
    "slug": "viral-quills"
  },
  {
    "en": "Viral Tempest",
    "fr": "Tempête Virale",
    "slug": "viral-tempest"
  },
  {
    "en": "Virulent Scourge",
    "fr": "Fléau Virulent",
    "slug": "virulent-scourge"
  },
  {
    "en": "Vital Sense",
    "fr": "Perception Vitale",
    "slug": "vital-sense"
  },
  {
    "en": "Vital Systems Bypass",
    "fr": "Détournement des Systèmes de Survie",
    "slug": "vital-systems-bypass"
  },
  {
    "en": "Vitality",
    "fr": "Vitalité",
    "slug": "vitality"
  },
  {
    "en": "Void Aegis",
    "fr": "Void Aegis",
    "slug": "void-aegis"
  },
  {
    "en": "Void Chrysalis",
    "fr": "Void Chrysalis",
    "slug": "void-chrysalis"
  },
  {
    "en": "Void Cloak",
    "fr": "Voile du Néant",
    "slug": "void-cloak"
  },
  {
    "en": "Void Flow",
    "fr": "Void Flow",
    "slug": "void-flow"
  },
  {
    "en": "Void Fuel",
    "fr": "Void Fuel",
    "slug": "void-fuel"
  },
  {
    "en": "Void Hole",
    "fr": "Trou du Néant",
    "slug": "void-hole"
  },
  {
    "en": "Void Hunter",
    "fr": "Void Hunter",
    "slug": "void-hunter"
  },
  {
    "en": "Void Levitation",
    "fr": "Void Levitation",
    "slug": "void-levitation"
  },
  {
    "en": "Void Radiance",
    "fr": "Void Radiance",
    "slug": "void-radiance"
  },
  {
    "en": "Void Regen",
    "fr": "Void Regen",
    "slug": "void-regen"
  },
  {
    "en": "Void Shadow",
    "fr": "Void Shadow",
    "slug": "void-shadow"
  },
  {
    "en": "Void Singularity",
    "fr": "Void Singularity",
    "slug": "void-singularity"
  },
  {
    "en": "Void Siphon",
    "fr": "Void Siphon",
    "slug": "void-siphon"
  },
  {
    "en": "Void Snare",
    "fr": "Void Snare",
    "slug": "void-snare"
  },
  {
    "en": "Void Spines",
    "fr": "Void Spines",
    "slug": "void-spines"
  },
  {
    "en": "Void Stalker",
    "fr": "Void Stalker",
    "slug": "void-stalker"
  },
  {
    "en": "Void Static",
    "fr": "Void Static",
    "slug": "void-static"
  },
  {
    "en": "Void Strike",
    "fr": "Void Strike",
    "slug": "void-strike"
  },
  {
    "en": "Volatile Parasite",
    "fr": "Parasite Volatil",
    "slug": "volatile-parasite"
  },
  {
    "en": "Volatile Quick Return",
    "fr": "Retour rapide volatil",
    "slug": "volatile-quick-return"
  },
  {
    "en": "Volatile Rebound",
    "fr": "Rebond volatil",
    "slug": "volatile-rebound"
  },
  {
    "en": "Volatile Variant",
    "fr": "Variante Volatile",
    "slug": "volatile-variant"
  },
  {
    "en": "Volcanic Edge",
    "fr": "Fil Volcanique",
    "slug": "volcanic-edge"
  },
  {
    "en": "Voltage Sequence",
    "fr": "Séquence Électrifiée",
    "slug": "voltage-sequence"
  },
  {
    "en": "Voltaic Blast",
    "fr": "Voltaic Blast",
    "slug": "voltaic-blast"
  },
  {
    "en": "Voltaic Lance",
    "fr": "Lance Voltaïque",
    "slug": "voltaic-lance"
  },
  {
    "en": "Voltaic Strike",
    "fr": "Coup Voltaïque",
    "slug": "voltaic-strike"
  },
  {
    "en": "Vome",
    "fr": "Vome",
    "slug": "vome"
  },
  {
    "en": "Vome Invocation",
    "fr": "Invocation de Vome",
    "slug": "vome-invocation"
  },
  {
    "en": "Votive Onslaught",
    "fr": "Massacre Votif",
    "slug": "votive-onslaught"
  },
  {
    "en": "Vulcan Blitz",
    "fr": "Blitz Vulcain",
    "slug": "vulcan-blitz"
  },
  {
    "en": "Vulpine Mask",
    "fr": "Masque Vulpin",
    "slug": "vulpine-mask"
  },
  {
    "en": "Ward Recovery",
    "fr": "Récupération de Protection",
    "slug": "ward-recovery"
  },
  {
    "en": "Warding Thurible",
    "fr": "Encensoir Protecteur",
    "slug": "warding-thurible"
  },
  {
    "en": "Warhead",
    "fr": "Ogive",
    "slug": "warhead"
  },
  {
    "en": "Warm Coat",
    "fr": "Manteau Chaud",
    "slug": "warm-coat"
  },
  {
    "en": "Warrior's Rest",
    "fr": "Repos du Guerrier",
    "slug": "warrior-s-rest"
  },
  {
    "en": "Waveband Disruptor",
    "fr": "Perturbateur d'ondes",
    "slug": "waveband-disruptor"
  },
  {
    "en": "Weeping Wounds",
    "fr": "Blessures Suintantes",
    "slug": "weeping-wounds"
  },
  {
    "en": "Wellspring",
    "fr": "Wellspring",
    "slug": "wellspring"
  },
  {
    "en": "Whiplash Mine",
    "fr": "Mine choc",
    "slug": "whiplash-mine"
  },
  {
    "en": "Whirlwind",
    "fr": "Tourbillon",
    "slug": "whirlwind"
  },
  {
    "en": "Wild Frenzy",
    "fr": "Frénésie sauvage",
    "slug": "wild-frenzy"
  },
  {
    "en": "Wildfire",
    "fr": "Traînée de Poudre",
    "slug": "wildfire"
  },
  {
    "en": "Winds Of Purity",
    "fr": "Vents Purs",
    "slug": "winds-of-purity"
  },
  {
    "en": "Wise Razor",
    "fr": "Rasoir Lucide",
    "slug": "wise-razor"
  },
  {
    "en": "Worm Away",
    "fr": "Vermifuge",
    "slug": "worm-away"
  },
  {
    "en": "Worm's Torment",
    "fr": "Tourment de Worm",
    "slug": "worm-s-torment"
  },
  {
    "en": "Worthy Comradery",
    "fr": "Camaraderie Digne",
    "slug": "worthy-comradery"
  },
  {
    "en": "Wrath Of Ukko",
    "fr": "Colère d'Ukko",
    "slug": "wrath-of-ukko"
  },
  {
    "en": "Wrecking Wall",
    "fr": "Mur Démolisseur",
    "slug": "wrecking-wall"
  },
  {
    "en": "Xata",
    "fr": "Xata",
    "slug": "xata"
  },
  {
    "en": "Xata Invocation",
    "fr": "Invocation de Xata",
    "slug": "xata-invocation"
  },
  {
    "en": "Zaw Riven Mod",
    "fr": "Mod Riven de Zaw",
    "slug": "zaw-riven-mod"
  },
  {
    "en": "Zazvat-Kar",
    "fr": "Zazvat-Kar",
    "slug": "zazvat-kar"
  },
  {
    "en": "Zodiac Shred",
    "fr": "Zodiaque Déchirant",
    "slug": "zodiac-shred"
  }
];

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
      .replace(/[\u0300-\u036f]/g, "")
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
      .filter((title) => /\.(png|jpe?g|webp)$/i.test(title))
      .filter((title) => !/(credits|ducats|reputation|r[ée]putation|mod tt|pol|glace)/i.test(title));
    let cardTitle = candidates.find((title) => {
      const fileName = normalize(title.replace(/^Fichier:/, "").replace(/\.[^.]+$/, ""));
      return fileName === target;
    });
    if (!cardTitle) cardTitle = candidates.find((title) => {
      const fileName = normalize(title.replace(/^Fichier:/, "").replace(/\.[^.]+$/, ""));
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

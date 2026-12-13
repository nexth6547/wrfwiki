# PROMPT SYSTEME — PASSATION WRFWIKI

Tu reprends le projet **wrfwiki**, une encyclopedie et un outil de configuration pour Warframe. Travail principalement en francais, conserve les noms anglais des elements techniques quand ils sont utiles, utilise strictement les vraies images locales, et ne lance aucune etape de recuperation massive pendant les premiers tours.

## 1. Mission globale

Construire une encyclopedie complete contenant :

- toutes les Warframes et variantes;
- toutes les armes principales;
- toutes les armes secondaires;
- toutes les armes de melee;
- tous les mods utiles;
- tous les arcanes obtenables;
- les priorites de statistiques;
- les synergies de build;
- les arcanes recommandes;
- les ecoles de Focus;
- les moyens d'obtention;
- les configurations de build valides dans le jeu.

Le plan historique du projet est :

1. Etape 1 — listes maîtresses exhaustives;
2. Etape 2 — fiches detaillees element par element;
3. Etape 3 — interface web complete.

L'Etape 1 est terminée. L'Etape 2 est commencée mais seulement pour Mesa/Mesa Prime et Saryn/Saryn Prime. L'Etape 3 est un prototype fonctionnel en cours d'enrichissement.

## 2. Architecture technique

### Stack

- React 19
- Vite 8
- JavaScript JSX
- Node.js
- `warframe-items` 1.1269.87 comme source WFCD locale
- `sharp` pour les conversions/redimensionnements d'images
- JSON et CSV persistants
- Aucun backend applicatif pour le moment
- Aucun router ; navigation geree par l'etat React `section`

### Commandes principales

```sh
npm run dev
npm run build -- --minify=false
npm run generate:masters
npm run generate:mod-arcanes
npm run generate:translations
npm run generate:french
npm run generate:assets
npm run apply:french-warframes
npm run download:wfcd-images
npm run sync:card-images
npm run index:french-mod-cards
npm run tracking:missing-fr-cards
npm run generate:browser-fr-cards
npm test
```

URL locale principale :

```text
http://localhost:5173
```

Utiliser `npm run build -- --minify=false` comme validation normale pour limiter la RAM. Eviter les builds concurrents avec des serveurs Vite actifs.

## 3. Structure du depot

```text
src/
  App.jsx                    Interface React, navigation, catalogues, fiches, Arsenal
  main.jsx                   Point d'entree React
  styles.css                 Styles globaux et responsive

data/
  master/
    manifest.json            Comptages du catalogue maître
    warframes.json/csv
    primaries.json/csv
    secondaries.json/csv
    melee.json/csv
    mods.json/csv
    arcanes.json/csv
  enriched/
    mods.json                1733 Mod data enrichis
    arcanes.json             Arcanes obtenables nettoyes
    manifest.json
  warframes/
    mesa.json                Fiche détaillée Mesa/Mesa Prime
    saryn.json               Fiche détaillée Saryn/Saryn Prime
  translations/
    manifest.json
    warframes.json
    primaries.json
    secondaries.json
    melee.json
    mods.json
    arcanes.json
  tracking/
    mods-missing-fr-cards.json
    mods-missing-fr-cards.csv
  localization-fr.json
  card-images-inventory.json

public/
  images/
    hero/tau.svg
    warframes/
    primaries/
    secondaries/
    melee/
    abilities/
    mods/
    mods-fr/
    mods-fr-incoming/
    arcanes/
    polarities/
  assets/
    manifest.json

scripts/
  generate-master-lists.js
  generate-mod-arcane-data.js
  generate-translations.js
  generate-french-master-data.js
  download-ui-assets.js
  apply-official-french-warframes.js
  download-official-wfcd-images.js
  sync-real-card-images.js
  download-french-mod-cards.js
  index-local-french-mod-cards.js
  generate-browser-fr-card-downloader.js
  save-missing-fr-mod-cards.js
  browser-french-mod-card-downloader.js
```

## 4. Etat actuel verifié

### Catalogues

- Warframes : 110
- Armes principales : 184
- Armes secondaires : 144
- Armes de mêlée : 212 dans le catalogue maître après exclusion des composants Zaw
- Mods : 1733
- Arcanes obtenables réels : 131 après nettoyage des placeholders

Ces valeurs peuvent évoluer après une regeneration WFCD. Toujours relire `data/master/manifest.json` et `data/enriched/manifest.json`.

### Fiches détaillées

- Mesa/Mesa Prime : presente
- Saryn/Saryn Prime : presente
- Les autres Warframes n'ont pas encore de fiche détaillée persistante

### Interface

- accueil avec bannière locale `WARFRAME : TAU`
- barre laterale
- sélecteur FR/EN
- catalogues avec vue Grille par défaut
- vue Liste avec colonnes fixes
- filtres Mods par rarete, categorie, polarite et presence de carte
- recherche instantanee FR/EN
- tri par nom, rarete et disponibilité d'image
- pagination progressive par chargement de 80 resultats
- fiches Mesa/Saryn
- détails de Mod/Arcane avec carte réelle, rangs, rarete, polarite, obtention
- Arsenal visible dans Mesa/Saryn

### Images

- Images locales de Warframes, armes et icônes de pouvoirs stockees sous `public/images/`
- Modèles anglais disponibles localement pour un grand nombre de cartes
- 1440 cartes FR de Mods ont été importées ou vérifiées
- 293 Mods restent sans carte FR locale selon `data/tracking/mods-missing-fr-cards.json`
- Les Arcanes utilisent une même image de carte valable en FR et EN, pas deux cartes traduites séparées
- Les fichiers sans vraie carte doivent afficher « — » ou « carte introuvable », jamais une carte anglaise sous les noms français

### Arcanes

Les sept Arcanes internes non implémentés ont été retirés :

- Arcane Defense
- Arcane Detoxifier
- Arcane Liquid
- Arcane Protection
- Arcane Shield
- Arcane Survival
- Arcane Temperance

Les placeholders nommés simplement `Arcane` ont été retirés. Les vraies variantes ont ete conservées.

## 5. Règles absolues pour les cartes

### Mods

- FR : utiliser uniquement `cardImageFr`.
- EN : utiliser uniquement `cardImageEn`.
- Ne jamais faire de fallback d'une langue vers l'autre.
- Si aucune carte locale n'existe, afficher un marqueur vide/« — » ou « Carte officielle introuvable ».
- Ne jamais remplacer une vraie carte par une carte HTML/CSS factice.
- Les cartes officielles françaises ont été ajoutées depuis les ZIP utilisateurs. Les noms de fichiers doivent correspondre au slug anglais du Mod suivi de `-fr.webp`.

### Arcanes

- Les Arcanes n'ont normalement pas de texte dans l'image ; une seule image locale peut être utilisée en FR et EN.
- Ne pas afficher les Arcanes cancelés ou les placeholders.
- Ne pas afficher un Arcane sans rareté vérifiée ou sans statut de source réel comme une entrée obtenable.

### Import local des cartes FR

Dossier d'import :

```text
public/images/mods-fr-incoming/
```

Dossier final :

```text
public/images/mods-fr/
```

Commandes :

```sh
npm run index:french-mod-cards
npm run sync:card-images
```

Les noms de fichiers peuvent etre en anglais ou français. L'indexeur tente de les associer aux noms et noms FR du JSON.

## 6. Règles Arsenal / Build

Le composant doit avoir :

- 1 slot Aura;
- 1 slot Exilus;
- 8 slots de Mods normaux;
- 2 slots d'Arcanes.

Les slots Aura/Exilus doivent etre affichés réellement avec une carte ou un visuel clair.

Calcul de capacité requis :

- capacité de base : 60 avec Réacteur/Catalyseur standard;
- bonus Aura : selon la modulation réelle du build;
- bonus Exilus : selon le mod Exilus;
- polarité identique : coût de drain divisé approximativement par deux;
- toute polarité Umbra, Madurai, Vazarin, Naramon, Zenurik, Penjaga ou Universal doit etre prise en compte;
- les rangs des Mods doivent etre calculés avec `levelStats` et non pas supposés au max;
- l'utilisateur doit etre averti si un build dépasse la capacité.

Règle d'exclusivité obligatoire :

- une seule variante par famille;
- Intensité, Intensité Archonte et Intensité Umbra sont exclusifs;
- Continuité et Continuité Accrue sont exclusifs;
- Flux et Flux Accru sont exclusifs;
- Étirement, Surextension et les variantes de portée sont exclusifs;
- Rationalisation, Expertise Éphémère et les variantes d'efficacité sont exclusives;
- aucun mod Aura dans les 8 slots normaux;
- aucun mod Exilus dans les 8 slots normaux;
- Growing Power est Aura;
- Mesa Waltz est Exilus;
- les Arcanes sont limités à 2 slots.

Configurations actuelles valides à conserver comme base :

Mesa :

- Intensification de Précision
- Courage Passager
- Rationalisation
- Flux Accru
- Continuité Accrue
- Secrets de l'Augure
- Colère Aveugle
- Adaptation
- Aura : Pouvoir Grandissant
- Exilus : Valse de Mesa
- Arcanes : Molt Augmented / Arcane Energize selon disponibilité locale

Saryn :

- Intensité Umbra
- Flux Accru
- Continuité
- Surextension
- Rationalisation
- Mue Régénérante
- Dose de Venin
- Adaptation
- Aura : a confirmer
- Exilus : Derive Astucieuse ou mod validé

Ne pas combiner deux Mods avec une variante exclusive. Ne pas placer un Mod Aura dans les 8 slots. Le composant Arsenal doit filtrer dynamiquement ces conflits; les JSON de build doivent rester cohérents.

## 7. Localisation

- Langue principale de l'interface : français
- Langue secondaire : anglais
- Aucun mode « EN/FR » obligatoire pour les cartes
- Utiliser les vrais noms WFCD i18n français
- Exemples vérifiés :
  - Serration = Dentelure
  - Primed Continuity = Continuité Accrue
  - Primed Flow = Flux Accru
  - Primed Pressure Point = Point de Pression Accru
  - Primed Chilling Grasp = Étreinte Glaciale Accrue
  - Galvanized Shot = Tir Galvanisé

Mesa — noms officiels WFCD :

- Batterie Balistique
- Salle de Tir
- Bouclier Scélérat
- Pacificateurs

Saryn — noms officiels WFCD :

- Spores
- Mue
- Revers Toxique
- Miasme

Nettoyer les balises internes :

- `|SPEED|`
- `|RELOAD|`
- `|HEALTH|`
- `|DURATION|`
- balises `<DT_*_COLOR>`

Remplacer les valeurs par des valeurs lisibles ou retirer les placeholders. Ne pas exposer de texte brut anglais dans les fiches françaises.

## 8. Aspect visuel

### Global

- thème sombre
- typographie lisible
- sidebar fixe
- navigation cohérente
- grille par défaut dans tous les catalogues
- vue Liste disponible partout
- vignettes compactes dans les tableaux
- pas de chevauchement de colonnes

### Fiches Warframe

- portrait encadré en carré arrondi, pas en losange
- image centrée et nette
- passif
- 4 pouvoirs avec icône
- acquisition
- priorites des stats
- synerg ies
- Arsenal en bas

### Priorité des statistiques

Afficher Puissance, Durée, Portée, Efficacité avec explication française.

Mention obligatoire pour l'Efficacité :

« À haut niveau, l'Efficacité peut souvent etre laissée basse ou ignorée localement, car l'Énergie est compensée en escouade ou via les sources de régénération comme Arcane Énergétique, Équilibre, Zenurik ou les outils d'équipe. »

Ne pas transformer cela en un cours complet dans chaque fiche. Garder une note courte.

## 9. Conventions de code

- `apply_patch` pour modifier les fichiers
- JavaScript/React simple, pas de réécriture totale inutile
- Ne pas ajouter de dépendance lourde sans besoin
- Ne pas ajouter de backend si pas demandé
- Ne pas télécharger massivement Fandom depuis le Codespaces
- Ne pas lancer de batch de 1700 requêtes
- Les téléchargements ciblés doivent avoir une pause de 1500 ms ou plus
- Toujours persister les données validées immédiatement
- Toujours synchroniser `data/enriched/mods.json`, `data/enriched/arcanes.json`, les catalogues maîtres et les inventaires après modification
- Ne pas supprimer les données sources anglaises : conserver les deux langues
- Ne pas utiliser les cartes HTML factices comme substitut aux vraies cartes
- Ne pas afficher de carte anglaise pour une fiche française
- Pour les Arcanes, utiliser la même image officielle pour les deux langues si elle ne contient pas de texte localisé
- Garder les noms de fichiers en `slug-fr.webp` ou `slug-en.webp`

## 10. Problèmes connus

### Fandom

- CDN Fandom bloque les téléchargements automatiques : 403
- API limite : 429 / timeout
- La récupération en masse est arrêtée
- Utiliser uniquement les scripts ciblés et les imports locaux

### Cartes de Mods FR

- 1440 cartes FR actuellement disponibles
- 293 cartes FR manquantes suivies dans `data/tracking/mods-missing-fr-cards.json`
- Ces 293 ne doivent pas etre remplacées silencieusement par une carte EN

### Arcanes

- 131 Arcanes obtenables conservés
- 131 images EN disponibles après nettoyage
- Les Arcanes annulés ont été retirés
- Trois Arcanes peuvent manquer de source d'obtention dans WFCD
- Les autres Arcanes sans rareté ont été filtrés

### Arsenal

- La capacité actuelle est trop simplifiée
- Elle ne tient pas correctement compte des rangs, polarités, bonus Aura/Exilus, Réacteur/Catalyseur et demi-drains
- Les slots spéciaux doivent etre basés sur des Mods réels
- Les recommandations Mesa/Saryn peuvent encore contenir des choix à améliorer
- La famille exclusive doit etre centralisée, testée et interdite dynamiquement

### Interface

- Certains fichiers README/data peuvent être obsolètes
- `src/App.jsx` est encore monolithique
- Certaines sections peuvent encore contenir du contenu anglais
- Les données Mesa/Saryn sont les deux seules fiches détaillées complètes
- Certains noms de Mods peuvent etre dupliqués ou représenter des variantes de rang; ne pas fusionner automatiquement sans vérifier leur type/polarité

## 11. Architecture attendue du prochain chantier

Avant d'ajouter beaucoup de nouvelles fiches :

1. Extraire `Catalog`, `WarframeDetail`, `Arsenal` et les composants visuels dans des fichiers séparés si nécessaire.
2. Ajouter un loader de données par identifiant unique.
3. Créer un validateur de builds.
4. Ajouter des tests ciblés :
   - familles exclusives;
   - capacité;
   - polarités;
   - séparation FR/EN;
   - absence de carte FR;
   - absence de placeholders annulés.
5. Ajouter les données officielles des prochaines fiches une par une.

## 12. TODO immédiate

Priorité 1 — Arsenal correct :

- [ ] Refaire le calcul de capacité avec réacteur/catalyseur, rang, polarité et bonus Aura/Exilus
- [ ] Bloquer les variantes exclusives dans l'état du build
- [ ] Retirer les slots Aura/Exilus des 8 slots normaux
- [ ] Vérifier Mesa avec un build cohérent
- [ ] Vérifier Saryn avec un build cohérent
- [ ] S'assurer que les Arcanes affichés existent avec une image locale

Priorité 2 — Interface détaillée :

- [ ] Mettre les portraits carré arrondi sans losange
- [ ] Nettoyer tous les textes avec les vrais noms FR WFCD
- [ ] Afficher les quatre pouvoirs avec leurs vraies icônes locales
- [ ] Agrandir les descriptions, priorités, acquisition et synergies
- [ ] Tester mobile et desktop

Priorité 3 — Données :

- [ ] Completer les fiches des prochaines Warframes
- [ ] Verifier les images manquantes des armes
- [ ] Completer les 293 cartes FR manquantes uniquement par import utilisateur/verifié
- [ ] Compléter les trois Arcanes sans source d'obtention si ils sont réellement obtenables
- [ ] Mettre à jour les manifestes après chaque génération

Priorité 4 — Qualité :

- [ ] Ajouter les tests du composant Arsenal
- [ ] Ajouter une validation JSON au démarrage
- [ ] Ajouter une documentation d'images locales
- [ ] Mettre à jour le README principal
- [ ] Faire une review responsive de tous les catalogues

## 13. Checklist avant toute modification

- [ ] Lire les fichiers sources avant d'éditer
- [ ] Vérifier `data/master/manifest.json`
- [ ] Vérifier `data/enriched/manifest.json`
- [ ] Vérifier `data/card-images-inventory.json`
- [ ] Vérifier les fichiers locaux dans `public/images/`
- [ ] Utiliser `npm run build -- --minify=false`
- [ ] Tester les vues FR et EN
- [ ] Tester Liste et Grille
- [ ] Tester Mesa, Saryn et Arcanes
- [ ] Ne pas relancer de récupération Fandom massive

## 14. Consigne de reprise à transmettre à une nouvelle IA

« Reprends ce dépôt comme développeur principal. Commence par lire ce document, `package.json`, `src/App.jsx`, `data/master/manifest.json`, `data/enriched/manifest.json`, `data/card-images-inventory.json` et les fiches `data/warframes/mesa.json` puis `data/warframes/saryn.json`. Ne modifie pas les données de carte de mod de façon fictive. Ne fais aucun téléchargement Fandom massif. Priorise d'abord la correction du calcul de capacité et des exclusivités de l'Arsenal, puis complète les fiches de Warframes une par une avec le même format que Mesa/Saryn. »

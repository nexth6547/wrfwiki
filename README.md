# wrfwiki

Warframe encyclopedia and build-crafting project.

## Current phase: master lists

The exhaustive catalog seeds are stored under [`data/master/`](data/master/)
and can be regenerated with `npm run generate:masters`.

## Interface locale

```sh
npm run dev
```

L'interface est accessible sur `http://localhost:5173` et affiche les catalogues
maîtres ainsi que la fiche détaillée de Mesa/Mesa Prime.

## Traduction

L'interface propose les modes Français, Anglais et bilingue. Les noms français
sont générés depuis les données i18n WFCD et conservés sous
`data/translations/`.

## Cartes françaises de Mods

Téléchargement ciblé uniquement — jamais de batch Fandom massif :

```sh
CARD_NAMES="Dentelure,Étreinte Glaciale Accrue" CARD_DELAY_MS=3000 npm run download:french-mod-cards
```

La même limite existe en ligne de commande :

```sh
npm run download:french-mod-cards -- "Dentelure,Étreinte Glaciale Accrue"
```

Maximum : 15 noms par commande. Sans liste, la commande reste inactive.

Import automatique depuis les fichiers locaux :

1. Déposez les cartes françaises dans `public/images/mods-fr-incoming/`.
2. Utilisez des noms de fichier correspondant au nom anglais ou français.
3. Lancez :

```sh
npm run index:french-mod-cards
npm run sync:card-images
```

## Import des cartes FR depuis le navigateur

1. Sur https://warframe.fandom.com/fr, ouvre la console développeur puis copie-colle le contenu de `scripts/browser-french-mod-card-downloader.js`.
2. La progression est conservée dans `localStorage`; relance le même script après interruption pour reprendre au bon mod.
3. Décompresse chaque ZIP dans `public/images/mods-fr-incoming/`, puis lance `npm run index:french-mod-cards` et `npm run sync:card-images`.
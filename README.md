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
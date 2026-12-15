# Master data

This directory contains the master lists for the first project phase.

## Source

- Primary dataset: `warframe-items`, maintained by the Warframe Community Developers (WFCD).
- Official reference: [Warframe Wiki](https://wiki.warframe.com/).
- Lists are machine-generated; do not edit generated JSON or CSV files directly.
 Lists are machine-generated; do not edit generated JSON or CSV files directly.
 Warframe entries missing from the package snapshot are maintained in
 `master/warframes-supplemental.json` from verified Official Warframe Wiki pages.
 The master generator excludes non-playable entries and merges those supplements.
 npm run generate:masters
 npm run download:warframe-supplemental-images

## Regenerate

```sh
npm run generate:masters
```

## Files

- `master/manifest.json`: generation metadata and item counts.
- `master/{warframes,primaries,secondaries,melee,mods,arcanes}.{json,csv}`:
  normalized master lists.

Zaw components are excluded from the melee weapon master list because they are
crafting components rather than complete wieldable melee weapons.

## Detailed records

- `warframes/mesa.json`: Mesa and Mesa Prime complete first-pass record.
- `warframes/saryn.json`: Saryn and Saryn Prime complete first-pass record.
- `enriched/mods.json`: Full normalized mod records with ranked stats and acquisition sources.
- `enriched/arcanes.json`: Full normalized arcane records with ranked stats and acquisition sources.
- `enriched/manifest.json`: Coverage and generation metadata.

Regenerate mod and arcane records with:

```sh
npm run generate:mod-arcanes
```

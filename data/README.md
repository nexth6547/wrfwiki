# Master data

This directory contains the master lists for the first project phase.

## Source

- Primary dataset: `warframe-items`, maintained by the Warframe Community Developers (WFCD).
- Official reference: [Warframe Wiki](https://wiki.warframe.com/).
- Lists are machine-generated; do not edit generated JSON or CSV files directly.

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

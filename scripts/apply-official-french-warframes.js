const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const i18n = JSON.parse(
  fs.readFileSync(
    path.join(root, "node_modules", "warframe-items", "data", "json", "i18n.json"),
    "utf8",
  ),
);

const frames = [
  {
    file: "mesa.json",
    ids: [
      "/Lotus/Powersuits/Cowgirl/Cowgirl",
      "/Lotus/Powersuits/Cowgirl/MesaPrime",
    ],
  },
  {
    file: "saryn.json",
    ids: [
      "/Lotus/Powersuits/Saryn/Saryn",
      "/Lotus/Powersuits/Saryn/SarynPrime",
    ],
  },
];

for (const frame of frames) {
  const filePath = path.join(root, "data", "warframes", frame.file);
  const record = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const base = i18n[frame.ids[0]]?.fr;
  if (!base) continue;

  record.localized = record.localized || {};
  record.localized.fr = {
    ...record.localized.fr,
    name: base.name,
    description: base.description,
    passiveDescription: base.passiveDescription?.replace("|DURATION|", "25"),
  };

  for (let index = 0; index < (record.abilities || []).length; index++) {
    const ability = record.abilities[index];
    const indexMatch = base.abilities?.[index];
    if (indexMatch) {
      ability.nameFr = indexMatch.abilityName;
      ability.descriptionFr = indexMatch.description;
      continue;
    }
    const localized = base.abilities?.find((entry) =>
      entry.abilityName &&
      (
        entry.abilityName.includes(ability.name) ||
        entry.abilityName === ability.name ||
        entry.abilityUniqueName === ability.uniqueName
      ),
    );
    if (!localized) {
      const match = base.abilities?.find((entry) =>
        entry.abilityUniqueName?.endsWith(`/${ability.name}Ability`) ||
        entry.abilityUniqueName?.endsWith(`/${ability.name.replaceAll(" ", "")}Ability`)
      );
      if (match) ability.nameFr = match.abilityName;
      if (match) ability.descriptionFr = match.description;
    } else {
      ability.nameFr = localized.abilityName;
      ability.descriptionFr = localized.description;
    }
  }

  fs.writeFileSync(filePath, `${JSON.stringify(record, null, 2)}\n`);
}

console.log("Official French Warframe localization applied to Mesa and Saryn.");

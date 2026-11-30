import { expect, test } from "vite-plus/test";
import { drehe, fill, form, gleicheFormen } from "./Regal.ts";
import type { Fach, Wort } from "./Regal.ts";

const a: Fach = {
  id: "a",
  titel: "a-Fach",
  sg: ["a", "ae", "ae", "am", "ā", "a"],
  pl: ["ae", "ārum", "īs", "ās", "īs", "ae"],
};
const omf: Fach = {
  id: "o-mf",
  titel: "o",
  sg: ["us", "ī", "ō", "um", "ō", "e"],
  pl: ["ī", "ōrum", "īs", "ōs", "īs", "ī"],
};
const on: Fach = {
  id: "o-n",
  titel: "o n",
  sg: ["um", "ī", "ō", "um", "ō", "um"],
  pl: ["a", "ōrum", "īs", "a", "īs", "a"],
};
const kmf: Fach = {
  id: "k-mf",
  titel: "3",
  sg: ["–", "is", "ī", "em", "e", "–"],
  pl: ["ēs", "um", "ibus", "ēs", "ibus", "ēs"],
};
const kn: Fach = {
  id: "k-n",
  titel: "3 n",
  sg: ["–", "is", "ī", "–", "e", "–"],
  pl: ["a", "um", "ibus", "a", "ibus", "a"],
};

const puella: Wort = {
  stamm: "puell",
  bedeutung: "Mädchen",
  varianten: [{ genus: "f", fach: "a", nominativ: "puella" }],
};
const dominus: Wort = {
  stamm: "domin",
  bedeutung: "Herr",
  varianten: [{ genus: "m", fach: "o-mf", nominativ: "dominus" }],
};
const ager: Wort = {
  stamm: "agr",
  bedeutung: "Feld",
  varianten: [{ genus: "m", fach: "o-mf", nominativ: "ager", vokativ: "ager" }],
};
const rex: Wort = { stamm: "rēg", bedeutung: "König", varianten: [{ genus: "m", fach: "k-mf", nominativ: "rēx" }] };
const nomen: Wort = { stamm: "nōmin", bedeutung: "Name", varianten: [{ genus: "n", fach: "k-n", nominativ: "nōmen" }] };

test("UC a-deklination: stem + ending, with the long ablative", () => {
  const v = puella.varianten[0]!;
  expect(form(puella, v, a, 3, "sg")).toEqual({ ganz: "puellam", geteilt: true, stamm: "puell", endung: "am" });
  expect(form(puella, v, a, 4, "sg").ganz).toBe("puellā");
  expect(form(puella, v, a, 1, "pl").ganz).toBe("puellārum");
});

test("UC o-deklination: vocative domine, ager keeps its dictionary form", () => {
  expect(form(dominus, dominus.varianten[0]!, omf, 5, "sg").ganz).toBe("domine");
  const nom = form(ager, ager.varianten[0]!, omf, 0, "sg");
  expect(nom.geteilt).toBe(false);
  expect(form(ager, ager.varianten[0]!, omf, 5, "sg").ganz).toBe("ager");
  expect(form(ager, ager.varianten[0]!, omf, 1, "sg").ganz).toBe("agrī");
});

test("UC dritte-deklination: the nominative does not show the stem; neuter akk = nom", () => {
  expect(form(rex, rex.varianten[0]!, kmf, 0, "sg")).toEqual({ ganz: "rēx", geteilt: false, stamm: "", endung: "" });
  expect(form(rex, rex.varianten[0]!, kmf, 1, "sg").ganz).toBe("rēgis");
  expect(form(rex, rex.varianten[0]!, kmf, 5, "sg").ganz).toBe("rēx");
  expect(form(nomen, nomen.varianten[0]!, kn, 3, "sg").ganz).toBe("nōmen");
  expect(form(nomen, nomen.varianten[0]!, kn, 3, "pl").ganz).toBe("nōmina");
});

test("ambiguous endings: -ae of puella stands in four cells", () => {
  const andere = gleicheFormen(puella, puella.varianten[0]!, a, 1, "sg");
  expect(andere).toEqual([
    { kasus: 2, numerus: "sg" },
    { kasus: 0, numerus: "pl" },
    { kasus: 5, numerus: "pl" },
  ]);
  expect(gleicheFormen(puella, puella.varianten[0]!, a, 3, "sg")).toEqual([]);
  // the neuter rule: nom = akk = vok
  expect(
    gleicheFormen(
      { stamm: "dōn", bedeutung: "Geschenk", varianten: [{ genus: "n", fach: "o-n", nominativ: "dōnum" }] },
      { genus: "n", fach: "o-n", nominativ: "dōnum" },
      on,
      0,
      "pl",
    ),
  ).toEqual([
    { kasus: 3, numerus: "pl" },
    { kasus: 5, numerus: "pl" },
  ]);
});

test("dials turn round; placeholders fill", () => {
  expect(drehe(5, 6, 1)).toBe(0);
  expect(drehe(0, 6, -1)).toBe(5);
  expect(fill("{form}: {kasus}", { form: "puellam", kasus: "Akkusativ" })).toBe("puellam: Akkusativ");
  expect(fill("{x}", {})).toBe("{x}");
});

test("UC e-deklination: single forms override the compartment (reī, not rēī)", () => {
  const e: Fach = {
    id: "e",
    titel: "e-Fach",
    sg: ["ēs", "ēī", "ēī", "em", "ē", "ēs"],
    pl: ["ēs", "ērum", "ēbus", "ēs", "ēbus", "ēs"],
  };
  const res: Wort = {
    stamm: "r",
    bedeutung: "Sache",
    varianten: [
      {
        genus: "f",
        fach: "e",
        nominativ: "rēs",
        sonder: [
          { kasus: 1, numerus: "sg", form: "reī" },
          { kasus: 2, numerus: "sg", form: "reī" },
        ],
      },
    ],
  };
  const v = res.varianten[0]!;
  expect(form(res, v, e, 1, "sg")).toEqual({ ganz: "reī", geteilt: true, stamm: "r", endung: "eī" });
  expect(form(res, v, e, 3, "sg").ganz).toBe("rem");
  expect(form(res, v, e, 1, "pl").ganz).toBe("rērum");
  expect(gleicheFormen(res, v, e, 1, "sg")).toEqual([{ kasus: 2, numerus: "sg" }]);
});

test("UC u-deklination: portūs stands in four cells", () => {
  const u: Fach = {
    id: "u-mf",
    titel: "u",
    sg: ["us", "ūs", "uī", "um", "ū", "us"],
    pl: ["ūs", "uum", "ibus", "ūs", "ibus", "ūs"],
  };
  const portus: Wort = {
    stamm: "port",
    bedeutung: "Hafen",
    varianten: [{ genus: "m", fach: "u-mf", nominativ: "portus" }],
  };
  expect(gleicheFormen(portus, portus.varianten[0]!, u, 1, "sg")).toEqual([
    { kasus: 0, numerus: "pl" },
    { kasus: 3, numerus: "pl" },
    { kasus: 5, numerus: "pl" },
  ]);
});

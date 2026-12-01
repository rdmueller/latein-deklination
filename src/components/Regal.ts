// The logic of Regal.vue, the shelf of declension compartments: pure functions that build a Latin form from a fixed
// stem and an exchangeable ending. The shelf checks nothing; it shows how a form comes about.

/** The six cases in the order of German school books: Nom., Gen., Dat., Akk., Abl., Vok. */
export const KASUS = 6;

export type Numerus = "sg" | "pl";
export type Genus = "m" | "f" | "n";

/** One compartment of the shelf: a declension and gender group, its endings in case order. */
export interface Fach {
  /** @verbatim */
  id: string;
  titel: string;
  sg: string[];
  pl: string[];
}

/** One gender of the word shown: its compartment and its dictionary forms. */
export interface Variante {
  genus: Genus;
  /** @verbatim the id of its compartment */
  fach: string;
  nominativ: string;
  /** Only where the vocative singular is not stem + ending, e.g. puer, fīlī. */
  vokativ?: string;
  /** Single forms that differ from stem + ending, e.g. reī (not rēī) of rēs. */
  sonder?: Sonderform[];
}

/** One form of a word that differs from its compartment. */
export interface Sonderform {
  kasus: number;
  numerus: Numerus;
  form: string;
}

/** The word on the shelf: a stem and one variant per gender (a noun has one, an adjective three). */
export interface Wort {
  stamm: string;
  bedeutung: string;
  varianten: Variante[];
}

/** A built form: the whole word, and how it splits into stem and ending. */
export interface Form {
  ganz: string;
  /** True when the form is stem + ending; false when it is a dictionary form that does not show the stem (rēx). */
  geteilt: boolean;
  stamm: string;
  endung: string;
}

/** "–" in the data: the same as the nominative singular. */
export const WIE_NOMINATIV = "–";

/** The ending of a compartment for a case and number, as written in the data. */
export function endung(fach: Fach, kasus: number, numerus: Numerus): string {
  return (numerus === "sg" ? fach.sg : fach.pl)[kasus] ?? "";
}

function teile(ganz: string, stamm: string): Form {
  return ganz.startsWith(stamm)
    ? { ganz, geteilt: true, stamm, endung: ganz.slice(stamm.length) }
    : { ganz, geteilt: false, stamm: "", endung: "" };
}

/** A dictionary form shown as one block: it must be learnt, e.g. rēx, urbs, mare. */
function ganzeForm(ganz: string): Form {
  return { ganz, geteilt: false, stamm: "", endung: "" };
}

/** The form of a word in a case and number: the nominative singular from the dictionary, else stem + ending. */
export function form(wort: Wort, variante: Variante, fach: Fach, kasus: number, numerus: Numerus): Form {
  const sonder = variante.sonder?.find((s) => s.kasus === kasus && s.numerus === numerus);
  if (sonder) return teile(sonder.form, wort.stamm);
  if (numerus === "sg" && kasus === 0)
    return endung(fach, 0, "sg") === WIE_NOMINATIV
      ? ganzeForm(variante.nominativ)
      : teile(variante.nominativ, wort.stamm);
  if (numerus === "sg" && kasus === KASUS - 1 && variante.vokativ !== undefined)
    return teile(variante.vokativ, wort.stamm);
  const e = endung(fach, kasus, numerus);
  if (e === WIE_NOMINATIV) return ganzeForm(variante.nominativ);
  return { ganz: wort.stamm + e, geteilt: true, stamm: wort.stamm, endung: e };
}

/** The other cells of the same variant that have the very same form: the ambiguity of an ending. */
export function gleicheFormen(
  wort: Wort,
  variante: Variante,
  fach: Fach,
  kasus: number,
  numerus: Numerus,
): { kasus: number; numerus: Numerus }[] {
  const ganz = form(wort, variante, fach, kasus, numerus).ganz;
  const result: { kasus: number; numerus: Numerus }[] = [];
  for (const n of ["sg", "pl"] as const)
    for (let k = 0; k < KASUS; k++)
      if (!(k === kasus && n === numerus) && form(wort, variante, fach, k, n).ganz === ganz)
        result.push({ kasus: k, numerus: n });
  return result;
}

/** The compartment of a variant, if the shelf has it. */
export function fachVon(faecher: readonly Fach[], variante: Variante): Fach | undefined {
  return faecher.find((f) => f.id === variante.fach);
}

/** The next value of a dial, round: one step forward or back. */
export function drehe(wert: number, anzahl: number, schritt: 1 | -1): number {
  return (wert + schritt + anzahl) % anzahl;
}

/** Fills {name} placeholders of a text. */
export function fill(text: string, werte: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (all, name: string) => werte[name] ?? all);
}

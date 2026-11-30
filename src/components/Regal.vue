<script setup lang="ts">
// The shelf of declension compartments. Three dials (case, number, gender) set a form; the form shows as a fixed stem
// block and an exchangeable ending block, and the shelf below marks the row of the case in the compartment of the
// word. Compartments not yet open stand grey. The shelf checks nothing. Its logic is in Regal.ts.
import { computed, ref } from "vue";
import { drehe, endung, fachVon, fill, form, gleicheFormen, KASUS, WIE_NOMINATIV } from "./Regal.ts";
import type { Numerus } from "./Regal.ts";

/** One compartment of the shelf, as in the data file faecher. */
interface Fach {
  /** @verbatim */
  id: string;
  titel: string;
  sg: string[];
  pl: string[];
}

/** One gender of the word shown: its compartment and its dictionary forms. */
interface Variante {
  genus: "m" | "f" | "n";
  /** @verbatim the id of its compartment */
  fach: string;
  nominativ: string;
  /** Only where the vocative singular is not stem + ending. */
  vokativ?: string;
  /** Single forms that differ from stem + ending, e.g. reī of rēs. */
  sonder?: { kasus: number; numerus: "sg" | "pl"; form: string }[];
}

/** The word on the shelf. */
interface Wort {
  stamm: string;
  bedeutung: string;
  varianten: Variante[];
}

interface Texte {
  /** The label of the case dial, e.g. "Fall (Kasus)". */
  fall: string;
  /** The head of the first column of the shelf, e.g. "Fall". */
  spalteFall: string;
  /** The label of the number dial. */
  zahl: string;
  /** The label of the gender dial. */
  geschlecht: string;
  /** The word for one step back on a dial (for screen readers). */
  zurueck: string;
  /** The word for one step forward. */
  weiter: string;
  singular: string;
  plural: string;
  /** The genders in the order masculine, feminine, neuter. */
  genera: string[];
  /** Beside a locked gender: it stands in the dictionary. */
  genusFest: string;
  /** The label of the form. */
  form: string;
  stamm: string;
  endung: string;
  /** Under a form without ending, e.g. puer. */
  ohneEndung: string;
  /** Under a dictionary form that does not show the stem, e.g. rēx. */
  lernform: string;
  /** The sentence that names the form, with {form}, {kasus}, {numerus} and {genus}. */
  ansage: string;
  /** The other cells with the same form, with {liste}. */
  gleich: string;
  /** When no other cell has the same form. */
  einzig: string;
  /** The caption of the shelf, with {numerus}. */
  regal: string;
  /** Under the title of a compartment not open yet. */
  kommtSpaeter: string;
  /** In a cell whose form is the nominative singular, e.g. "= Nom.". */
  wieNom: string;
  /** In the nominative cell of a compartment whose nominative must be learnt. */
  nomLernen: string;
  /** The text in place of the form when the shelf has no word yet. */
  ohneWort: string;
}

const props = defineProps<{
  /** All compartments, from the data file faecher. */
  faecher: Fach[];
  /** @verbatim The ids of the compartments open on this page. */
  zeigen: string[];
  /** The full names of the six cases, in school-book order. */
  kasus: string[];
  /** The short names of the six cases. */
  kasusKurz: string[];
  /** The questions of the cases, shown in the rows (optional). */
  fragen?: string[];
  /** The word on the shelf; without it, the shelf shows its rows only. */
  wort?: Wort;
  texte: Texte;
}>();

const fall = ref(0);
const numerus = ref<Numerus>("sg");
const varianteIndex = ref(0);

const GENUS_INDEX = { m: 0, f: 1, n: 2 } as const;

const variante = computed(() => props.wort?.varianten[varianteIndex.value]);
const fach = computed(() => (variante.value ? fachVon(props.faecher, variante.value) : undefined));
const aktuell = computed(() =>
  props.wort && variante.value && fach.value
    ? form(props.wort, variante.value, fach.value, fall.value, numerus.value)
    : undefined,
);
const genusName = computed(() => (variante.value ? (props.texte.genera[GENUS_INDEX[variante.value.genus]] ?? "") : ""));
const numerusName = (n: Numerus) => (n === "sg" ? props.texte.singular : props.texte.plural);

const ansage = computed(() =>
  aktuell.value
    ? fill(props.texte.ansage, {
        form: aktuell.value.ganz,
        kasus: props.kasus[fall.value] ?? "",
        numerus: numerusName(numerus.value),
        genus: genusName.value,
      })
    : "",
);
const gleich = computed(() => {
  if (!props.wort || !variante.value || !fach.value) return "";
  const andere = gleicheFormen(props.wort, variante.value, fach.value, fall.value, numerus.value);
  if (andere.length === 0) return props.texte.einzig;
  const liste = andere.map((z) => `${props.kasusKurz[z.kasus] ?? ""} ${numerusName(z.numerus)}`).join(", ");
  return fill(props.texte.gleich, { liste });
});

// the open compartments, and the first closed one as a preview of what comes next
const sichtbar = computed(() => {
  const ersteZu = props.faecher.find((f) => !props.zeigen.includes(f.id));
  return props.faecher.filter((f) => props.zeigen.includes(f.id) || f === ersteZu);
});
const aktiveSpalte = computed(() => {
  const index = fach.value ? sichtbar.value.findIndex((f) => f.id === fach.value?.id) : 0;
  return index < 0 ? 0 : index;
});
const offen = (f: Fach) => props.zeigen.includes(f.id);
const fern = (index: number) => Math.abs(index - aktiveSpalte.value) > 1;
const weit = (index: number) => Math.abs(index - aktiveSpalte.value) > 2;

function zelle(f: Fach, k: number): string {
  const e = endung(f, k, numerus.value);
  if (e === WIE_NOMINATIV) return k === 0 ? props.texte.nomLernen : props.texte.wieNom;
  return `-${e}`;
}

// the word in the names of the buttons, so that two shelves on one page differ for a screen reader
const wortName = computed(() => (props.wort ? ` (${props.wort.varianten[0]?.nominativ ?? ""})` : ""));
const drehbar = computed(() => (props.wort?.varianten.length ?? 0) > 1);
function dreheKasus(schritt: 1 | -1): void {
  fall.value = drehe(fall.value, KASUS, schritt);
}
function dreheNumerus(): void {
  numerus.value = numerus.value === "sg" ? "pl" : "sg";
}
function dreheGenus(schritt: 1 | -1): void {
  varianteIndex.value = drehe(varianteIndex.value, props.wort?.varianten.length ?? 1, schritt);
}
</script>

<template>
  <div class="regal">
    <div class="regal-regler">
      <div class="regal-dreh">
        <span class="regal-label">{{ texte.fall }}</span>
        <div class="regal-knoepfe" @keydown.left.prevent="dreheKasus(-1)" @keydown.right.prevent="dreheKasus(1)">
          <button type="button" :aria-label="`${texte.fall}: ${texte.zurueck}${wortName}`" @click="dreheKasus(-1)">
            ◀
          </button>
          <output>{{ kasus[fall] }}</output>
          <button type="button" :aria-label="`${texte.fall}: ${texte.weiter}${wortName}`" @click="dreheKasus(1)">
            ▶
          </button>
        </div>
      </div>
      <div class="regal-dreh">
        <span class="regal-label">{{ texte.zahl }}</span>
        <div class="regal-knoepfe" @keydown.left.prevent="dreheNumerus()" @keydown.right.prevent="dreheNumerus()">
          <button type="button" :aria-label="`${texte.zahl}: ${texte.zurueck}${wortName}`" @click="dreheNumerus()">
            ◀
          </button>
          <output>{{ numerusName(numerus) }}</output>
          <button type="button" :aria-label="`${texte.zahl}: ${texte.weiter}${wortName}`" @click="dreheNumerus()">
            ▶
          </button>
        </div>
      </div>
      <div class="regal-dreh">
        <span class="regal-label">{{ texte.geschlecht }}</span>
        <div
          v-if="drehbar"
          class="regal-knoepfe"
          @keydown.left.prevent="dreheGenus(-1)"
          @keydown.right.prevent="dreheGenus(1)"
        >
          <button
            type="button"
            :aria-label="`${texte.geschlecht}: ${texte.zurueck}${wortName}`"
            @click="dreheGenus(-1)"
          >
            ◀
          </button>
          <output>{{ genusName }}</output>
          <button type="button" :aria-label="`${texte.geschlecht}: ${texte.weiter}${wortName}`" @click="dreheGenus(1)">
            ▶
          </button>
        </div>
        <p v-else class="regal-fest">{{ genusName ? `${genusName}: ` : "" }}{{ texte.genusFest }}</p>
      </div>
    </div>

    <div class="regal-form">
      <span class="regal-label">{{ texte.form }}</span>
      <div v-if="aktuell && aktuell.geteilt" class="regal-bausteine" lang="la">
        <span class="regal-stamm" :title="texte.stamm">{{ aktuell.stamm }}</span>
        <span v-if="aktuell.endung" class="regal-endung" :title="texte.endung">{{ aktuell.endung }}</span>
      </div>
      <div v-else-if="aktuell" class="regal-bausteine" lang="la">
        <span class="regal-lernform">{{ aktuell.ganz }}</span>
      </div>
      <p v-if="aktuell && aktuell.geteilt && !aktuell.endung" class="regal-hinweis">{{ texte.ohneEndung }}</p>
      <p v-if="aktuell && !aktuell.geteilt" class="regal-hinweis">{{ texte.lernform }}</p>
      <p v-if="!aktuell" class="regal-hinweis">{{ texte.ohneWort }}</p>
      <p aria-live="polite" class="regal-ansage">
        <template v-if="aktuell">{{ ansage }} {{ gleich }}</template>
        <template v-else>{{ kasus[fall] }}, {{ numerusName(numerus) }}</template>
      </p>
    </div>

    <div class="regal-schrank">
      <table class="regal-tabelle">
        <caption>
          {{
            fill(texte.regal, { numerus: numerusName(numerus) })
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col">{{ texte.spalteFall }}</th>
            <th
              v-for="(f, index) in sichtbar"
              :key="f.id"
              scope="col"
              :class="{
                'regal-zu': !offen(f),
                'regal-fern': fern(index),
                'regal-weit': weit(index),
                'regal-aktiv': index === aktiveSpalte && !!wort,
              }"
            >
              <span v-if="index === aktiveSpalte && !!wort" aria-hidden="true">▼ </span>{{ f.titel
              }}<span v-if="!offen(f)" class="regal-spaeter">{{ texte.kommtSpaeter }}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="k in KASUS" :key="k" :class="{ 'regal-zeile': k - 1 === fall }">
            <th scope="row">
              <span v-if="k - 1 === fall" aria-hidden="true">▶ </span>{{ kasusKurz[k - 1]
              }}<span v-if="fragen" class="regal-frage">{{ fragen[k - 1] }}</span>
            </th>
            <td
              v-for="(f, index) in sichtbar"
              :key="f.id"
              :class="{
                'regal-zu': !offen(f),
                'regal-fern': fern(index),
                'regal-weit': weit(index),
                'regal-aktiv': index === aktiveSpalte && !!wort,
                'regal-treffer': index === aktiveSpalte && !!wort && k - 1 === fall,
              }"
              lang="la"
            >
              {{ offen(f) ? zelle(f, k - 1) : "…" }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.regal {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.regal-regler {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}

.regal-dreh {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 9.5rem;
}

.regal-label {
  font-size: 0.875rem;
  color: var(--page-muted);
}

.regal-knoepfe {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.regal-knoepfe button {
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font-size: 1rem;
  cursor: pointer;
}

.regal-knoepfe output {
  min-width: 6rem;
  text-align: center;
  font-weight: bold;
}

.regal-fest {
  margin: 0;
  min-height: 44px;
  display: flex;
  align-items: center;
}

.regal-bausteine {
  display: flex;
  gap: 0.25rem;
  font-size: 1.75rem;
}

.regal-stamm,
.regal-endung,
.regal-lernform {
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  background: var(--page-surface);
  color: var(--page-text);
}

/* the stem: a fixed block, solid frame */
.regal-stamm,
.regal-lernform {
  border: 3px solid var(--page-text);
}

/* the ending: an exchangeable block, dashed frame */
.regal-endung {
  border: 3px dashed var(--page-accent);
}

.regal-hinweis,
.regal-ansage {
  margin: 0.25rem 0 0;
}

.regal-schrank {
  max-width: 100%;
  overflow-x: auto;
}

.regal-tabelle {
  border-collapse: collapse;
  width: 100%;
}

.regal-tabelle th {
  hyphens: auto;
}

.regal-tabelle tbody th {
  white-space: nowrap;
}

.regal-tabelle caption {
  text-align: left;
  font-weight: bold;
  padding-bottom: 0.25rem;
}

.regal-tabelle th,
.regal-tabelle td {
  border: 1px solid var(--page-border);
  padding: 0.375rem 0.5rem;
  text-align: left;
  vertical-align: top;
}

.regal-tabelle .regal-zu {
  color: var(--page-muted);
  font-weight: normal;
}

.regal-spaeter,
.regal-frage {
  display: block;
  font-size: 0.8125rem;
  font-weight: normal;
  color: var(--page-muted);
}

.regal-tabelle th.regal-aktiv {
  text-decoration: underline;
}

/* the cell of the form set: a thick frame */
.regal-tabelle td.regal-treffer {
  outline: 3px solid var(--page-accent);
  outline-offset: -3px;
}

.regal-zeile th,
.regal-zeile td {
  font-weight: bold;
  background: var(--page-surface);
}

/* wide: the compartment of the word and two on each side */
.regal-weit {
  display: none;
}

/* narrow: only the compartment of the word and its neighbours */
@container (max-width: 34rem) {
  .regal-fern {
    display: none;
  }
}
</style>

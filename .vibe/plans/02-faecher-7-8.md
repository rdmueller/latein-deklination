---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 3 }
---

# Increment: faecher-7-8

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende der Stufe 7-8 (3. Lernjahr) bilden und bestimmen Nomen der u- und e-Deklination und der i-Stämme der 3. Deklination, erkennen die Grundzahlen bis zehn (plus centum, mīlle) und die häufigsten Ordnungszahlen und deklinieren ūnus, duo, trēs. Sie bilden Adjektive der 3. Deklination (ein-, zwei-, dreiendig) und Adverbien aus Adjektiven. Das Regal wächst um neue Fächer.

## Key decisions

- Zwei neue Kapitel nach der Karte: Kap. 2 `neue-faecher` (u-, e-Deklination, i-Stämme, Zahlwörter), Kap. 3 `adjektive-und-adverbien` (Adjektive 3. Dekl., Adverbien) (creator).
- Kapitel 1 bleibt inhaltlich unverändert (creator).
- Keine Wiederholungsseiten: Alle `requires` der neuen Kompetenzen liegen in der App (guess, gegen die Karte geprüft).
- Regal bekommt neue Fächer in `src/data/faecher.yaml` (u: -us/-ū, e, 3. Fach i-Stämme: Mischstämme und Neutra auf -e/-al/-ar, Adjektive der 3. Dekl.) (creator).
- Regal-Logik bekommt eine kleine Erweiterung: einzelne abweichende Formen pro Wort (`sonder`), z. B. reī statt rēī bei rēs. Sonst bräuchte jedes e-Wort ein eigenes Fach (guess).
- Zahlwörter ohne Regal: ūnus, duo, trēs haben eigene Formen (ūnīus, duōbus, trium), die in kein Fach passen; Tabellen + Zahlenstrahl-Bild (guess).
- Adverbien ohne Regal: Bildungsregel als Bausteine (Stamm + -ē / -iter / -nter) in einer Tabelle und Übungen (guess).
- Die Slices schreibe ich selbst nacheinander, keine Sub-Agents: alle Seiten teilen Regal und `faecher.yaml` (guess).
- Kein `scope` (keine open-task, wie Version 1).
- Branch heißt `increment/7-8` statt `increment/<NN>-<short name>` (creator).
- Musterseite: u-deklination (erste Seite des Inkrements), Checkpoint (b) beim Creator (creator).

## Notes

### Neue Kompetenzen (Strang latein/formenlehre)

Kapitel 2 „Neue Fächer im Regal“ (Stufe 7-8):
1. `u-deklination` – „Ich kann Substantive der u-Deklination wie portus und manus bilden und bestimmen.“ (requires kasus-numerus-genus)
2. `e-deklination` – „Ich kann Substantive der e-Deklination wie res und dies bilden und bestimmen.“ (requires kasus-numerus-genus)
3. `dritte-deklination-i-staemme` – „Ich kann die Besonderheiten der i-Stämme und Mischstämme der 3. Deklination erkennen, zum Beispiel mare, mari und urbs, urbium.“ (requires dritte-deklination)
4. `zahlwoerter` – „Ich kann die lateinischen Grundzahlen bis zehn und die häufigsten Ordnungszahlen erkennen und unus, duo, tres deklinieren.“ (requires adjektive-a-o-deklination, dritte-deklination; Reihenfolge nach i-Stämmen, weil trēs ein i-Stamm ist: trium)

Kapitel 3 „Adjektive der 3. Deklination und Adverbien“ (Stufe 7-8):
5. `adjektive-dritte-deklination` – „Ich kann ein-, zwei- und dreiendige Adjektive der 3. Deklination wie felix, fortis und acer bilden und bestimmen.“ (requires dritte-deklination-i-staemme, adjektive-a-o-deklination)
6. `adverbien-bilden` – „Ich kann Adverbien aus Adjektiven bilden, zum Beispiel laete aus laetus und fortiter aus fortis.“ (requires adjektive-dritte-deklination)

Keine Wiederholungsseite nötig: alle Voraussetzungen stehen in Kapitel 1 oder früher im Inkrement.

### Didaktik und Fehlvorstellungen

- u: Neues Fach mit Genitiv auf -ūs. Wörter auf -us gibt es im o-Fach und im u-Fach: erst der Genitiv entscheidet (dominī vs. portūs). Mehrdeutig: -ūs (Gen. Sg., Nom./Akk./Vok. Pl.); -us/-ūs unterscheidet nur die Länge. Genus meist m., manus f.; Neutra auf -ū (cornū) kurz. domus bleibt draußen (Mischformen).
- e: Genitiv auf -eī/-ēī: nach Vokal -ēī (diēī), nach Konsonant -eī (reī). Fast alle f., diēs m. Plural vollständig nur bei rēs und diēs (ehrlich sagen). Mehrdeutig: -ēs (Nom. Sg., Nom./Akk./Vok. Pl.), -eī/-ēī (Gen./Dat. Sg.), -ē (Abl. Sg.).
- i-Stämme: im 3. Fach zwei Sondergruppen: (a) Mischstämme – gleichsilbige auf -is/-ēs (cīvis, cīvis) und Wörter mit zwei Konsonanten vor der Genitivendung (urbs, urbis): nur Gen. Pl. -ium; (b) Neutra auf -e, -al, -ar (mare, animal): Abl. Sg. -ī, Nom./Akk. Pl. -ia, Gen. Pl. -ium. Fehlvorstellung: „alle Wörter des 3. Fachs haben Gen. Pl. -um“. Nicht drin: Akk. -im/Abl. -ī der reinen i-Stämme (turris, vīs).
- Zahlwörter: ūnus, ūna, ūnum mit Gen. ūnīus, Dat. ūnī (wie Pronomen, ehrlich als Besonderheit); duo, duae, duo und trēs, tria mit eigenen Formen; quattuor bis decem, centum und mīlle unveränderlich (Plural mīlia nur erwähnt? → draußen). Ordnungszahlen prīmus bis decimus wie bonus (a/o-Adjektive). Römische Zahlzeichen in #540, höchstens Hinweis.
- Adjektive 3. Dekl.: ein-, zwei-, dreiendig nach der Lernangabe (fēlīx, fēlīcis; fortis, forte; ācer, ācris, ācre). Deklination wie i-Stämme: Abl. Sg. -ī, Nom./Akk. Pl. n. -ia, Gen. Pl. -ium. KNG mit Nomen aller Fächer (agricola fortis, rēx fēlīx). celer, celeris, celere behält das e.
- Adverbien: a/o-Adjektive → Stamm + -ē (laetē), 3. Dekl. → Stamm + -iter (fortiter, ācriter, celeriter), Stamm auf -nt- → -nter (prūdenter); Ausnahmen bene (bonus), facile (facilis). Fehlvorstellung: Adverb = Adjektiv im Neutrum; Adverb wird dekliniert.

### Umfang

- Drin: siehe oben; je Seite Regal (außer Zahlwörter, Adverbien), Tabellen Sg./Pl., Stolpersteine, Wortblock, 5–6 Übungen.
- Draußen: domus, vīs, turris (Akk. -im), Pluralformen von mīlle (mīlia), Distributiv- und Zahladverbien, Komparation (Kap. 4), Pronomen (#530), Kasusfunktionen (#533), römische Zahlzeichen (#540).
- Neue Wörter je Seite mit Bedeutung, Lernangabe und Makrons nach Wiktionary.

### Hinweise der Fachprüfung für spätere Slices

- e-Fach: rēs, spēs, fidēs brauchen `sonder` für Genitiv und Dativ Singular (reī, speī, fideī); nur diēs, aciēs passen zum Datensatz (ēī nach Vokal).
- k-i-n: Stamm animāl- (langes ā außer Nom./Akk./Vok. Sg.); mare nicht im Gen. Pl. abfragen (marium selten). Der Datensatz passt auch für das Neutrum der Adjektive der 3. Dekl.
- k-i-adj: Ausnahmen mit Abl. -e/Gen. Pl. -um (vetus, dīves, pauper, prīnceps, Komparativ) meiden oder nennen.
- impetus nicht im Gen./Dat./Abl. Pl. abfragen.

### Prüfungen (was behoben wurde)

- Musterseite: siehe Checkpoint (b).
- Fachprüfung Kap. 2+3: -ēs fünfmal, Mischstamm-Regel mit Silbenbedingung, celerum, Ablativ -ī nur für Nomen der Seite, uni als Fehlerform, KNG-Aufgaben ohne Endungsgleichheit, Adverb-Regel „meist“, laetē/laetae „sehen gleich aus“, misera alle Möglichkeiten, Ordnungszahlen-Zuordnung, „Adjektive aller Fächer“ korrigiert (auch App-Intro).
- Lernenden-Check Kap. 2+3: i-Stamm definiert und überall gleich verwendet, Regal zeigt nur Fach ± 2 (Handy ± 1), Zeilentitel ohne Umbruch, Mischstämme neben dem 3. Fach (m., f.) für den Vergleich, Nominativ eines „–“-Fachs als ganzer Block, Einstiege nicht per Augenschein lösbar, Schilder im Rückblick aufgelöst, keine doppelten Saal-Sätze, Rückverweise auf das richtige Kapitel, Adverbseite ohne vorab sichtbare Lösungen, vēlōx als Regel für einendige Adjektive, facile als Adjektiv und Adverb erklärt, genus als Fehlerform.
- Bleibt (Laufzeit): Zuordnen-, Wahl- und Tabellenaufgaben nennen bei falscher Antwort keinen Grund; Bildeformen der Zahlwörter stehen in den Tabellen derselben Seite.

### Quellen

- Lernlandkarte `map/latein.yaml` (lernapps/apps, Stand des Klons) und latein.json.
- Wiktionary (en), Kopfzeilen der neuen Lemmata, geöffnet am 2026-11-30 (Liste unter „Wörter“).
- Inhaltsleitfaden der App und Plan 01.

### Geänderter Katalog-Eintrag

Nur `grades`, `summary` und `keywords` ändern sich; alle übrigen Felder bleiben wie im Eintrag der Version 1.

```yaml
grades: [6, 7, 8, 9]
summary: >-
  Ein lateinisches Nomen besteht aus festem Stamm und austauschbarer Endung. In einem Regal mit Fächern stellst du
  mit drei Drehreglern Fall, Zahl und Geschlecht ein, bildest und bestimmst Nomen der a-, o-, 3., u- und
  e-Deklination und stellst Adjektive nach der KNG-Regel dazu. Dazu kommen die Zahlwörter bis zehn, die Adjektive
  der 3. Deklination und die Adverbien. Für Latein als zweite Fremdsprache, erstes bis drittes Lernjahr.
keywords:
  - Latein Deklination
  - Kasus bestimmen
  - Endungen bestimmen
  - a-Deklination
  - o-Deklination
  - 3. Deklination
  - u-Deklination
  - e-Deklination
  - Adjektive KNG
  - Adverbien Latein
  - Zahlwörter Latein
  - Latein 1. Lernjahr
  - Latein Klasse 6
```

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja – Recherche und Plan des Inkrements 7-8 freigegeben. Ordnungszahlen prīmus–decimus: reicht.

### Answers

- Umfang: „Go für das Inkrement 7-8 (#529, Kapitel 2 ‚Neue Fächer im Regal‘: u-deklination, e-deklination, dritte-deklination-i-staemme, zahlwoerter; Kapitel 3 ‚Adjektive der 3. Deklination und Adverbien‘: adjektive-dritte-deklination, adverbien-bilden).“ (creator)
- Regal: „Das Regal wächst um die neuen Fächer (faecher.yaml); Kapitel 1 nicht inhaltlich ändern, außer ein Fund betrifft alle Seiten. Wiederholungsseiten nur, wenn die Karte Bausteine von außen verlangt.“ (creator)
- Zahlwörter: „Kardinalia ūnus–decem, centum, mīlle (Deklination von ūnus, duo, trēs ehrlich), Ordinalia nur soweit die Karte es verlangt; römische Zahlzeichen stehen in #540 – höchstens verlinken.“ (creator)
- Entry: „grades: [6, 7, 8, 9] – Stufe 7-8 = 3. Lernjahr: BY Kl. 8, HE/NW Kl. 9; summary um Kapitel 2+3 ergänzen.“ (creator)
- Neue Regeln: „Kongruenz Subjekt–Prädikat in jedem Satz prüfen (Neutrum Plural → Prädikat im Plural); kein Einheitstrick pro Seite; Aufgaben nicht per Buchstaben-/Klangvergleich lösbar; mehrdeutige Formen nie als ‚heißt nicht X, sondern Y‘; jede Seite verständlich ohne Wiederholungsseite; nie ‚jeder/alle‘ bei Ausnahmen; Fakten einer Geschichte vor jedem Satz prüfen.“ (creator)
- Look and feel, Begriffe: unverändert wie in Version 1 (guess).
- Musterseite: „Musterseite u-Deklination: Ja, freigegeben – mit einer Korrektur (impetūs → Wort mit gebräuchlichem Plural), dann die übrigen fünf Seiten nach diesem Muster.“ (creator)
- Ordnungszahlen: „prīmus–decimus: reicht.“ (creator)
- „nāvis hat im Abl. Sg. nāvī oder nāve – beide gelten lassen (oder meiden). brevis nur verwenden, wenn geprüft. Bei portūs und rēs: ‚alle Möglichkeiten‘ wie im Kapitel 1.“ (creator)

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja – Recherche und Plan des Inkrements 7-8 freigegeben.

### Content method

**Gleich wie Version 1:** Seitenaufbau `einstieg` (Museumsschild + Aufgabe) → `erklaerung` (Regal, Tabellen „Zum Nachlesen“) → `merke` (Stolpersteine) → `woerter` → `uebung` (5–6 Übungen, Arten wechseln) → `rueckblick`. Muster aus dem Inhaltsleitfaden: Formentabelle, Form bilden, Form wählen, alle Möglichkeiten, Zuordnen, Reihenfolge, wahr/falsch. Museum: ein zweiter Rundgang „das Obergeschoss“ mit neuen Sälen (Hafen-Modell, Kalenderstein, Stadtmodell, Rechenbrett, Siegerkranz, Wagenrennen) (guess).

**Regal (Erweiterung):** neue Datensätze in `src/data/faecher.yaml`: `u-mf` (u-Fach: -us), `u-n` (u-Fach: -ū), `e` (e-Fach), `k-mix` (3. Fach: Mischstämme, Gen. Pl. -ium), `k-i-n` (3. Fach: Neutra auf -e/-al/-ar), `k-i-adj` (3. Fach: Adjektive m./f., Abl. -ī). Neue Logik: optional `sonder` pro Variante (Liste Kasus/Numerus/Form) für einzelne abweichende Formen (reī, speī); Test dazu. Lernhandlung wie bisher; auf der Adjektivseite dreht der Genus-Regler zwischen fortis (m./f.) und forte (n.), bei ācer zwischen drei Formen.

**Pro Slice:**
1. `neue-faecher/u-deklination` (Musterseite): Einstieg Hafen-Modell, Schild „portūs“ – Hafen oder Häfen? Regal mit portus (u-mf) und cornū (u-n). Stolperstein: -us im o- und im u-Fach → Genitiv entscheidet; -ūs viermal; manus f. Übungen: zuordnen, Tabelle (senātus Sg., exercitus Pl.), alle Möglichkeiten (exercitūs), bilden, wahr/falsch manus.
2. `neue-faecher/e-deklination`: Einstieg Kalenderstein „diēs“; Regal rēs (sonder: reī) und diēs. Stolpersteine: -ēī/-eī, diēs m., Plural nur bei rēs/diēs. Übungen: wählen, Tabelle diēs Pl., alle Möglichkeiten (rēs), bilden (spēs, faciēs), Reihenfolge? wahr/falsch Genus.
3. `neue-faecher/dritte-deklination-i-staemme`: Einstieg Stadtmodell „urbium“; Regal urbs (k-mix) und mare (k-i-n). Zwei Erkennungsregeln (gleichsilbig/zwei Konsonanten; Neutra auf -e/-al/-ar). Übungen: zuordnen Gen. Pl. -um/-ium (Regel anwenden, nicht Klang), Tabelle animal, alle Möglichkeiten (maria), bilden (nāvis Gen. Pl., mōns Gen. Pl., hostis), wahr/falsch.
4. `neue-faecher/zahlwoerter`: Einstieg Rechenbrett mit Schild „trēs“; kein Regal; Bild: Zahlenstrahl 1–10 mit lateinischen Zahlwörtern (SVG). Tabellen ūnus/ūna/ūnum (mit ūnīus/ūnī), duo/duae/duo, trēs/tria; Ordnungszahlen prīmus–decimus als Wortblock. Übungen: zuordnen Zahl ↔ Wort, Reihenfolge, wählen (duae puellae, tria dōna), bilden (duōbus, trium), wahr/falsch.
5. `adjektive-und-adverbien/adjektive-dritte-deklination`: Einstieg Siegerkranz „mīles fortis“; Regal fortis/forte (k-i-adj, k-i-n) mit Genus-Regler; Tabellen fortis; Lernangaben ein-/zwei-/dreiendig. Übungen: zuordnen Lernangabe ↔ Art, wählen KNG, Tabelle ācer, alle Möglichkeiten (fortī), bilden (rēx fēlīx Abl.), wahr/falsch.
6. `adjektive-und-adverbien/adverbien-bilden`: Einstieg Wagenrennen „celeriter“; kein Regal; Bausteine-Tabelle Adjektiv → Stamm → Endung -ē/-iter/-nter; Ausnahmen bene, facile. Übungen: zuordnen, bilden, wählen Adjektiv oder Adverb, wahr/falsch, Reihenfolge? alle Möglichkeiten (Adverb erkennen).

**Bilder:** neue Museumsschilder mit der Vorlage aus Version 1 (unterer Streifen frei), Zahlenstrahl, Rückblick-Regal nach Kapitel 2.

**Selbsteinschätzung:** je neue Seite zwei Aufgaben in `selfAssessment` der neuen `chapter.yaml`.

**Keine Wiederholungsseite**; jede Seite nennt am Anfang die Seite, auf der sie aufbaut.


## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Slice 1 (Musterseite): Regal-Erweiterung (faecher.yaml: u-mf, u-n, e, k-mix, k-i-n, k-i-adj; sonder-Formen in Regal.ts/.vue + Test), Kapitel neue-faecher mit Seite u-deklination; selbst, kein Sub-Agent
- [x] Slice 2: Seite neue-faecher/e-deklination (rēs, diēs); selbst
- [x] Slice 3: Seite neue-faecher/dritte-deklination-i-staemme (urbs, mare); selbst
- [x] Slice 4: Seite neue-faecher/zahlwoerter (Zahlenstrahl, ūnus/duo/trēs, prīmus–decimus); selbst
- [x] Slice 5: Kapitel adjektive-und-adverbien mit Seite adjektive-dritte-deklination (fortis, fēlīx, ācer); selbst
- [x] Slice 6: Seite adjektive-und-adverbien/adverbien-bilden (-ē, -iter, -nter, bene, facile); selbst
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Musterseite u-Deklination: Ja, freigegeben – mit einer Korrektur, dann die übrigen fünf Seiten nach diesem Muster.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Merge liegt jetzt beim Menschen. Bis dahin nichts auf increment/7-8 pushen. Nach dem Merge: Deploy, Adresse, Retro, Plan-PR (neuer Branch auf main-Basis – kein Rebase, kein Force), neue main-SHA an mich.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Die Listing-PR in lernapps/apps öffnet laut Auftrag nicht dieser Agent; der geänderte Eintrag steht unter Notes für den Auftraggeber) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Den Katalogeintrag aktualisiere ich.
- [x] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Recherche und Plan bestätigt, Musterseite bestätigt (mit einer Korrektur), veröffentlicht nach dem Merge von PR #3 durch einen Menschen. Pages-Lauf grün; alle 18 Seiten (Kapitel 1–3) live bei 360 px geprüft: Status 200, keine Seite breiter als 360 px. Den Katalogeintrag aktualisiert der Auftraggeber.

### Creator turns after the plan

2: Freigabe der Musterseite u-Deklination mit einer Korrektur (impetūs hat kaum einen Plural → exercitūs), Hinweis zum Merge durch einen Menschen und den Schritten danach.

### Where I had to guess

- Keine Wiederholungsseiten: Alle Voraussetzungen der neuen Kompetenzen liegen in der App (gegen die Karte geprüft).
- Regal-Erweiterung `sonder` für einzelne abweichende Formen (reī), statt eines eigenen Fachs pro Wort.
- Zahlwörter und Adverbien ohne Regal: Tabellen, Zahlenstrahl, Bausteintabelle.
- Slices selbst nacheinander geschrieben, keine Sub-Agents, weil alle Seiten Regal und `faecher.yaml` teilen.
- Look and feel und Begriffe wie in Version 1; das Museum als „Obergeschoss“ mit neuen Sälen.
- Die Laufzeit gibt bei Zuordnen, Wählen und Tabellen keine Rückmeldung pro Eintrag; die Gründe stehen darum in `explanation` (gemeldet in app-templates#262).
- `mistakes` ohne Längenstriche, weil Lernende bei `accents: ok` meist ohne Striche schreiben.
- Katalog-Eintrag: keywords um u-/e-Deklination, Adverbien und Zahlwörter ergänzt; die Listing-PR öffnet laut Auftrag nicht dieser Agent.

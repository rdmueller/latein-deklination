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
failedChecks: { checks-pass: 1 }
---

# Increment: komparation-9-10

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Lernende der Stufe 9-10 bilden und erkennen Komparativ und Superlativ der Adjektive, auch -errimus, -illimus und die unregelmäßigen (bonus, melior, optimus …), und die gesteigerten Adverbien (celerius, celerrimē, melius, optimē …). Sie übersetzen sie passend: quam = als, Superlativ ohne Vergleich „sehr“, Komparativ ohne Vergleich „ziemlich/zu“.

## Key decisions

- Ein neues Kapitel 4 `steigern-und-vergleichen` „Steigern und vergleichen“ mit den beiden 9-10-Kompetenzen der Karte (creator: „die 9-10-Kompetenzen der Lernlandkarte, die #529 zugeordnet sind“).
- Drei Seiten: regelmäßige Steigerung, unregelmäßige Steigerung (beide `komparation-adjektive`), Adverbien (`komparation-adverbien`). Grund: Alles auf einer Seite sprengt 350 Wörter Erklärtext (guess).
- Der Komparativ läuft im Regal über die vorhandenen Fächer `k-mf` und `k-n` (konsonantische 3. Deklination), kein neues Fach, keine neue Logik. Der Superlativ geht nach a/o: Tabelle statt Regal (guess).
- Keine Wiederholungsseite: `adjektive-dritte-deklination` und `adverbien-bilden` liegen in der App.
- Ablativ des Vergleichs nur ein Satz mit Link auf latein-faelle (creator).
- Selbsteinschätzung nach Regel 96: ohne Wortblock und Glossen der Seite lösbar; Kapitel 1–3 prüfe ich darauf mit (creator: „Prüfe deine Selbsteinschätzung darauf“).
- Katalog: grades [6, 7, 8, 9, 10] (creator).
- Bilder unter CC BY 4.0 bekommen `author: Ralf D. Müller` (Name aus dem Katalog-Eintrag), weil der Build seit tooling 0.26 den Namen verlangt; gilt für alle Bilder (creator: einverstanden).
- Kein `scope`: kein `open-task`, kein Material des creators (wie Kapitel 1–3).

## Notes

### Neue Kompetenzen (Strang latein/formenlehre, Stufe 9-10)

Kapitel `steigern-und-vergleichen` „Steigern und vergleichen“:

| Seite | `competencies` | Ich kann … (Karte) |
|---|---|---|
| `komparation-adjektive` | `komparation-adjektive` | Komparativ und Superlativ von Adjektiven bilden und erkennen, auch bei unregelmäßigen wie bonus, melior, optimus. |
| `unregelmaessige-steigerung` | `komparation-adjektive` | (dieselbe Kompetenz, zweiter Teil: unregelmäßige Steigerung) |
| `komparation-adverbien` | `komparation-adverbien` | gesteigerte Adverbien bilden und erkennen, zum Beispiel celerius und celerrime. |

`requires`: komparation-adjektive ← adjektive-dritte-deklination; komparation-adverbien ← komparation-adjektive, adverbien-bilden. Beide liegen in der App (Kapitel 3).

### Didaktik

- **Komparativ:** Stamm des Adjektivs (am Genitiv) + -ior (m., f.) / -ius (n.). Er ist ein Wort der konsonantischen 3. Deklination wie rēx, nicht wie die i-Stämme: Abl. Sg. -e, Gen. Pl. -um, Nom./Akk. Pl. n. -a (altiōra). Im Regal: Wort altior, altiōris, Fächer k-mf und k-n, Genus-Regler. Stolperstein: altius ist Neutrum, nicht u-Fach oder o-Fach; altiōrum ist Gen. Pl. der 3. Deklination, nicht o-Fach.
- **Superlativ:** Stamm + -issimus, -a, -um, dekliniert wie bonus. Adjektive auf -er: -errimus (ācerrimus, celerrimus, pulcherrimus, miserrimus). Sechs Adjektive auf -lis: -illimus (facilis, difficilis, similis, dissimilis, humilis, gracilis) – alle sechs nennen, nie „nur“.
- **Übersetzung:** quam = „als“. Superlativ ohne Vergleich oft „sehr/äußerst“ (Elativ). Komparativ ohne Vergleich oft „ziemlich/zu“. Ablativ des Vergleichs: ein Satz mit Link auf latein-faelle.
- **Unregelmäßig:** bonus – melior – optimus; malus – peior – pessimus; magnus – maior – maximus; parvus – minor – minimus; multus – plūs – plūrimus. plūs im Sg. als Substantiv mit Genitiv (plūs pecūniae), Pl. plūrēs, plūra. Deutsch hat dasselbe Muster (gut – besser – am besten): als Brücke.
- **Adverbien:** Komparativ = Neutrum Sg. des Komparativs (longius „länger“ als Adjektiv und als Adverb), Superlativ = Stamm des Superlativs + -ē (celerrimē, fortissimē). Unregelmäßig: bene – melius – optimē, male – peius – pessimē, magnopere – magis – maximē, parum – minus – minimē, multum – plūs – plūrimum.
- Fehlvorstellungen: -ior als o-Fach lesen (altiōrī = Dat./Abl.?, hier nur Dat.), Abl. -ī statt -e (altiōrī), Gen. Pl. -ium statt -um, longius nur als Adjektiv sehen, optimus als „besser“ übersetzen.

### Umfang

- Drin: alles oben. Wörter aus der App (altus, longus, laetus, fortis, fēlīx, celer, ācer, pulcher, miser, facilis, trīstis, prūdēns, sapiēns) plus die Unregelmäßigen und difficilis, similis.
- Nicht drin: Ablativ des Vergleichs (latein-faelle), Steigerung mit magis/maximē bei -eus/-ius-Adjektiven (idōneus), Superlativ-Ausnahmen wie superior/suprēmus, prior/prīmus, Steigerung der Partizipien.

### Regel 96: Selbsteinschätzung der Kapitel 1–3 geprüft

Wer die Selbsteinschätzung macht, hat den Wortblock nicht vor sich. Diese Schreibaufgaben nennen nur den Nominativ, brauchen aber den Genitiv (Fach, Stamm) oder die feminine Form (-er): `a-dekl-bilden` (Fach am Genitiv), `o-dekl-bilden` (puer/puerī, magister/magistrum), `dritte-bilden` (lēgis, mātris, mercātōris, corporis), `adj-bilden` (vōcis, pulchra, misera), `u-dekl-bilden`, `e-dekl-bilden`, `i-bilden` (montis, noctis, artis), `adj3-bilden` (vōcis, celeris, mīlitis, ingentis). Abhilfe: Lernangabe in den `cue` („mōns, montis · Genitiv Plural“), auf der Seite und damit in der Selbsteinschätzung. Die übrigen Aufgaben nennen Lernangabe oder Bedeutung schon im Text oder brauchen sie nicht (Optionen sind Formen desselben Worts).

### Prüfungen der Musterseite (behoben)

- Lernenden-Prüfung: Treppe (Stamm alt-) und Regal (Stamm altiōr-) widersprachen sich → Text erklärt altiōr- als Stamm der übrigen Fälle wie rēg- bei rēx. „-um“ und „-ōrum“ uneinheitlich → ganze Formen altiōrum, altiōra. m. und f. gleich → im Text gesagt. Einstieg per Augenschein lösbar → Vorhersage longior. Zuordnen per Wortanfang lösbar → Ablenker longior. Choice ohne Gründe → mistakes je Item. tristium ohne Meldung → ergänzt. Übersetzungs-Feedback „mit Vergleich“ verwirrend → umformuliert. trīstis, clārus ohne Bedeutung → in die Wörterliste.
- Fachprüfung: „Alle drei haben denselben Stamm“ falsch bei -er (pulchrior/pulcherrimus) → „meist“. „Ab dem Genitiv ist das o lang“ falsch (altius) → „außer in altior und altius“. Merke altius nah an „nicht X, sondern Y“ → umformuliert. wahr/falsch nur Wiederholung → Fehlersuche komp-fehler.

### Prüfungen des ganzen Kapitels (behoben)

- Fachprüfung Seiten 2 und 3: „Bausteine bleiben“ und „tausche -us gegen -ē“ ohne Ausnahme → „meist“, Ausnahmen plūs, plūrimum. Merke verriet minus, maius, plūrium und per Analogie longius → Merke nennt nur Regeln. Fehlender Vokativ bei longius ergänzt. Triviale Übungen ersetzt: Formen-Bedeutungs-Zuordnung statt Tabelle abschreiben, minōribus statt Wiederholung von fortiōrēs, „mehrere Mädchen“ (plūrēs/plūra/plūs) statt plūs aquae, Deutung des Schilds celerius, quam-Satz statt wahr/falsch.
- Lernenden-Check Kapitel 4: Säle widersprüchlich („nächster/letzter Saal“) → ein Saal der Sieger (Eingang, Mitte, Ende). „aus Kapitel 3“ → Kapiteltitel. fortis einmal „stark“ → templa clāriōra. male, multum neu genannt, serva in die Wörterliste. melior stand nicht auf der Tafel → Frage umformuliert. „ohne Zusammenhang“ nach einem Satz → Satz gestrichen, „ziemlich schnell“ als Ablenker.
- Bleibt (Laufzeit): Zuordnen und Tabellen nennen nach falscher Antwort keinen Grund pro Eintrag (app-templates#262).

### Quellen

- Lernlandkarte Latein, https://lernapps.net/apps/map/latein.json, geöffnet 2026-12-13: Kompetenzen und `requires`.
- Wikipedia (de) „Lateinische Grammatik“, Abschnitte „Steigerung (Komparation)“ und Adverbien „Steigerung“, geöffnet 2026-12-13: Bildung, Deklination des Komparativs wie r-Stämme, Unregelmäßige. Nur Fakten.
- Wiktionary (en), Kopfzeilen `la-adj`/`la-adv`/`la-adj-comp`/`la-adj-sup`/`la-adv-sup` und Formentabellen, geöffnet 2026-12-13.

### Wiktionary-Prüfung (2026-12-13)

- Komparativ altior: altior, altius; altiōris, altiōrī, altiōrem, altiōre (selten altiōrī), Pl. altiōrēs, altiōrum, altiōribus, altiōra. Nom. Sg. -ior mit kurzem o (creator bestätigt). Ebenso melior/meliōris, maior/maiōris (ohne Strich auf a), peior (ohne Strich).
- Abl. Sg. des Komparativs: Regel -e; -ī kommt selten vor. Darum altiōrī nie als „falsch“ für den Ablativ ausgeben, in Schreibaufgaben beide gelten lassen oder den Ablativ meiden.
- plūs: Sg. nur Neutrum plūs, plūris; Pl. plūrēs, plūra, **Gen. Pl. plūrium** (Ausnahme zu -um). Darum nie „jeder Komparativ hat -um“.
- Superlative: altissimus (wie bonus), ācerrimus, celerrimus, pulcherrimus, miserrimus, facillimus, difficillimus, simillimus, dissimillimus, humillimus, gracillimus, optimus, pessimus, maximus, minimus, plūrimus; celer auch celerissimus (selten, nicht zeigen).
- Komparative: ācrior, celerior, pulchrior, miserior, facilior, fēlīcior, prudentior (Wiktionary ohne Strich, Positiv prūdēns), trīstior, ingentior, laetior, longior, clārior, fortior.
- Adverbien: celerius, celerrimē; fortius, fortissimē; facilius, facillimē; bene – melius – optimē; male – peius – pessimē; magnopere – magis – maximē; parum – minus – minimē; multum – plūs – plūrimum; saepe – saepius – saepissimē; diū – diūtius – diūtissimē.
- Wikipedia nennt paulum – minus – minimē; Wiktionary führt bei paulum keine Steigerung, bei parum aber minus, minimē. Ich folge dem creator und Wiktionary: parum.
- sapiēns: Kopfzeile nicht als la-adj gefunden (Seite listet es anders); sapientior nicht zeigen.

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
- [x] (skipped: Keine neue Art von Inhalt: Komparativ im vorhandenen Regal (k-mf, k-n), sonst Tabellen und Übungsmuster des Leitfadens) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja, der Zuschnitt mit drei Seiten passt, auch die Scheibe 0 (Regel 96 in Kap. 1–3) und die ehrlichen Funde (altiōre/altiōrī, plūrium, parum). Superlativ mehrdeutig: ohne Zusammenhang beide Übersetzungen akzeptieren. Adverb facillimē gehört zu den Sonderformen. Schilder: historische Angaben müssen stimmen, sonst als erfunden kennzeichnen. Go für Code mit Scheibe 0 und danach der Musterseite.

### Answers

- Umfang: „Inhalt: die 9-10-Kompetenzen der Lernlandkarte, die #529 zugeordnet sind (z. B. Komparation der Adjektive und Adverbien, falls zugeordnet). Zuschnitt am Checkpoint Plan vorschlagen.“ (creator)
- Karte: „Die Karte führt `komparation-adjektive` in 9-10, #533 braucht sie für den Ablativ des Vergleichs schon in 7-8 – das ist als Nachtrag zur Karte notiert; ändere die Karte nicht.“ (creator)
- Regeln und Eintrag: „Gemeinsame Regeln gelten weiter (Regel 96; Schulregel ‚v wie w‘). grades danach [6,7,8,9,10].“ (creator)
- Ablauf: „Branch `increment/9-10` von origin/main (0929e87) … erste Aufgabe `npx --no -- lernapps update`. Checkpoints wie gehabt. Merge macht der Mensch.“ (creator)
- Sonderfälle: „Umfang passt, mit diesen Korrekturen: -illimus: nicht ‚nur facilis, difficilis, similis‘ – das stimmt nicht. Es sind sechs: facilis, difficilis, similis, dissimilis, humilis, gracilis. Entweder alle sechs nennen oder ‚u. a.‘ sagen (Regel: Ausnahmen nie mit ‚nur/alle‘ falsch begrenzen).“ (creator)
- Unregelmäßig: „bonus – melior – optimus, malus – peior – pessimus, magnus – maior – maximus, parvus – minor – minimus, multus – plūs – plūrimus (plūs im Sg. als Substantiv mit Genitiv: plūs pecūniae; Pl. plūrēs, plūra). Adverbien: bene – melius – optimē, male – peius – pessimē, magnopere – magis – maximē, parum – minus – minimē, multum – plūs – plūrimum.“ (creator)
- Stolpersteine: „Der Komparativ geht nach der konsonantischen 3. Deklination (Abl. Sg. -e, Gen. Pl. -um, Nom./Akk. Pl. n. -a), nicht nach den i-Stämmen; der Superlativ nach a/o. Das Adverb im Komparativ ist gleich dem Neutrum Sg. (longius = ‚länger‘ als Adjektiv und als Adverb).“ (creator)
- Übersetzung: „quam = ‚als‘; Superlativ ohne Vergleich oft ‚sehr/äußerst‘ (Elativ); Komparativ ohne Vergleich oft ‚ziemlich/zu‘. Den Ablativ des Vergleichs nicht erklären, aber in einem Satz mit Link auf #533 (https://rdmueller.github.io/latein-faelle/) nennen.“ (creator)
- Makrons: „bei -iōr- (-iōris, -iōrem …) prüfen; im Nom. Sg. altior ist das o kurz.“ (creator)
- Musterseite: „Ja, die Seiten 2 und 3 dürfen diesem Muster folgen. Scheibe 0 und die Korrekturen (‚meist‘, ‚außer in altior und altius‘, rēg-/rēx als Vergleich) sind gut. Bildautor ‚Ralf D. Müller‘: einverstanden. via longissima: Achte darauf, dass das Makron die Lesart festlegt (longissima Nom. ↔ longissimā Abl.). Steht die Form ohne Makron, nenne beide Fälle.“ (creator)
- Regeln 97–99: „Ein Fachbegriff steht in Regeln, Meldungen und Aufgaben zuerst deutsch, der Fachbegriff in Klammern … Ein Beispiel darf eine Regel nicht vereinfacht aussehen lassen … Wo es zwei gültige Konventionen gibt, stehen sie optisch getrennt: zuerst die der App als klare Antwort, dann die andere.“ Dazu: „‚Vergleichsstufe (Komparativ)‘ passt besser als mein Beispiel; nimm es. Die Fallnamen bleiben wie bisher. Regel 97 gilt für Fachbegriffe, die Lernende neu antreffen.“ (creator)
- Regel 96: „Aufgaben der Selbsteinschätzung müssen ohne den Wortblock, die Glossen und die Übersetzung der jeweiligen Seite lösbar sein; wer sie lösen soll, hat die Seite nicht vor sich. Prüfe deine Selbsteinschätzung darauf.“ Dazu: „Neu durch tooling 0.26.2 ist auch die Regel `exercise-needs-the-page` – bitte einhalten. Go für den Plan.“ (creator)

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
- [x] (skipped: Keine neue Komponente und keine neue interaktive Übung: Regal und Muster wie bisher) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Go für Code mit Scheibe 0 und danach der Musterseite.

### Content method

**Gleich wie Kapitel 1–3:** Seitenaufbau `einstieg` (Museumsschild + Aufgabe) → `erklaerung` → `merke` → `woerter` → `uebung` (5–6 Übungen, Arten wechseln) → `rueckblick`. Muster: Form bilden, Form wählen (KNG), alle Möglichkeiten, Zuordnen, wahr/falsch, Formentabelle. Exercise-Präfixe: `komp-` (Seite 1), `unreg-` (Seite 2), `komp-adv-` (Seite 3).

- **Scheibe 0:** cue „mōns, montis · Genitiv Plural“. Nur `cue`, Ziel und mistakes bleiben.
- **Seite 1 `komparation-adjektive`:**
  - Regal mit Wort altior: stamm `altiōr`, Varianten m. und f. in `k-mf` (Nominativ altior), n. in `k-n` (Nominativ altius); `zeigen: [k-mf, k-n]` plus a, o für Nachbarn (guess). Lernhandlung: Die Lernenden drehen Fall und Genus und sehen, dass der Komparativ dieselben Endungen hat wie rēx/nōmen, nicht die der i-Stämme. Das Regal erklärt den Stolperstein Abl. -e, Gen. Pl. -um, n. Pl. -a durch Anschauung.
  - Bild `treppe-steigerung.svg`: drei Stufen altus → altior → altissimus mit Bausteinen Stamm + -ior / -issimus. Lernhandlung: Die Lernenden lesen ab, dass alle drei Stufen denselben Stamm haben und nur der Baustein wechselt; Farben und Linien wie im Regal (Stamm voll, Endung gestrichelt).
  - Tabellen: Superlativ altissimus „wie bonus“ (eine Zeile pro Fall reicht nicht: ganze Tabelle Sg. und Pl. ist zu lang, darum nur Nom. Sg. der drei Genera und der Hinweis „wie bonus“); Sonderformen -errimus (ācer, celer, pulcher, miser) und -illimus (alle sechs).
  - Übersetzung: quam = als; Superlativ ohne Zusammenhang „sehr hoch“ oder „der höchste“ (beide gelten); Komparativ ohne Vergleich „ziemlich/zu“. Ablativ des Vergleichs: ein Satz mit Link auf latein-faelle.
- **Seite 2 `unregelmaessige-steigerung`:** Tabelle der fünf, Brücke gut – besser – am besten; plūs pecūniae, plūrēs, plūra, Gen. Pl. plūrium. Kein Regal (Formen nur gelernt); Komparative maior, melior laufen wie altior (Verweis auf Seite 1).
- **Seite 3 `komparation-adverbien`:** Bausteintabelle wie in Kapitel 3: Positiv (aus Kapitel 3) → Komparativ = Neutrum (-ius) → Superlativ -issimē/-errimē/-illimē (facillimē); Unregelmäßige nach creator. Kein Regal: Adverbien werden nicht dekliniert.
- **Schilder:** ausgedachte Schilder im Dachgeschoss „Saal der Sieger“, Caption sagt „ausgedachtes Schild“; keine Nachahmung echter Inschriften (kein Iuppiter Optimus Maximus, kein Kaisertitel). Seite 1 altior (zwei Säulen), Seite 2 optimus (Siegertafel eines Wettlaufs), Seite 3 celerius (Läufer-Relief).
- **Übersetzungsaufgaben:** Superlativ ohne Zusammenhang: beide Lesarten richtig; eindeutig nur mit Zusammenhang („von allen Bergen“).
- **Voraussetzungen:** adjektive-dritte-deklination und adverbien-bilden (Kapitel 3, in der App, Link im Einstieg); keine Wiederholungsseite.
- **Selbsteinschätzung Kapitel 4:** je Seite zwei Aufgaben, jede nennt die Lernangabe im Text (Regel 96).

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
- [x] Scheibe 0, Regel 96: Lernangabe in die cue der acht Schreibaufgaben a-, o-, dritte-, adj-, u-, e-, i-, adj3-bilden (Kapitel 1–3). Selbst, kein Sub-Agent. Check, Commit.
- [x] Scheibe 1 (Musterseite), komparation-adjektive: Kapitel steigern-und-vergleichen anlegen, Seite komparation-adjektive mit Regal (altior in k-mf/k-n), Treppe-Bild, Schild altior, Übungen. Selbst, kein Sub-Agent (teilt Regal, app.yaml, chapter.yaml). Check, Commit.
- [x] Scheibe 2, komparation-adjektive: Seite unregelmaessige-steigerung (bonus … multus, plūs). Selbst, kein Sub-Agent. Check, Commit.
- [x] Regeln 97–99 auf den Seiten der Kapitel 1–3 prüfen und anwenden (Fachbegriffe deutsch zuerst, zweites Beispiel, zwei Konventionen getrennt)
- [x] Scheibe 3, komparation-adverbien: Seite komparation-adverbien (-ius, -issimē, -errimē, facillimē, Unregelmäßige). Selbst, kein Sub-Agent. Check, Commit.
- [x] Scheibe 4: Selbsteinschätzung Kapitel 4 nach Regel 96, Rückblick des Kapitels. Selbst. Check, Commit.
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Ja, die Seiten 2 und 3 dürfen diesem Muster folgen.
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
- [ ] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->

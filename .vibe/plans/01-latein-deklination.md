---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Plan: latein-deklination, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 6 bis 8 (Latein als 2. Fremdsprache, 1. und 2. Lernjahr) zerlegen lateinische Nomen in Stamm und Endung, lesen an der Endung Fall (Kasus), Zahl (Numerus) und Geschlecht (Genus) ab und bilden und bestimmen Nomen der a-, o- und 3. Deklination sowie Adjektive der a-/o-Deklination. Bild dafür ist ein Regal mit Deklinationsfächern, das von Kapitel zu Kapitel wächst.

## Key decisions

- Archetyp explainer: Lernende brauchen erst Erklärung und Bild (Regal, Stamm + Endung), dann Übungen; der Creator gibt explainer vor. quiz fällt weg, weil jede Seite erst erklären muss; interactive fällt weg, weil kein Spiel und kein Drill gefragt ist.
- Strang-App `latein/formenlehre`, erste Version nur Kapitel 1 (Stufe 5-6), spätere Kapitel als `increment/<stufe>` (creator).
- Ein Vue-Baustein „Regal“ mit drei Drehreglern (Kasus, Numerus, Genus): Kein eingebauter Block lässt Lernende eine Form einstellen und dabei sehen, dass der Stamm bleibt und nur die Endung wechselt. Er prüft nichts und verrät keine Lösung einer Übung derselben Seite (zeigt nur das Erklärwort); die Übungen sind eingebaute Blöcke. Tastatur: Regler sind Buttons mit Beschriftung („Fall: Dativ ▶“), Zustand per `aria-live`; bei 360 px kein seitliches Scrollen (nur aktives Fach + Nachbarn) (creator). Die Endungstabellen stehen einmal im Logikmodul; spätere Kapitel fügen dort neue Fächer an (guess).
- Genus-Regler: bei Nomen gesperrt, er zeigt das Genus aus dem Wörterbuch („steht fest, nicht raten“); erst bei den Adjektiven drehbar (guess).
- Sprache: nur Deutsch (creator).
- Geschichte: keine Figuren; ein Rundgang durch ein ausgedachtes Römermuseum, jede Seite beginnt an einem Ausstellungsstück mit lateinischem Schild (guess).
- Kasusreihenfolge Nom., Gen., Dat., Akk., Abl., Vok.; Deklinationstabellen bei 360 px als zwei Tabellen (Singular, Plural) (creator).
- Kein `scope`: die App hat keine `open-task` und folgt keinem Material des Creators (guess).
- Schreibaufgaben verlangen keine Makrons (`form: { accents: ok }`), der Aufgabentext sagt das (creator).

## Notes

### Strang und Kompetenzen

- Strang `latein/formenlehre` (map/latein.yaml, `explainerFocus: competency`, hier als Strang-App). Alle fünf Kompetenzen von Kapitel 1 sind Lücken (`practisedBy` leer).
- Kapitel 1 `stamm-und-endung` (5-6), Reihenfolge nach `place.step`:
  0. Wiederholung „Das brauchst du hier“ – `recap: [latein/wortarten]` (Schritt 1; geübt in latein-wortbaum, https://rdmueller.github.io/latein-wortbaum/). Laut Karte die einzige Voraussetzung von außen: `kasus-numerus-genus` braucht `wortarten`, alle anderen brauchen nur Kompetenzen dieses Kapitels.
  1. `kasus-numerus-genus` (Schritt 2, öffnet 89)
  2. `a-deklination` (Schritt 3, öffnet 50)
  3. `o-deklination` (Schritt 3, öffnet 50)
  4. `dritte-deklination` (Schritt 3, öffnet 14)
  5. `adjektive-a-o-deklination` (Schritt 4, öffnet 46; braucht a- und o-Deklination; nach der 3. Deklination, damit `rēx bonus` die KNG-Kongruenz ohne gleiche Endung zeigt)
- Später (nicht in Version 1): Kap. 2 `u-deklination`, `e-deklination`, `dritte-deklination-i-staemme`, `zahlwoerter`; Kap. 3 `adjektive-dritte-deklination`, `adverbien-bilden`; Kap. 4 `komparation-adjektive`, `komparation-adverbien`.

### Wie Lernende hinkommen und welche Fehlvorstellung das Feedback fängt

- `kasus-numerus-genus`: Sie fragen im deutschen Satz nach dem Fall (Wer? Wessen? Wem? Wen?) und sehen, dass Latein keinen Artikel hat: die Endung übernimmt seine Arbeit. Ablativ (Womit? Wodurch? Wann? Wo?) und Vokativ (Anrede) sind neu. Fehlvorstellung: „Das Genus erkennt man am Ding“ (das Wort hat ein Genus, nicht die Sache: templum n., deutsch der Tempel) und „ein Wort hat genau einen Fall“.
- `a-deklination`: Sie drehen am Regal puella durch alle Fälle und leiten die Endungen ab: Stamm puell- bleibt, Endung wechselt. Fehlvorstellungen: -ae ist nur Plural (auch Gen./Dat. Sg.); -a und -ā sind gleich (Nom. vs. Abl. Sg.); alle Wörter auf -a sind f. (agricola, nauta m.).
- `o-deklination`: Drei Wortgruppen (-us, -er, -um), ein Fach mit gleichen Endungen ab Gen. Sg. Vokativ domine, fīlī. Neutrumregel (Nom. = Akk., Pl. -a). Fehlvorstellungen: -um ist immer Neutrum (auch Akk. Sg. m.); -a ist immer a-Deklination (auch Nom./Akk. Pl. n.); -us ist immer m. (Bäume f.: fāgus); puer und ager verlieren beide das e (puer behält es, ager nicht: der Genitiv zeigt es).
- `dritte-deklination`: Der Nominativ verrät den Stamm nicht; erst der Genitiv zeigt ihn (rēx, rēgis → rēg-). Darum Nom. + Gen. + Genus zusammen lernen. Fehlvorstellungen: Genus aus der Endung raten (corpus n., nicht m.); -ēs nur Nominativ (auch Akk. und Vok. Pl.); -ibus nur Dativ.
- `adjektive-a-o-deklination`: Das Adjektiv richtet sich in Kasus, Numerus und Genus (KNG) nach dem Nomen; am Regal dreht der Genus-Regler jetzt mit. Fehlvorstellung: „gleiche Endung = passt zusammen“ (agricola bonus, rēx bonus passen; puella bonus nicht).
- Alle Seiten: „Bestimmen heißt alle Möglichkeiten nennen“: Mehrfachauswahl bei -ae, -ī, -īs, -um, -ō, -ēs, -ibus. Das Feedback nennt jeweils alle Möglichkeiten und wie Satz oder Adjektiv entscheidet, ohne Satzlehre (creator). Museumsschilder sind Rahmen, keine Pflichtlektüre (creator).

### Üben (Muster)

- Kinds of exercise wechseln von Seite zu Seite: Zuordnen (`matching`), Reihenfolge (`ordering`), Mehrfachauswahl für mehrdeutige Endungen, Formentabelle mit Lücken (`language-task` mode `table`), Form bilden aus Hinweis (mode `write` mit `cue`), Form wählen in einer Lücke (mode `choice`), wahr/falsch mit `hint` für Genusregeln.
- Kein Hören und Sprechen: Für Latein gibt es keine Stimmen; Aussprache steht als Text („c wie k, ae wie ai, v wie w“) vor dem Wortblock.

### Umfang

- Drin (Version 1): sechs Kasus einschließlich Vokativ, a-, o- (-us, -er, -um, Vokativ -e und -ī) und konsonantische 3. Deklination (m., f., n.), Adjektive auf -us, -a, -um und -er, -(e)ra, -(e)rum.
- Draußen: i-Stämme und Mischstämme (Kap. 2; darum nur Wörter mit Gen. Pl. -um, z. B. kein mare, urbs), u-/e-Deklination, Zahlwörter, Adverbien, Steigerung (spätere Kapitel); Pronomen (#530), Partizipien (#534), Kasusfunktionen im Satz (#533), römische Zahlzeichen (#540). Lokativ und Sonderformen (deus, -ābus, aquāī) bleiben weg.
- Wortschatz: ca. 45 Wörter, alle mit Makrons nach Wiktionary, jedes mit Bedeutung in einem Wortblock vor den Übungen.
- Sprache: Deutsch (Erklärungen), lateinische Beispiele.

### Prüfungen in Code (was behoben wurde)

- Musterseite, Lernenden-Check: Museum als Bild, Deklination/Fach/▶/Längenstrich erklärt, Regal nur offene Fächer + ein Vorschaufach, Pfeiltasten, Tipp verriet Endungen, Merke verriet wahr/falsch, mehr `mistakes`.
- Musterseite, Fachprüfung: Genusregel statt Slogan, „Stolpersteine“ statt „Fallen“, Längenstrich-Hinweis für Inschriften.
- Ganze App, Fachprüfung: Fach überall am Genitiv, „alle Möglichkeiten“ auch in Meldungen, -um auch Vokativ, Vokativ-Zeilen in Übungstabellen, Merke 3. Dekl. „nicht sicher“, Aussprache fēminae, purī statt prī, Adjektiv-Merke nur für bonus-Typ, Vokativ der -er-Adjektive.
- Ganze App, Lernenden-Check: Stamm-Tipps einheitlich (Genitiv), dōna-Einstieg mit Genitiv-Begründung, „Neutra“ erklärt, „Lernangabe“ statt „Lernform“ im Bild, Regal/Deklination schon auf Seite 1, Längenstrich-Satz nur noch zweimal, Säle gezählt, Rückverweise zwischen den Seiten, Geschlecht nicht mehr in den Hinweisen der Adjektiv-Wahlaufgabe, Plural-Tabelle der Adjektive passt in 360 px (nur Endungen).
- Bewusst gelassen: Zuordnen Fall↔Frage und Reihenfolge stehen auch im Regal darüber (Wiederholung zum Einprägen); Einstieg a-Deklination fragt vor der Erklärung (Teaser, vom Creator bestätigt); „Loslegen“ der Startseite und der Linktext der Recap-Seite kommen aus der Laufzeit.

### Quellen

- Lernlandkarte: map/latein.yaml in lernapps/apps (geklont) und https://lernapps.net/apps/map/latein.json (place, opens, practisedBy).
- Wiktionary (en), Kopfzeilen `la-noun`/`la-adj`, geöffnet am 2026-11-30: puer, fēmina, templum, puella, via, īnsula, silva, agricola (M), nauta (m, f), aqua, dominus, ager/agr-, dōnum, servus, amīcus, fīlius (Vok. fīlī), liber/libr- und līber, fāgus (f), oppidum, bellum, rēx/rēg-, mīles/mīlit-, lēx/lēg- (f), vōx (f), pater (m), māter (f), corpus, nōmen, homō/homin- (m), labor, mercātor, magister/magistr-, bonus, magnus, parvus, laetus, longus, pulcher/pulchr-, miser, amīca.
- Wikipedia (de) „Lateinische Grammatik“, Abschnitte Genus, Vokativ, Erste Deklination (nur Fakten, keine Sätze; CC BY-SA). Der Artikel „Lateinische Deklination“ antwortete mit einem Fehler: nicht geprüft.
- latein-wortbaum (live), Startseite: Begriffe Wortart und Lernangabe für die Wiederholungsseite.
- Kein Lehrplan nötig (Strang-App, Reihenfolge aus der Karte).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Ja – Recherche und Plan freigegeben. 1. Sprache: nur Deutsch. 2. Suchbegriffe: passen; ergänze „Latein Klasse 6“ und „Endungen bestimmen“. Regal-Baustein per Tastatur, aria-live, 360 px ohne seitliches Scrollen, verrät keine Lösung; mehrdeutige Endungen: Feedback nennt alle Möglichkeiten; Museum: Schilder sind Rahmen.

### Answers

- Goal: „Ich weiß, dass ein lateinisches Nomen aus Stamm und Endung besteht und die Endung Kasus, Numerus und Genus zeigt, und kann Nomen und Adjektive aller Deklinationen bestimmen.“ (creator, Leitidee aus #529)
- Learners: „Stufen 5-6, 7-8, 9-10 … Latein ist die 2. Fremdsprache am Gymnasium; eine Stufe ist ein Drittel des Lehrgangs (5-6 = 1. und 2. Lernjahr). Latein ist Reflexionssprache: keine Kommunikationssituationen.“ (creator)
- Model and focus: „Ein Regal mit Deklinationsfächern, in jedem Fach Zeilen für die Kasus. Der Stamm ist ein fester Baustein, die Endung ein austauschbarer Baustein. Drei Drehregler (Kasus, Numerus, Genus) stellen die Form ein. Das Regal wächst von Kapitel zu Kapitel um neue Fächer.“ (creator) Vorbild im Katalog: latein-wortbaum (guess).
- Hurdles: „Vokativ korrekt (domine, fīlī; sonst = Nominativ) … Genusregeln mit Ausnahmen ehrlich (agricola, nauta m.; Bäume f.). 3. Deklination: Nominativ + Genitiv zusammen lernen (rēx, rēgis), Genus nicht aus der Endung raten. Neutrumregel (Nom. = Akk., Pl. auf -a). KNG-Kongruenz bei Adjektiven (agricola bonus). Zweideutige Endungen (-ae, -ī, -īs, -um) gezielt üben: Formen bestimmen heißt alle Möglichkeiten nennen.“ (creator)
- Content: „Was du aus Issue, Karte und diesen Regeln ableiten kannst, entscheidest du selbst“ (creator); der Assistent schreibt die Inhalte aus Karte und Quellen, jedes Lemma mit Längen nach Wiktionary.
- Amount: „Erste Version = nur Kapitel 1 (5-6). Lege das Regal so an, dass spätere Kapitel daran anbauen können.“ (creator)
- Languages: „nur Deutsch.“ (creator)
- Look and feel: fixed by the archetype.
- Terms: Regal, Fach (Deklinationsfach), Stamm, Endung, Baustein, Drehregler; Fall (Kasus), Zahl (Numerus), Geschlecht (Genus) (creator: „deutsch mit lateinischem Namen in Klammern“).
- Finding the app: „passen; ergänze ‚Latein Klasse 6‘ und ‚Endungen bestimmen‘.“ (creator) → Latein Deklination, Kasus bestimmen, Endungen bestimmen, a-Deklination, o-Deklination, 3. Deklination, Adjektive KNG, Latein 1. Lernjahr, Latein Klasse 6.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja – Recherche und Plan freigegeben.

### Content method

**Aufbau.** Ein Kapitel `stamm-und-endung`, sechs Seiten (Wiederholung + 5 Kompetenzen, je eine Seite, Reihenfolge wie unter Notes). Abschnitts-IDs auf jeder Seite gleich: `einstieg`, `erklaerung`, `merke` (wo nötig), `woerter`, `uebung`, `rueckblick`. Titel sagen, was der Abschnitt auf der Seite tut.

**Der Regal-Baustein (Vue `Regal`, kein Übungsbaustein).** Er zeigt oben drei Drehregler (Fall (Kasus), Zahl (Numerus), Geschlecht (Genus)) als Knopfpaare ◀ ▶ mit Beschriftung, darunter die Form aus zwei Bausteinen (Stamm voll umrandet, Endung gestrichelt, dazu die Bestimmung als Satz), darunter das Regal: eine Spalte pro Fach, eine Zeile pro Fall in Schulbuchreihenfolge, die Zeile des gewählten Falls markiert (Farbe + Pfeil). Lernhandlung: Sie drehen am Kasus-Regler und sehen, dass der Stamm stehen bleibt und nur die Endung wechselt; am Numerus-Regler schalten sie das Regal auf Plural; der Genus-Regler ist bei Nomen gesperrt und zeigt das Genus aus dem Wörterbuch, auf der Adjektivseite dreht er mit und wechselt das Fach (bonus o-Fach, bona a-Fach, bonum o-Fach Neutrum). Startzustand: Nominativ Singular. Leere Fächer stehen grau mit „kommt später“: so wächst das Regal von Seite zu Seite und später von Kapitel zu Kapitel. Die Endungen stehen einmal in `src/data/faecher.yaml` (ein Datensatz pro Fach und Genus, mit Endungen Sg./Pl.); spätere Kapitel fügen dort Fächer an (u, e, i-Stämme, 3. Dekl. Adjektive). `nojs`: die beiden Tabellen Singular/Plural der Seite als Text. Er prüft nichts; jede Seite hat zusätzlich eingebaute Übungen. Warum kein Block: Kein Block lässt Lernende eine Form einstellen und dabei den festen Stamm und die wechselnde Endung sehen.

**Bilder.** Seite 1 (`kasus-numerus-genus`) zeigt den Baustein mit leeren Fächern und den Fragen der Fälle (Wer? Wessen? Wem? Wen? Womit/Wodurch? Anrede). Jede weitere Seite öffnet ein Fach. Keine weiteren Bilder nötig; eine SVG-Übersicht „Dein Regal nach Kapitel 1“ im Rückblick der letzten Seite (selbst gezeichnet, Schrift ≥ 24 bei 640 px, unten rechts frei).

**Muster (aus lernapps-exercise-patterns, Fremdsprachen).**
- Formentabelle: `language-task` mode `table`, `form: { accents: ok }`, Singular und Plural getrennt; Beispiel: silva, Akk. Pl. `[silvās]`.
- Form bilden: mode `write` mit `cue` („īnsula · Akk. Pl.“ → īnsulās), `mistakes` für Endung aus dem falschen Fach (īnsulōs), Nominativ statt Akkusativ.
- Form wählen: mode `choice` in einer Lücke („nauta [laetus]“, distractors laeta, laetum).
- Alle Möglichkeiten: `multiple-choice` („Bestimme viae: kreuze alle Möglichkeiten an“); jede Option mit `info` und Regel.
- Zuordnen: `matching` (Form ↔ Bestimmung, Nom. ↔ Gen. in der 3. Dekl., Fall ↔ Frage); rechte Seite ≤ 35 Zeichen.
- Reihenfolge: `ordering` (die sechs Fälle).
- Wahr/falsch mit `hint` für Genusregeln (agricola, fāgus, corpus).
- Keine `open-task` (dann kein `scope` nötig), kein `generated` (Formen sind keine Zahlen; Mehrdeutigkeit lässt sich mit `choice` nicht abbilden).

**Pro Seite (Einstieg · Wechsel · Belohnung · Geschichte; Übungen leicht → schwer).**
0. `das-brauchst-du` (recap latein/wortarten): Text „Kannst du das schon? Ich kann die Wortarten … unterscheiden“, Lernangaben eines Nomens (Wort, Genitiv, Genus) und eines Adjektivs (drei Endungen); 1 Übung (single-choice: Welche Lernangabe gehört zu einem Nomen?). Geschichte: Eingang des Römermuseums.
1. `kasus-numerus-genus`: Einstieg deutscher Satz zu einem Ausstellungsstück, „Wem?“ fragen → Fall. Erklärung Fall/Zahl/Geschlecht, sechs Fälle mit Fragen, Latein ohne Artikel, Stamm + Endung am Baustein (leere Fächer). Wörter: puer, fēmina, templum (+ Aussprache). Übungen: matching Fall ↔ Frage; ordering sechs Fälle; single-choice Fall im deutschen Satz; true-false „Das Geschlecht steckt in der Sache“ (templum n., der Tempel); multiple-choice Stamm|Endung trennen. Belohnung: „Du kennst die sechs Zeilen jedes Fachs.“ Weiter: das a-Fach.
2. `a-deklination`: Einstieg Mosaik-Schild „puellae“, wie viele? (nicht sicher). Erklärung puella am Baustein, Tabellen Sg./Pl.; Merke: -ae vierfach, -a/-ā, agricola/nauta m. Wörter: via, īnsula, silva, aqua, agricola, nauta. Übungen: matching Form ↔ Bestimmung; table silva; multiple-choice viae/aquīs alle Möglichkeiten; write cue īnsula/nauta; true-false agricola f.? Belohnung: a-Fach voll. Weiter: o-Fach.
3. `o-deklination`: Einstieg Schild „dōna“ an einer Vitrine mit Geschenken: a-Deklination? (nein, Neutrum Pl.). Erklärung dominus, ager, dōnum am Baustein; Vokativ domine, fīlius → fīlī; Neutrumregel; puer behält e, ager nicht (Genitiv zeigt es). Wörter: servus, amīcus, magister, puer, oppidum, bellum, templum, fāgus. Übungen: choice Lücken; table oppidum; multiple-choice -ī/-um alle Möglichkeiten; write cue (magister Gen. Sg. → magistrī, amīcus Vok. → amīce); true-false fāgus (Bäume f.). Belohnung: zwei Fächer voll. Weiter: 3. Fach.
4. `dritte-deklination`: Einstieg Statue mit Schild „rēx“ und Inschrift „rēgis“: Ist das dasselbe Wort? Erklärung: Stamm aus dem Genitiv, rēx/rēgis, nōmen/nōminis (Neutrumregel wieder), Endungen; Merke: Nom.+Gen.+Genus lernen, Genus nicht raten. Wörter: mīles, lēx, vōx, pater, māter, corpus, homō, mercātor. Übungen: matching Nom. ↔ Gen.; write Stamm aus dem Genitiv; table pater; multiple-choice -ēs/-ibus; true-false corpus m.?; write cue vōx Abl. Sg. Belohnung: drei Fächer. Weiter: Adjektive.
5. `adjektive-a-o-deklination`: Einstieg Schild „agricola bonus“ – passt bonus zu agricola? Erklärung bonus/bona/bonum, Genus-Regler dreht jetzt mit; KNG; rēx bonus; pulcher, pulchra, pulchrum (e fällt weg) vs. miser, misera, miserum. Wörter: magnus, parvus, laetus, longus, pulcher, miser (+ Nomen der Seiten 2–4). Übungen: choice Lücken nach KNG; matching Nomen ↔ Adjektiv; multiple-choice welche Paare passen; write cue „silva · magnus · Abl. Pl.“ → silvīs magnīs; true-false gleiche Endung. Rückblick des Kapitels: Bild „Dein Regal nach Kapitel 1“, was noch fehlt (Ausblick Kap. 2).

**Wortschatz.** Erklärwörter je Seite ≠ Übungswörter derselben Seite; jedes Wort vorher im Wortblock mit Bedeutung, Genitiv und Genus (`forms`, `gender`). Aussprachehinweise als Text vor dem Block. Bedeutungen: eine pro Wort, in der ganzen App gleich.

**Später ein Kapitel anfügen.** Neuer Ordner `src/<kapitel>/`, neue Datensätze in `src/data/faecher.yaml` (ein Fach je Deklination und Genus), auf den neuen Seiten der Baustein mit den zusätzlichen Fach-IDs. Seiten bleiben eine Kompetenz je Seite; Recap nur für Voraussetzungen außerhalb der App.

**Was die App nicht kann.** Kein Hören/Sprechen (keine Stimme für Latein); Schreibaufgaben prüfen nur Listen richtiger Antworten; der Regal-Baustein prüft nichts.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite: Regal-Baustein (src/components/Regal.vue/.ts/.test.ts, Daten src/data/faecher.yaml) und Seite stamm-und-endung/a-deklination komplett: Einstieg, Erklärung mit Regal (puella), Merke, Wörter, 5 Übungen, Rückblick
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite a-Deklination + Regal: Ja, freigegeben – die übrigen Seiten nach diesem Muster.
- [x] Seite stamm-und-endung/das-brauchst-du: Wiederholung latein/wortarten (Lernangabe von Nomen und Adjektiv), 1 Übung
- [x] Seite stamm-und-endung/kasus-numerus-genus: sechs Fälle mit Fragen, Stamm und Endung, Regal mit leeren Fächern, 5 Übungen
- [x] Seite stamm-und-endung/o-deklination: dominus, ager, dōnum am Regal, Vokativ, Neutrumregel, 5 Übungen
- [x] Seite stamm-und-endung/dritte-deklination: Stamm aus dem Genitiv (rēx, rēgis; nōmen, nōminis), Genus lernen, 5 Übungen
- [x] Seite stamm-und-endung/adjektive-a-o-deklination: bonus, bona, bonum mit Genus-Regler, KNG, pulcher/miser, Rückblick-Bild des Regals nach Kapitel 1, 5 Übungen
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Der Merge liegt jetzt beim Menschen (Squash).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Der Deklinationsbaukasten: Nomen und Adjektive"
subject: latein
strand: latein/formenlehre
grades: [6, 7, 8]
summary: >-
  Ein lateinisches Nomen besteht aus festem Stamm und austauschbarer Endung. In einem Regal mit Fächern stellst du
  mit drei Drehreglern Fall, Zahl und Geschlecht ein, bildest und bestimmst Nomen der a-, o- und 3. Deklination und
  stellst Adjektive nach der KNG-Regel dazu. Für Latein als zweite Fremdsprache, erstes und zweites Lernjahr.
url: https://rdmueller.github.io/latein-deklination/
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
keywords:
  - Latein Deklination
  - Kasus bestimmen
  - Endungen bestimmen
  - a-Deklination
  - o-Deklination
  - 3. Deklination
  - Adjektive KNG
  - Latein 1. Lernjahr
  - Latein Klasse 6
source: https://github.com/rdmueller/latein-deklination
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Recherche + Plan bestätigt, Musterseite bestätigt, veröffentlicht (PR #1 vom Menschen gemergt als Merge-Commit 97e2ea1, Pages-Lauf grün, https://rdmueller.github.io/latein-deklination/ antwortet). Listing-PR nicht durch mich (lernapps/apps gesperrt, macht der Creator).

### Creator turns after the plan

2: (1) Freigabe der Musterseite mit Hinweisen für o-Fach, 3. Dekl., Adjektive; (2) Bestätigung des Checkpoints Veröffentlichen, Merge durch den Menschen. Dazu eine Vorwarnung zum plan-file-Check (trat nicht auf).

### Where I had to guess

- Geschichte als Museumsrundgang ohne Figuren (bestätigt).
- Regal als einziger Vue-Baustein, Genus-Regler bei Nomen gesperrt (bestätigt).
- Kein `scope` (keine open-task).
- Selbsteinschätzung: je Seite eine „alle Möglichkeiten“-Aufgabe und eine Schreibaufgabe.
- Merke-Beispiele neu gewählt und in Wiktionary geprüft: poēta, mūrus, niger, tener; Recap-Wörter rosa, altus, laudāre, lūna, clārus.
- Pages-Einstellung nicht über die API prüfbar (Proxy), nur über die Vorschau.
- Veröffentlicht als Merge-Commit statt Squash (Entscheidung des Menschen beim Merge).
- Plan-Abschluss auf main: Push auf main ist mir untersagt; der Plan liegt auf work, Weg nach main klärt der Creator.

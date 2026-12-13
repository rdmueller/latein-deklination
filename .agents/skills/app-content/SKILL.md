---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

- Latein als 2. Fremdsprache am Gymnasium. Stufe 5-6 der Lernlandkarte = 1. und 2. Lernjahr (meist Klasse 6 und 7),
  7-8 = 3./4. Lernjahr, 9-10 = 5./6. Lernjahr. Katalog: `grades: [6, 7, 8, 9, 10]`.
- Orientierung: die Lernlandkarte `map/latein.yaml` in lernapps/apps, Strang `latein/formenlehre`. Kein Lehrplan
  nötig; die Reihenfolge kommt aus `requires` der Karte.
- Latein ist Reflexionssprache: keine Kommunikationssituationen, kein Hören/Sprechen (keine Stimme für Latein).

## Competencies

Strand-App `latein/formenlehre`. Version 1 = Kapitel 1 (Stufe 5-6); Inkrement 7-8 = Kapitel 2 und 3; Inkrement
9-10 = Kapitel 4. Spätere Kapitel kommen als `increment/<stufe>`.

Kapitel `stamm-und-endung` (Stufe 5-6), Seiten in `src/stamm-und-endung/`:

| Datei | `competencies` / `recap` | Ich kann … |
|---|---|---|
| `das-brauchst-du.yaml` | `recap: [latein/wortarten]` | die Wortarten Substantiv, Adjektiv, Verb, Pronomen, Adverb, Präposition und Konjunktion unterscheiden. |
| `kasus-numerus-genus.yaml` | `kasus-numerus-genus` | bei einem Nomen Kasus, Numerus und Genus bestimmen und die sechs lateinischen Kasus nennen. |
| `a-deklination.yaml` | `a-deklination` | Substantive der a-Deklination in allen Kasus bilden und bestimmen. |
| `o-deklination.yaml` | `o-deklination` | Substantive der o-Deklination auf -us, -er und -um in allen Kasus bilden und bestimmen. |
| `dritte-deklination.yaml` | `dritte-deklination` | Substantive der 3. Deklination bilden und bestimmen und dabei Nominativ und Stamm zusammen lernen. |
| `adjektive-a-o-deklination.yaml` | `adjektive-a-o-deklination` | Adjektive der a- und o-Deklination wie bonus, bona, bonum bilden und dem passenden Substantiv zuordnen. |

Exercise ids: `<präfix>-<kurzname>`. Präfixe: `wiederholung-`, `knf-`, `a-dekl-`, `o-dekl-`, `dritte-`, `adj-`.
Jede Seite hat eine Einstiegsaufgabe (`<präfix>-einstieg`, nicht auf der Recap-Seite) und fünf bis sechs Übungen
in `uebung`, z. B. a-Deklination: `a-dekl-zuordnen` (matching), `a-dekl-tabelle` (table), `a-dekl-alle`
(multiple-choice), `a-dekl-bilden` (write), `a-dekl-genus` (true-false).

Kapitel `neue-faecher` „Neue Fächer im Regal“ (Stufe 7-8), Seiten in `src/neue-faecher/`:

| Datei | `competencies` | Ich kann … |
|---|---|---|
| `u-deklination.yaml` | `u-deklination` | Substantive der u-Deklination wie portus und manus bilden und bestimmen. |
| `e-deklination.yaml` | `e-deklination` | Substantive der e-Deklination wie res und dies bilden und bestimmen. |
| `dritte-deklination-i-staemme.yaml` | `dritte-deklination-i-staemme` | die Besonderheiten der i-Stämme und Mischstämme der 3. Deklination erkennen, zum Beispiel mare, mari und urbs, urbium. |
| `zahlwoerter.yaml` | `zahlwoerter` | die lateinischen Grundzahlen bis zehn und die häufigsten Ordnungszahlen erkennen und unus, duo, tres deklinieren. |

Kapitel `adjektive-und-adverbien` „Adjektive der 3. Deklination und Adverbien“ (Stufe 7-8), Seiten in
`src/adjektive-und-adverbien/`:

| Datei | `competencies` | Ich kann … |
|---|---|---|
| `adjektive-dritte-deklination.yaml` | `adjektive-dritte-deklination` | ein-, zwei- und dreiendige Adjektive der 3. Deklination wie felix, fortis und acer bilden und bestimmen. |
| `adverbien-bilden.yaml` | `adverbien-bilden` | Adverbien aus Adjektiven bilden, zum Beispiel laete aus laetus und fortiter aus fortis. |

Präfixe der Exercise ids im Inkrement: `u-dekl-`, `e-dekl-`, `i-`, `zahl-`, `adj3-`, `adv-`.

Kapitel `steigern-und-vergleichen` „Steigern und vergleichen“ (Stufe 9-10), Seiten in `src/steigern-und-vergleichen/`:

| Datei | `competencies` | Ich kann … |
|---|---|---|
| `komparation-adjektive.yaml` | `komparation-adjektive` | Komparativ und Superlativ von Adjektiven bilden und erkennen, auch bei unregelmäßigen wie bonus, melior, optimus. (Teil 1: regelmäßig, -rimus, -limus, Übersetzung) |
| `unregelmaessige-steigerung.yaml` | `komparation-adjektive` | (Teil 2: bonus, malus, magnus, parvus, multus; plūs) |
| `komparation-adverbien.yaml` | `komparation-adverbien` | gesteigerte Adverbien bilden und erkennen, zum Beispiel celerius und celerrime. |

Präfixe: `komp-`, `unreg-`, `komp-adv-`. Damit ist der Nominalteil des Strangs formenlehre gebaut. Nicht in dieser App: Pronomen (#530), Partizipien (#534), Kasusfunktionen im Satz (#533),
römische Zahlzeichen (#540).

## Content structure

- Jede Seite: Abschnitte mit festen ids in dieser Reihenfolge: `einstieg` (Museumsschild + erste leichte Aufgabe),
  `erklaerung` (Regal-Baustein, dann Tabellen Singular und Plural getrennt), `merke` (nur wo nötig: Fallen,
  Ausnahmen), `woerter` (Aussprachehinweis als Text, dann `vocabulary` „Wörter für die Übungen“), `uebung`
  (mind. 5 Übungen, leicht → schwer, wechselnde Arten), `rueckblick` (was du jetzt kannst, was als Nächstes kommt).
  Recap-Seite: nur Text und eine Übung.
- Seitenziel steht im ersten Absatz von `einstieg` („Nach dieser Seite kannst du …“).
- Länge: höchstens 350 Wörter Erklärtext und 350 Wörter in Aufgaben/Feedback pro Seite.
- Geschichte: ein Rundgang durch ein ausgedachtes Römermuseum, keine Figuren. Jede Seite beginnt an einem
  Ausstellungsstück mit lateinischem Schild (Mosaik, Vitrine, Statue, Grabstein). Die Schilder sind Rahmen, keine
  Pflichtlektüre.
- Das Regal wächst: Seite 1 leere Fächer, Seite 2 a-Fach, Seite 3 o-Fach, Seite 4 3. Fach, Seite 5 Genus-Regler
  aktiv; Rückblick der Seite 5 zeigt das ganze Regal nach Kapitel 1. Kapitel 2 öffnet u-Fach, e-Fach, Mischstämme
  und Neutra auf -e/-al/-ar; Kapitel 3 die Adjektive der 3. Deklination (Genus-Regler fortis/forte). Zahlwörter und
  Adverbien haben kein Regal (eigene Formen bzw. keine Deklination); dort Tabellen, Zahlenstrahl, Bausteintabelle.
- Geschichte im Inkrement: das Obergeschoss des Museums, je Seite ein Saal (Hafenmodell portus/portūs,
  Kalenderstein diēs, Stadtmodell urbs/urbium, Rechenbrett trēs, Siegerkranz mīles fortis, Wagenrennen celeriter).
  Kapitel 4: der Saal der Sieger unter dem Dach (Säulen altior, Siegertafel optimus, Läufer-Relief celerius). Die
  Schilder sind als „ausgedachtes Schild“ beschriftet und ahmen keine echte Inschrift nach (creator).
- Kapitel 4: Die Vergleichsstufe (Komparativ) steht im Regal als Wort `altior` mit Stamm `altiōr` in `k-mf`
  (m., f.) und `k-n` (n.); daneben liegen die i-Stamm-Fächer (-um gegen -ium). Höchststufe, Unregelmäßige und
  Adverbien in Tabellen; Treppe `treppe-steigerung.svg` (alt+us/ior/issimus). Steigerungstabellen mit Kopf
  „Grund­stufe, Vergleichs­stufe, Höchst­stufe“ (weiches Trennzeichen, sonst zu breit bei 360 px), die lateinischen
  Namen in der Caption.
  Jede Seite nennt im Einstieg die Seite oder das Kapitel, auf dem sie aufbaut, und löst im Rückblick ihr Schild auf.

## Terminology

- Anrede: du. Kurze Sätze, Klasse 6.
- Fachwörter deutsch mit lateinischem Namen in Klammern beim ersten Vorkommen auf jeder Seite: Fall (Kasus),
  Zahl (Numerus), Geschlecht (Genus), Nominativ, Genitiv, Dativ, Akkusativ, Ablativ, Vokativ (Anredefall).
  Abkürzungen nach Einführung: Nom., Gen., Dat., Akk., Abl., Vok., Sg., Pl., m., f., n.
- Bildwörter (immer gleich): Regal, Fach (a-Fach, o-Fach, 3. Fach), Zeile (= ein Fall), Stamm (fester Baustein),
  Endung (austauschbarer Baustein), Drehregler, Lernangabe (Wort, Genitiv, Genus).
- Kasusreihenfolge immer Nom., Gen., Dat., Akk., Abl., Vok. (deutsche Schulbücher).
- Makrons auf allen lateinischen Wörtern (nach Wiktionary): Abl. Sg. -ā, -ō; Dat./Abl. Pl. -īs; Akk. Pl. -ās, -ōs,
  -ēs; Gen. Pl. -ārum, -ōrum, -um. Schreibaufgaben mit `form: { accents: ok }`, der Aufgabentext sagt:
  „Längenstriche musst du nicht schreiben.“
- Aussprache restituiert: c/ch = k, ae = ai, v = w; als Text vor dem Wortblock, nie im `note`.
- Namen im deutschen Text deutsch; Latein nur, wo Latein gezeigt wird.
- „Bestimmen“ heißt: alle Möglichkeiten nennen (Fall, Zahl, Geschlecht).
- Regel 97: Fachbegriffe in Regeln, Meldungen und Aufgaben zuerst deutsch, der Fachbegriff in Klammern:
  Grundstufe (Positiv), Vergleichsstufe (Komparativ), Höchststufe (Superlativ), Höchststufe ohne Vergleich (Elativ).
  Die Fallnamen (Nominativ …) bleiben wie in Kapitel 1 eingeführt.
- Regel 98: Zeigt das einzige Beispiel einen Sonderfall, kommt ein zweites dazu, das die Regel allgemein zeigt.
- Regel 99: Zwei gültige Formen (altiōre/altiōrī, miserē/miseriter) optisch getrennt: zuerst die Form der App als
  klare Antwort, dann in eigenem Satz die andere; nie gemischt in einer Tabelle.
- Jedes lateinische Wort hat in der ganzen App genau eine Bedeutung (siehe Wortliste unter Exercise patterns).

## Exercise patterns

Übungsfelder ohne Markdown. Richtige Option an wechselnden Positionen (die Laufzeit mischt nicht). Jede falsche
Antwort nennt die Regel. Übungswörter einer Seite ≠ Erklärwörter derselben Seite.

- Formentabelle: `language-task`, `mode: table`, `languages: { source: de, target: la }`, `form: { accents: ok }`,
  eine Tabelle Singular oder Plural, Spalten [Fall, Form]. Beispiel `a-deklination.yaml`, `a-dekl-tabelle`.
- Form bilden: `language-task` `mode: write` mit `cue` samt Lernangabe („īnsula, īnsulae · Akkusativ Plural“; Regel 96); die Lernangabe darf die Lösung nicht schon enthalten (kein „puer, puerī · Genitiv Singular“), `form: { accents: ok }`, je Item 1–3
  `mistakes` (Endung aus dem falschen Fach, falscher Fall). Beispiel `a-dekl-bilden`.
- Form wählen: `language-task` `mode: choice` mit `distractors` (KNG-Lücken auf der Adjektivseite).
- Alle Möglichkeiten: `multiple-choice` „Kreuze alle Möglichkeiten an“; jede Option mit `info`, das die Regel nennt;
  `explanation` nennt alle Möglichkeiten und was im Satz entscheidet (ohne Satzlehre). Beispiel `a-dekl-alle`.
- Zuordnen: `matching`, rechte Seite ≤ 35 Zeichen (Form ↔ Bestimmung, Fall ↔ Frage, Nom. ↔ Gen.).
- Reihenfolge: `ordering` (sechs Fälle).
- Genusregeln: `true-false` mit `hint` (agricola/nauta m., fāgus f., corpus n.).
- Keine `open-task`, kein `generated`, kein `scope`.

Wortliste (Bedeutung, Lernangabe) — Erklärwörter (E) und Übungswörter (Ü) pro Seite:
- das-brauchst-du: rosa, rosae f. Rose; altus, alta, altum hoch; laudāre loben; lūna, lūnae f. Mond; clārus,
  clāra, clārum hell.
- kasus-numerus-genus: E amīcus/amīca, dōnum, rosa (nur gezeigt), Ü puer, puerī m. Junge; fēmina, fēminae f. Frau;
  templum, templī n. Tempel.
- a-deklination: E puella, puellae f. Mädchen; Ü via, viae f. Weg, Straße; īnsula, īnsulae f. Insel; silva, silvae
  f. Wald; aqua, aquae f. Wasser; agricola, agricolae m. Bauer; nauta, nautae m. Seemann.
- o-deklination: E dominus, dominī m. Herr; ager, agrī m. Feld, Acker; dōnum, dōnī n. Geschenk; fīlius, fīliī m.
  Sohn; Ü servus, servī m. Sklave; amīcus, amīcī m. Freund; magister, magistrī m. Lehrer; oppidum, oppidī n.
  Stadt; bellum, bellī n. Krieg; fāgus, fāgī f. Buche (+ puer, templum aus Seite 1).
- dritte-deklination: E rēx, rēgis m. König; nōmen, nōminis n. Name; Ü mīles, mīlitis m. Soldat; lēx, lēgis f.
  Gesetz; vōx, vōcis f. Stimme; pater, patris m. Vater; māter, mātris f. Mutter; corpus, corporis n. Körper;
  homō, hominis m. Mensch; mercātor, mercātōris m. Händler.
- u-deklination: E portus, portūs m. Hafen; cornū, cornūs n. Horn; Ü exercitus Heer, senātus Senat, cursus Lauf,
  flūctus Welle, adventus Ankunft, impetus Angriff (nicht im Plural abfragen), manus f. Hand, genū n. Knie.
- e-deklination: E diēs, diēī m. Tag; Ü rēs, reī f. Sache, spēs, speī f. Hoffnung, fidēs, fideī f. Treue, faciēs,
  faciēī f. Gesicht, aciēs, aciēī f. Schlachtreihe. rēs/spēs/fidēs: `sonder` für Gen. und Dat. Sg. (-eī).
- dritte-deklination-i-staemme: E urbs, urbis f. Stadt; cīvis, cīvis m. Bürger; mare, maris n. Meer; Ü hostis m.
  Feind, mōns, montis m. Berg, nox, noctis f. Nacht, pars, partis f. Teil, ars, artis f. Kunst, animal, animālis n.
  Lebewesen (Stamm animāl-). mare nicht im Gen. Pl. abfragen; nāvis meiden (Abl. nāvī/nāve).
- zahlwoerter: ūnus–decem, centum, mīlle; prīmus–decimus (wie bonus).
- adjektive-dritte-deklination: E fortis, forte tapfer; ācer, ācris, ācre scharf; fēlīx, fēlīcis glücklich; Ü
  facilis, facile leicht; trīstis, trīste traurig; ingēns, ingentis riesig; celer, celeris, celere schnell. Ausnahmen
  mit Abl. -e (vetus, pauper, dīves) nicht verwenden.
- adverbien-bilden: E laetē, fortiter, ācriter, prūdenter (prūdēns, prūdentis klug), bene, facile; Ü miser →
  miserē (auch miseriter), pulcher → pulchrē, fēlīx → fēlīciter, sapiēns, sapientis weise → sapienter. trīstis
  (Adverb trīste) und longus (longē/longiter) nicht als Regelbeispiele.
- komparation-adjektive: E altus → altior, altissimus (Regal, Treppe), prūdēns (Stamm am Genitiv), pulcher →
  pulchrior, pulcherrimus, facilis → facillimus; Ü longus, laetus, fortis, trīstis, clārus, celer, ācer, fēlīx,
  difficilis (schwierig); KNG-Auswahl mit templa clāriōra (fortis heißt in der App „tapfer“). Ablativ Sg. der Vergleichsstufe: Form der App -e (altiōre), -ī nur als Satz daneben
  (Regel 99). plūs ist die Ausnahme mit Gen. Pl. plūrium (Seite 2).
- unregelmaessige-steigerung: bonus – melior – optimus, malus – peior – pessimus (peior, maior ohne Strich),
  magnus – maior – maximus, parvus – minor – minimus, multus – plūs – plūrimus; Ü pecūnia, aqua.
- komparation-adverbien: E laetē, celeriter, facile (→ facillimē); unregelmäßig bene, male, magnopere (sehr),
  parum (zu wenig), multum (male mit kurzem e, neu in Kapitel 4); Ü fortiter, ācriter, miserē, fēlīciter, male;
  nūntius m. Bote, serva f. Sklavin, currit, labōrat, volat; quam-Satz „Servus celerius quam nūntius currit“.
  longē/longissimē nicht als Regelbeispiel (wie in Kapitel 3).
- adjektive: E bonus, bona, bonum gut; niger, nigra, nigrum schwarz; tener, tenera, tenerum zart; Ü magnus, -a, -um groß; parvus, -a, -um klein; laetus, -a, -um froh; longus,
  -a, -um lang; pulcher, pulchra, pulchrum schön; miser, misera, miserum arm, elend (+ Nomen der Seiten 2–4).
- Nur Wörter mit Gen. Pl. -um in der 3. Deklination (keine i-Stämme vor Kapitel 2).
- a-deklination: E auch poēta, poētae m. Dichter (Merke).

## Figures

- Vue-Baustein `Regal` (`src/components/Regal.vue`, Logik `Regal.ts`, Test `Regal.test.ts`), kein Übungsbaustein.
  Props: `faecher: { data: faecher }`, `zeigen` (ids der geöffneten Fächer: a, o-mf, o-n, k-mf, k-n, u-mf, u-n, e,
  k-mix, k-i-n, k-i-adj; Reihenfolge der Spalten = Reihenfolge in `faecher.yaml`), `kasus` und
  `kasusKurz` (sechs Namen), `fragen` (nur Seite kasus-numerus-genus), `wort` (`stamm`, `bedeutung`, `varianten`:
  je `genus`, `fach`, `nominativ`, optional `vokativ` – Pflicht bei -er- und -ius-Wörtern, sonst entsteht „puere“ –
  und optional `sonder`: Liste `{ kasus, numerus, form }` für einzelne abweichende Formen wie reī),
  `texte` (alle Beschriftungen; Block auf jeder Seite gleich, Vorlage `a-deklination.yaml`). Mehr als eine Variante
  (Adjektiv) macht den Genus-Regler drehbar. Ohne `wort` zeigt das Regal nur Zeilen und Fragen. Es zeigt die
  offenen Fächer und ein graues Vorschaufach; bei schmaler Breite nur das Fach des Worts und seine Nachbarn.
  Tastatur: Tab, Enter, Pfeiltasten. Ein Nominativ, den das Fach als „–“ führt (rēx, urbs, mare, fortis), steht
  als ganzer Block (Lernform). Knopfnamen enthalten das Wort (zwei Regale auf einer Seite). ▼ markiert das
  Fach des Worts, ein dicker Rahmen das Feld der eingestellten Form. Ein Regal pro Seite; ein zweites Wort in die
  Tabellen. Drei Drehregler als Buttons ◀ ▶ mit
  Beschriftung („Fall: Dativ“), Zustand per `aria-live`. Darunter die Form: Stamm (volle Linie, Baustein-Farbe)
  + Endung (gestrichelt, zweite Farbe), daneben die Bestimmung als Satz. Darunter das Regal: Zeile = Fall, Spalte =
  Fach, gewählte Zeile markiert (Farbe + Pfeil). Bei 360 px nur das aktive Fach und seine Nachbarn; kein seitliches
  Scrollen. Leere Fächer grau „kommt später“. Startzustand Nom. Sg. Er zeigt nur das Erklärwort, nie ein Wort der
  Übungen.
- `nojs`: die Tabellen Singular und Plural des Erklärworts als Text.
- Museumsschilder (`src/images/schild-*.svg`, erzeugt mit gleicher Vorlage: Ausstellungsstück + Messingschild,
  Schrift 40 bei 640 px; Vorlage-Skript mit Arten vitrine, statue, relief, hafen, kalender, stadt, abakus, kranz,
  wagen, saeulen, tafel, laeufer): puellae, dōna, rēx/rēgis, agricola bonus, portus/portūs, diēs, urbs/urbium, trēs,
  mīles fortis, celeriter, altior, optimus, celerius. Alle Bilder: `author: Ralf D. Müller`, CC BY 4.0.
- Zahlenstrahl (`zahlenstrahl.svg`) und Regal nach drei Kapiteln (`regal-kapitel-3.svg`). Sie zeigen nur das Wort der Einstiegsaufgabe.
- SVG „Dein Regal nach Kapitel 1“ (`src/images/regal-kapitel-1.svg`), selbst gezeichnet, Schrift ≥ 24 bei 640 px,
  unten rechts frei (Lizenz-Badge). CC BY 4.0. Jede Farbe/Form im Text erklärt.
- Farben des Bausteins: Stamm und Endung je mit eigener Farbe und zweitem Merkmal (Linie voll/gestrichelt), Texte über
  `--page-*`-Variablen.

## Sources

- Lernlandkarte Latein (lernapps/apps `map/latein.yaml`, https://lernapps.net/apps/map/latein.json).
- Wiktionary (en), Kopfzeilen `la-noun`/`la-adj` jedes Lemmas, geöffnet 2026-11-30: Längen, Genitiv, Genus.
  Neues Wort → erst dort prüfen.
- Wikipedia (de) „Lateinische Grammatik“ (Genus, Vokativ, Deklinationen): nur Fakten, keine Sätze.
- Wikipedia (de) „Lateinische Grammatik“, Abschnitte Steigerung (Adjektive, Adverbien), geöffnet 2026-12-13.
- Ablativ des Vergleichs: Link auf latein-faelle, Seite `neue-karten/ablativ-weitere-funktionen/`.
- Wiederholung: latein-wortbaum (https://rdmueller.github.io/latein-wortbaum/), Begriffe Wortart, Lernangabe.

## Adding a chapter or round

1. Kompetenzen aus `map/latein.yaml` (Strang formenlehre) mit ihren ids; Reihenfolge nach `requires`.
2. Ordner `src/<kapitel-id>/` mit `chapter.yaml` (title, summary, pages); in `src/app.yaml` an `chapters` anhängen.
3. Neue Fächer als Datensätze in `src/data/faecher.yaml` (id, Titel, Genus, Endungen Sg./Pl. in Kasusreihenfolge).
4. Jede Seite nach „Content structure“, Regal mit den neuen Fach-ids in `zeigen`; neue Wörter erst in Wiktionary
   prüfen und in die Wortliste oben eintragen.
5. Übungen nach „Exercise patterns“, Arten anders mischen als auf der Vorseite. 1 bis 3 ihrer Übungen in
   `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (Kapitel 1: je Seite eine
   „alle Möglichkeiten“-Aufgabe und eine Schreibaufgabe).
6. `npx --no -- lernapps check`, 360-px-Durchsicht, Lernenden- und Fachprüfung, Commit auf `increment/<stufe>`.

## Rules learned from mistakes

- Das Fach eines Nomens immer am Genitiv festmachen (a: -ae, o: -ī, 3.: -is), nie am Nominativ (Fund Fachprüfung:
  „Nominativ auf -a“ widersprach dōna und späteren Neutra wie poēma).
- „Alle Möglichkeiten“ gilt auch in Fehlermeldungen: nie „-ae ist Dativ Singular“, sondern alle Fälle nennen oder
  die Form des Worts benennen (Fund Fachprüfung).
- -er- und -ius-Nomen brauchen im Regal `vokativ`, sonst erzeugt die Logik „puere“, „fīlie“ (Fund Fachprüfung).
- Merke-Kästen nennen Regeln, nicht das Wort einer Übung derselben Seite (Fund Lernenden-Check: nauta im Merke
  verriet die wahr/falsch-Aufgabe).
- Fehlerantworten in `mistakes` so, wie Lernende sie wirklich schreiben (purī, nicht prī).
- Tabellen immer mit allen sechs Fällen, auch in Übungen (Fund Fachprüfung).
- Bilder: unten ein leerer Streifen für das Lizenz-Badge (Fund 360-px-Durchsicht).
- Ein Regal pro Seite; die Regal-Tabelle zeigt das Fach des Worts und zwei Fächer daneben (Handy: eines), damit
  Spalten bei 1280 px nicht in Buchstaben zerfallen (Fund Lernenden-Check Inkrement 7-8).
- Fehlerantworten in `mistakes` ohne Längenstriche schreiben (advento, genus): mit `accents: ok` greifen Formen mit
  Strich nicht (Fund Lernenden-Check).
- Einstieg nicht per Augenschein lösbar machen; das Schild der Seite im Rückblick auflösen; der Rückblick nennt den
  nächsten Saal nicht ausführlich, weil die nächste Seite ihn beschreibt (Fund Lernenden-Check).
- Fachbegriffe vor dem ersten Gebrauch erklären, auch in Regal-Spaltentiteln (i-Stamm, Mischstamm) (Fund Lernenden-Check).
- Regeln mit Bedingungen vollständig: Mischstamm „zwei Konsonanten“ nur, wenn der Genitiv eine Silbe mehr hat
  (sonst patrium); keine „alle“ bei Ausnahmen (celer: celerum) (Fund Fachprüfung).
- Aufgaben mit KNG nicht so wählen, dass gleiche Endungen die Lösung verraten (duae puellae) (Fund Fachprüfung).
- Aufgaben der Selbsteinschätzung sind ohne Wortblock, Glossen und Übersetzung der Seite lösbar: Schreibaufgaben
  nennen die Lernangabe im `cue` (Regel 96 des Auftraggebers, Inkrement 9-10).
- Eine Abbildung und das Regal dürfen nicht verschiedene Stämme zeigen: Treppe alt-, Regal altiōr- → im Text
  erklären, dass altiōr- der Stamm der übrigen Fälle ist, wie rēg- bei rēx (Fund Lernenden-Check Inkrement 9-10).
- Endungen als ganze Formen nennen (altiōrum), nicht einmal „-um“ und einmal „-ōrum“ (Fund Lernenden-Check).
- Längenangaben vollständig: „lang außer in altior und altius“, nie „ab dem Genitiv“ (Fund Fachprüfung).
- Merke-Kästen nennen die Regel, nicht die Formen, die eine Übung derselben Seite abfragt (minus, plūrium), und keine
  Beispielsätze, die eine Übung per Analogie lösen (Fund Fachprüfung Inkrement 9-10).
- Die Säle der Geschichte zählen: Kapitel 4 spielt in einem Saal (Eingang, Mitte, Ende), nicht in „nächsten“ Sälen
  (Fund Lernenden-Check).

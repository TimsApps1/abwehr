# Nachtdienst in der Apotheke

Lernspiel zur Reihe **Medikamente und Gesundheit**, Wahlpflicht NW Jahrgang 9, Gesamtschule NRW.
Läuft als Webseite im Browser, ohne Installation, auf iPad, iPhone, Rechner und Beamer.

---

## 1. In zwei Minuten loslegen

1. Seite auf den Schul-iPads öffnen.
2. Jedes Kind tippt seine **Platznummer** ein. Keinen Namen.
3. Kinder spielen die Station der heutigen Stunde. Jede Station hat **Teil 1** (Pflichtfall) und **Teil 2** (Profi-Aufgabe); unter *Lehrkraft → Freigabe* entscheidest du, was offen ist.
4. Am Ende zeigt die App einen **Ergebniscode**. Du liest ihn unter *Lehrkraft → Codes erfassen* ein, entweder abgetippt oder mit der Kamera über den QR-Code.

Mehr braucht es nicht. Alles Weitere ist freiwillig.

---

## 2. Was drin ist

### 17 Stationen, eine je Stunde der Reihe

| Stunde | Station | Worum es geht |
|---|---|---|
| 2 | Das Wunder-Band | Echter Reaktionszeittest, fairer Versuch, Placebo-Effekt |
| 3 | Die Reise des Wirkstoffs | **Der Wirkstoff-Ritt in 3D:** Die Kinder steuern den Wirkstoff selbst durch den Körper |
| 4 | Das Formen-Rennen | Saft, Tablette, Brause, Zäpfchen im Vergleich |
| 5 | Die halbe Tasse | Verdünnung, halbe Menge |
| 6 | Im grünen Bereich | Doppelte Menge, Nachtplanung, Beipackzettel |
| 7 | Schlüssel und Schloss | Wirkung und Nebenwirkung, Modellkritik |
| 8 | Die Wespe | Notfall-Ampel, Allergie, Adrenalin-Pen |
| 9 | Der schmale Grat | Schmaler und breiter Wirkbereich, Giftnotruf |
| 10 | Störenfried im Glas | Milch und Grapefruit, Wechselwirkung |
| 11 | Zahnarzt-Detektiv | Betäubung, warum sie manchmal nicht greift |
| 12 | Der Superkeim | Resistenz, warum man ein Antibiotikum aufbraucht |
| 13 | Die Zuckerpille | Studien bauen, Placebo, Verblindung |
| 14 | Die lange Nacht | Koffein, Melatonin-Gummis prüfen |
| 15 | Der Fake-Shop | Arzneimittelfälschungen erkennen |
| 16 | Das Zulassungsamt | Zulassung, Nutzen und Risiko, Contergan |
| 17 | Die Hausapotheke | Sortieren, Lagern, Entsorgen |
| alle | Nachtdienst-Schicht | Zehn gemischte Fragen als Wiederholung |

Jede Station steht für sich. Du kannst eine einzelne Stunde damit machen und die nächste ohne.

### Der Wirkstoff-Ritt (Stunde 3)

Stunde 3 ist kein Arbeitsblatt, sondern ein Flug. Das Kind **ist** der Wirkstoff und steuert sich
mit dem Finger durch sechs Abschnitte:

| Abschnitt | Was passiert | Was dabei hängen bleibt |
|---|---|---|
| Magen | Man prallt an der Wand ab | Hier wird fast nichts aufgenommen |
| Dünndarm | Zwischen den Zotten in leuchtende Stellen fliegen | Aufgenommen wird im Darm, nicht im Magen |
| Leber | Enzym-Scheren nehmen Teilchen weg | First-Pass-Effekt, sichtbar an der Anzeige |
| Blutbahn | Rote Blutkörperchen, Knopf **JETZT** | Wann ist am meisten im Blut? |
| Wirkort im Kopf | Durch Rezeptor-Ringe fliegen, andocken | Jedes Andocken senkt das Fieber |
| Niere | Filtergitter spült die Reste heraus | Deshalb lässt die Wirkung nach |

Die Uhr folgt der echten Zeitachse: Gabe um 22:00 Uhr, Spitze im Blut rund zwei Stunden später,
Ende um 6:00 Uhr. Wer in der Leber alles verliert, hat im Kopf nichts zum Andocken — das Fieber
bleibt stehen. Der Ritt dauert etwa eine Minute und lässt sich beliebig oft wiederholen.

**Technik:** three.js mit Bloom, dieselbe Technik wie in der Abwehr-App. Die Dateien liegen im
Ordner `vendor/` und werden erst geladen, wenn jemand den Ritt startet. Geräte ohne 3D fallen
automatisch auf die alte, ruhige Ansicht mit Körperbild und Zeitregler zurück.

### Bewegte Schaustücke in den anderen Stationen

| Stunde | Was sich bewegt |
|---|---|
| 2 | Großes Reaktionsfeld, die zehn eigenen Messwerte als Balken mit Mittelwertlinie |
| 4 | Vier Arzneiformen laufen als Rennen gegeneinander, die Kurven entstehen dabei live |
| 6, 10, 14 | Wirkkurven mit grünem Wirkbereich und rotem Zuviel-Bereich |
| 12 | Lebende Petrischale: Bakterien sterben und teilen sich, der Anteil der resistenten wächst |
| 14 | Regler durch die Nacht: Uhrzeit, Koffein in Prozent und ein Gesicht von hellwach bis schläfrig |

### Zwei Teile je Station

Jede Station ist in zwei Kapitel zerlegt:

- **Teil 1 · Der Fall** — der Pflichtteil bis zur Azubi-Karte, etwa eine halbe Stunde
- **Teil 2** — die Profi-Aufgabe, zehn bis fünfzehn Minuten

Jeder Teil endet für sich mit Sternen und einem eigenen Ergebniscode. Du kannst heute Teil 1 freigeben und Teil 2 in einer späteren Stunde nachlegen; der Stand bleibt erhalten. Für die Noten zählt nur, was du freigegeben hast, und zwar pro Aufgabe der beste Versuch — Teil 1 und Teil 2 addieren sich also.

Freigeben geht auf zwei Wegen: *Lehrkraft → Freigabe* (gilt nur auf deinem Gerät, dazu die mündlich genannten Stationscodes) oder *Klassenraum online → Stationen freigeben* (gilt sofort auf allen angemeldeten iPads).

### Drei Niveaus

In jeder Station sind die Aufgaben mit Sternen gekennzeichnet:

- ★ Pflicht, stark strukturiert
- ★★ Regelaufgabe
- ★★★ Profi-Aufgabe, Transfer und Begründen

Die Kinder sehen keine Wörter wie „leicht" oder „schwer", nur die Sterne.

### Zwei Sachen, die sofort losgehen

Beides steht auf der Startseite, braucht keine Vorbereitung und ist als Gegengewicht zu den Spielen gedacht, die manche nebenher auf dem iPad spielen.

- **Notdienst-Minute** — 60 Sekunden, so viele Fälle wie möglich. Jede richtige Antwort in Folge bringt mehr, jede falsche kostet drei Sekunden. Am Ende stehen die Bestmarke und die Fragen, die schiefgingen. Kurz, laut, und man will sofort nochmal.
- **Probierlabor** — Arzneiform, Anzahl der Gaben und Getränk frei wählen und zusehen, was im Körper passiert. **Keine Punkte, keine Note.** Wer übertreibt, sieht die Kurve im roten Bereich und liest, was das heißt. Es werden keine Mengen genannt, ab denen etwas giftig wird.

### Quiz-Show für den Beamer

Startseite → *Quiz-Show für den Beamer*. Teams anlegen, Stunden wählen, Frage groß an die Wand, Countdown, auflösen. Die Kinder brauchen dafür kein Gerät.

### Klassenraum online (freiwillig)

Lehrkraft → *Klassenraum online*. Du legst einen Raum an, die Kinder melden sich mit einem **Spitznamen** an. Dann siehst du live, wer wie weit ist, und kannst eine **Klassenrunde** stellen: eine Frage gleichzeitig auf allen iPads, mit der Verteilung der Antworten vor deinen Augen, bevor du auflöst.

Oben steht ein **Teamziel**: wie viele Sterne die Klasse zusammen hat, drei je angemeldetem Kind. Die Ansicht ist für den Beamer gedacht.

Gegen Störer:

- Spitznamen dürfen nur Buchstaben, Zahlen und Leerzeichen enthalten; offensichtlich Unpassendes wird abgewiesen. Eine Liste fängt nie alles ab, deshalb kannst du jeden Eintrag mit dem × löschen.
- **Anmeldung offen / keine neuen Anmeldungen**: Steht der Schalter auf zu, kommt niemand mehr dazu. Wer schon drin ist, spielt weiter.
- In der Klassenrunde können die Kinder nur eine der vier Antworten antippen, sonst nichts.

---

## 3. Bewerten

**Lehrkraft → Noten** rechnet einen Notenvorschlag aus. Gezählt wird pro Station der beste Versuch. Schlüssel: ab 90 % eine 1, ab 75 % eine 2, ab 60 % eine 3, ab 45 % eine 4, ab 18 % eine 5.

**Lehrkraft → Lernfortschritt** zeigt:

- *Wo es klemmt*: die Aufgaben unter 70 Prozent, schwächste zuerst
- nach Kompetenzbereich (Umgang mit Fachwissen, Erkenntnisgewinnung, Kommunikation, Bewertung)
- nach Station: Versuche je Kind und Tipps je Versuch
- einzelne Kinder

**Lehrkraft → Kürzel** verwaltet die Zuordnung Platznummer zu Kürzel. Sichern und Zurückholen als Text in der Zwischenablage.

> Der Vorschlag ist ein Vorschlag. Die App weiß nicht, wer neben wem saß und wer wem geholfen hat.

---

## 4. Datenschutz

- Die App fragt **nie** nach einem echten Namen, nach Krankheiten, Allergien, Gewicht oder Medikamenten.
- **Ohne Klassenraum** bleibt alles im Speicher des jeweiligen Browsers. Es geht nichts ins Internet.
- **Mit Klassenraum** gehen nur Spitzname, Punktstand und Sterne an die Datenbank. Welcher Spitzname zu welchem Kind gehört, steht nirgends in der App und nirgends in der Datenbank. Das weißt nur du.
- Noten, Kürzel und erfasste Ergebnisse liegen ausschließlich auf deinem Gerät.
- Die Kindergeräte dürfen nur ihren eigenen Eintrag schreiben und die Rangliste **nicht lesen**. Das regeln die Datenbankregeln, nicht die App.

**Wichtig:** Der Speicher des Browsers ist flüchtig. Löscht jemand die Browserdaten, sind die Noten weg. Sichere sie regelmäßig über *Kürzel → Sichern*.

---

## 5. Fachliches

Die Wirkkurven kommen aus einem Fächermodell (Kompartimentmodell) mit Schritten von 0,01 Stunden über 24 Stunden. Es rechnet Aufnahme, First-Pass-Effekt in der Leber, Verteilung im Blut, Bindung am Wirkort und Ausscheidung über die Niere.

Die Zahlen sind **keine echten Wirkstoffdaten**. Sie sind so gewählt, dass die Zusammenhänge stimmen, die in der Reihe gelernt werden:

- Zäpfchen umgeht den Magen, kommt langsamer, aber sicherer an
- Brausetablette wirkt am schnellsten, weil der Wirkstoff schon gelöst ist
- eine zerkaute Tablette mit Schutzhülle verliert einen großen Teil im Magen
- die doppelte Menge wirkt höher und länger, aber **nicht früher**
- Milch senkt die Spitze, Grapefruit hebt sie

Es werden **keine Mengen genannt, ab denen etwas giftig ist**. Die Kurven zeigen Anteile einer Gabe, keine Milligramm.

Die Notrufe stehen auf jeder Azubi-Karte: 116 117, Giftnotruf Bonn 0228 19240, 112.

**Sicherheitshinweis:** Der Reaktionszeittest in Stunde 2 und die Petrischale in Stunde 12 sind Simulationen. Für die echten Versuche der Reihe gilt weiter die RiSU.

---

## 6. Die Dateien

```
index.html              Startseite, bindet alles ein
css/app.css             Gestaltung
js/config.js            Adresse und Schlüssel der Datenbank
js/core.js              Kern: Speicher, Stationen, Aufgaben, Bewertung, Ergebniscodes
js/qr.js                QR-Code (Bibliothek qrcode-generator 1.4.4, MIT, Kazuhiko Arase)
js/pk.js                Rechenmodell und Wirkkurven
js/room-reise.js        Stunde 3, die Reise durch den Körper
js/ride3d.js            Der Wirkstoff-Ritt in 3D
js/stage2d.js           Bewegte Schaustücke: Rennen, Reaktionstest, Petrischale
vendor/                 three.js und Bloom-Filter (MIT, three.js r128)
js/rooms-a.js           Stunden 2, 4, 5, 6
js/rooms-b.js           Stunden 7 bis 12
js/rooms-c.js           Stunden 13 bis 17
js/modes.js             Fragenpool, Nachtdienst-Schicht, Quiz-Show
js/arcade.js            Notdienst-Minute und Probierlabor
js/teacher.js           Lehrerbereich
js/net.js               Verbindung zum Klassenraum
js/online.js            Anmeldung der Kinder, Klassenrunde
js/teacher-online.js    Lehrerbereich, Reiter Klassenraum online
```

Reine Webseite, kein Bauschritt, keine Abhängigkeiten. Dateien ändern, Seite neu laden, fertig.

### Eine Station ändern

Jede Station ist ein Aufruf von `A.room({...})` mit:

- `id`, `no`, `lesson`, `name`, `q` (die Leitfrage auf der Kachel), `code` (Freischaltcode)
- `tasks`: die bewerteten Aufgaben mit `id`, `max` (Punkte), `k` (Kompetenzbereich UF, E, K oder B) und `t` (Name im Lehrerbereich)
- `steps`: die Schritte, jeder mit `title`, `lvl` (Sterne) und `render(S, el)`

`el` ist die rechte Spalte (Text und Aufgaben), `S.stage` die linke (Bild, Kurve, Spiel).

Wenn du `tasks` änderst, ändert sich auch der Ergebniscode. Schon erfasste Codes älterer Fassungen werden dann falsch gerechnet. Also entweder vor der Reihe ändern oder die alten Ergebnisse vorher löschen.

**Die Teile werden automatisch gebildet:** Teil 2 beginnt beim Profi-Schritt (`lvl:3`), sonst beim letzten Schritt vor dem Abschluss. Welche Aufgaben zu welchem Teil gehören, liest die App aus dem Quelltext der Schritte. Deshalb darf die App **nicht** minimiert werden.

### Stationscodes

Standardmäßig ist jede Station offen. Unter *Lehrkraft → Stationscodes* kannst du die Codepflicht einschalten; dort stehen dann die Codes. Mit dem Klassenraum online gibst du die Stationen stattdessen per Haken frei.

---

## 7. Wenn etwas klemmt

| Problem | Das hilft |
|---|---|
| „Weiter" bleibt grau | Die Station wartet auf etwas: die Reise einmal durchlaufen lassen, alle zehn Messungen machen, alle Fragen beantworten. In Stunde 2 gibt es einen Knopf, um mit Beispielwerten weiterzurechnen. |
| Teil 2 lässt sich nicht öffnen | Du hast ihn noch nicht freigegeben: *Lehrkraft → Freigabe*, oder im Klassenraum unter *Stationen freigeben*. |
| Ein Kind hat nur Teil 1 gemacht | Das ist vorgesehen. Für die Note zählt als Maximum nur, was freigegeben ist. |
| Code wird nicht angenommen | Null und O werden gleich behandelt. Prüf die Bindestriche nicht, die sind egal. |
| Noten sind weg | Browserdaten wurden gelöscht. Deshalb regelmäßig sichern. |
| Der Ritt startet nicht | Das Gerät kann kein 3D. Die App zeigt dann von selbst die ruhige Ansicht mit Körperbild und Zeitregler. Der Fachinhalt ist derselbe. |
| Der Ritt ruckelt | Die App schaltet nach ein paar Sekunden von selbst Effekte ab. Hilft das nicht, andere Tabs schließen. |
| Klassenraum geht nicht | WLAN prüfen. Die Kinder können jederzeit ohne Klassenraum weiterspielen und dir den Code zeigen. |
| Ein Kind hat sich mit falschem Spitznamen angemeldet | *Klassenraum online → Wer ist da*, Eintrag mit × löschen, Kind meldet sich neu an. |

---

## 8. Kernlehrplan

Inhaltsfeld: Medikamente und Gesundheit (Wahlpflicht Naturwissenschaften).
Angesprochene Kompetenzbereiche, je Aufgabe im Lehrerbereich ausgewiesen:

- **UF** Umgang mit Fachwissen
- **E** Erkenntnisgewinnung
- **K** Kommunikation
- **B** Bewertung

## Bilder

Im Ordner `bilder/` liegt ein Motiv je Station, dazu die Nachtapotheke für Stunde 3.
Alle Bilder sind im selben Stil gehalten: tiefes Blauschwarz, ein warmes Lampenlicht,
keine Schrift im Bild. Zusammen sind es rund 1,2 MB, geladen wird immer nur das Bild
der geöffneten Station.

Welches Bild zu welcher Station gehört, steht in `A.PIC` in `js/core.js`. Ein neues
Bild tauscht man aus, indem man die Datei unter gleichem Namen in `bilder/` ersetzt.

## Szenen (`js/scene.js`)

`A.scene({img, beats, onEnd})` legt eine bildschirmfüllende Szene über die App: ein
Bild, darüber wenige Sätze, eine schnelle Frage, dann geht es weiter. Ein `beat` ist
entweder `{say:[…], who}` (jemand spricht), `{ask:{id,q,opts}}` (eine Frage mit großen
Flächen und sofortiger Rückmeldung) oder `{line, big}` (ein Satz). `glow:{x,y}` setzt
einen pulsenden Lichtfleck auf eine Stelle im Bild, in Prozent.

So beginnt Stunde 3: das Telefon klingelt, Frau Bergmann sagt zwei Sätze, eine Frage,
dann startet der Ritt. Bis zum ersten Steuern liest man vier kurze Zeilen.

Jede andere Station öffnet mit ihrer Bildkarte (`A.heroHTML`), auf der die Leitfrage
als Schlagzeile steht. Das frühere Muster „Schaubild links, Textkarte rechts" gibt es
nicht mehr.

## Spielbare Momente (`js/play2.js`)

Drei Bausteine, alle nach derselben Regel: Beim ersten Mal wird erklärt, richtiges
Handeln wird sofort belohnt und begründet, der Punktestand steht oben.

| Baustein | Was es tut | Wo es steckt |
|---|---|---|
| `A.Judge` | Karten nacheinander in Körbe einsortieren | Stunde 8 Notfall-Ampel, Stunde 17 Hausapotheke |
| `A.Spot` | Warnzeichen in einer Seite antippen | Stunde 15 Fake-Shop |
| `A.Grat` | Einen schmalen Bereich auf einer Skala treffen | Stunde 9 Der schmale Grat |

Die Erklärkarte erscheint nur beim ersten Spiel. Gemerkt wird das unter
`A.store.seen[key]`. Wer sie wiedersehen will, löscht im Lehrerbereich den Spielstand.

In jeder Station steht der Punktestand oben rechts neben den Schrittpunkten
(„Punkte 5 von 10"), und jede richtige Antwort zeigt ihr Plus als goldene Marke.

## Die Körperfigur

`bodySVG()` in `js/room-reise.js` zeichnet den Körper im Schnitt, mit Herz, Leber,
Magen, Darm, Nieren und Blase. Die Seiten stimmen: Die Leber liegt im Körper rechts,
also im Bild links, der Magen links daneben. Die Punktwolken in `paintDots` nutzen
dieselben Koordinaten — wer eine Stelle verschiebt, muss beide ändern.

## Die Wirkkurve sieht nicht überall gleich aus

`new A.Curve(svg, {... look:'…'})` kennt vier Darstellungen. Die Zahlen kommen in
allen Fällen aus demselben Fächermodell in `js/pk.js`, nur das Ablesen ändert sich:

| `look` | Was man sieht | Wo |
|---|---|---|
| `fill` (Standard) | Fläche unter der Kurve | Stunde 5, Probierlabor |
| `dots` | Messpunkte auf der Linie, gepunktetes Raster | Stunde 6, Stunde 10 |
| `band` | Linie mit breitem Leuchtsaum | Stunde 3, Stunde 6 Profi-Aufgabe |
| `bars` | Stundenbalken unter der Linie | Stunde 2, Stunde 14 |

Gestrichelte Serien (`dash`) bekommen nie Balken oder Messpunkte, damit die
Vergleichslinie als Vergleichslinie erkennbar bleibt.

## Spitznamen statt Platznummern

Beim ersten Start gibt sich jedes Kind einen **Spitznamen**. Der steht in der Kopfzeile,
auf dem Azubi-Ausweis und groß über dem Ergebniscode. Echte Namen prüft die App ab und
lehnt Schimpfwörter ab (`A.nameFehler`).

Der Spitzname steckt **nicht** im Ergebniscode — dafür ist der Code zu kurz. Beim
Erfassen tippst du ihn deshalb einmal neben den Code; danach steht er bei den Noten,
in der Saison und in der Einzelansicht. Wer hinter welchem Spitznamen steckt, schreibst
du dir selbst auf. Die App weiß es nicht und soll es nicht wissen.

Platznummern gibt es weiterhin, aber nur noch als Zusatz hinter „Ich habe auch eine
Platznummer". Alte Ergebnisse ohne Spitznamen werden weiter nach Platznummer gruppiert
(`T.key`), die Ansichten mischen beides problemlos.

Im Online-Klassenraum ist der Spitzname derselbe: Die Anmeldung übernimmt ihn, und wer
sich dort anmeldet, hat ihn danach auch lokal.

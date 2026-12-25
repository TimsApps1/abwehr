# Wildwuchs

Lernspiel zur Reihe „Der Wald“, Biologie Jahrgang 7. Läuft im Browser auf iPad, iPhone und Rechner, ohne Installation.

- `index.html` ist die Seite für die Kinder.
- `lehrer.html` ist die Seite für die Lehrkraft (Beamer, Klassenrunden, Auswertung).

## Was drin ist

| Teil | Inhalt |
|---|---|
| 12 Themenblöcke | je eine Leitfrage, ein eigenes Minispiel und Fragen in drei Stufen (★ bis ★★★) |
| Leitfrage | Vermutung vor dem Spiel, Merksatz danach, dazu ein Satzanfang fürs Heft |
| Versuche | zu „Der Waldboden lebt“ und „Wovon lebt ein Baum?“: aufbauen, vermuten, messen, zwei Kurven vergleichen |
| Steckbriefe | im Förster-Spiel: Tippt man auf einen Baum, sieht man seine Wurzeln und seine Gefahr, mit „Mehr über …“ auch Holz und Tiere. „Mischen“ zeigt dasselbe Unglück auf zwei Hängen: nur Fichten und Kiefern gegen gemischt. Vorher vermutet das Kind, welcher Hang danach mehr Holz bringt |
| Eigene Fragen | Kinder bauen selbst Fragen zu einem Block, die Lehrkraft prüft sie, dann spielt die Klasse sie |
| Große Runde | zehn Fragen quer durch alle offenen Blöcke, zuerst das, was zuletzt falsch war |
| Duell | zwei Kinder an einem iPad, nebeneinander oder gegenüber, mit Ausgleich für ungleiche Paare |
| Wettwachsen | Teams lassen ihren Wald wachsen, 5, 8 oder 12 Minuten |
| Turnier | alle spielen dasselbe Minispiel |
| Fragerunde | alle beantworten dieselbe Frage: erst allein, dann den Nachbarn überzeugen, dann auflösen |
| Gemeinsam | Fragen, die viele falsch hatten, löst die Klasse zusammen vorne |
| Klassenwald | wächst mit den Setzlingen aller Kinder zusammen |
| Jahreszeiten | ab 30, 70 und 120 Setzlingen kann es auf dem eigenen Hang Herbst, Winter und Frühling werden |

**Sterne** stehen im ganzen Spiel nur für das Niveau, **Setzlinge** sind die Belohnung. Drei Setzlinge gibt es, wenn fast alles stimmt. Tempo allein bringt nichts.

## Hochladen

Der ganze Ordner kommt so, wie er ist, auf GitHub Pages, zum Beispiel als Ordner `wald` neben `atom`. Danach lauten die Adressen `…/wald/` und `…/wald/lehrer.html`. Der Ordner `quelle` wird zum Spielen nicht gebraucht, darf aber mit.

## Klassenraum und Rangliste

Wildwuchs nutzt dieselbe Firebase-Datenbank, dieselben Regeln und dasselbe Lehrkraft-Konto wie „Abwehr“ und die Atomschmiede. An der Datenbank muss nichts geändert werden. Die Adresse steht in `config.js`. Spielcodes haben fünf Ziffern; in der Datenbank steht ein `w` davor, damit sich die Räume der Spiele nicht mischen.

Gespeichert werden Spielname, Punkte, Setzlinge, Spieltage, der Anteil richtiger Antworten je Block und Stufe, die Vermutungen zu den Leitfragen und was zuletzt falsch war. Echte Namen werden nirgends verlangt. Ohne Klassenraum bleibt alles auf dem iPad des Kindes. Was die Lehrkraft zu einem Kind anhakt (zum Beispiel „hat es mir erklärt“), bleibt nur auf ihrem Gerät.

**Fragen von Kindern:** Ein Kind kann in einem Block eine Frage bauen, sobald es dort die ersten Fragen geschafft hat. Sie steht zuerst nur in seinem eigenen Eintrag. Die Lehrkraft liest sie unter „Gemeinsam“, bessert kleine Fehler aus und gibt sie frei oder mit einem kurzen Hinweis zurück. Freigegebene Fragen liegen unter `kf` im Klassenraum. Diesen Ort können Kinder nicht lesen, sie bekommen den Text erst, wenn die Frage in einer Runde dran ist.

Ausgedachte Spielnamen erscheinen vorn erst, wenn die Lehrkraft sie freigibt. Bis dahin steht dort ein gewürfelter Name wie „Nebelluchs“.

## Aufgaben ändern

Alle Texte stehen in `js/daten.js`. Eine Zeile ist eine Aufgabe:

```
W(1, 'Frage?', ['richtige Antwort', 'falsch', 'falsch'], 'Das Warum danach.', 'foto');
```

Die erste Zahl sind die Sterne. Bei Auswahlfragen steht die richtige Antwort immer vorn, gemischt wird im Spiel. Die anderen Arten:

| Zeichen | Art |
|---|---|
| `J` | stimmt oder stimmt nicht |
| `S` | in zwei bis fünf Körbe sortieren |
| `R` | in die richtige Reihenfolge tippen |
| `K` | Nahrungskette bauen |
| `L` | Lücken füllen, die Lösungen stehen in eckigen Klammern |
| `Z` | Zahl eintippen |
| `F` | wird mehr oder wird weniger (1 oder -1) |
| `M` | mehrere antippen (1 ist richtig, 0 ist falsch) |
| `P` | Paare finden |
| `U` | zwei Schritte: erst die Antwort, dann den Grund wählen |
| `Q` | Frage, die zwei Blöcke verbindet |

Nach Änderungen prüft `node quelle/tests/pruefe_texte.js` Längen, fehlende Tipps und Bilder, doppelte Antworten und die Wörter der Bannliste.

Zu jeder Frage gehört ein **Tipp** in `js/tipps.js`, mit derselben Kennung wie die Frage (zum Beispiel `kette-3`). Er hilft beim Überlegen und nennt die Antwort nicht.

Die Texte der Versuche stehen in `js/versuch.js`, die der Baum-Steckbriefe in `js/baeume.js`, die der Jahreszeiten in `js/app.js` (`JAHR`).

## Fotos ergänzen

Ein Foto braucht zwei Dateien im Ordner `bilder`: `name.webp` (640 × 480) und `name_q.webp` (320 × 320). Dann den Namen in `js/zeichnen.js` in die Liste `FOTOS` eintragen und den Nachweis in `js/nachweis.js` ergänzen. Dateien, die mit `frei_` oder `w_` anfangen, haben einen durchsichtigen Hintergrund und stehen als Figur oder Pflanze in einem Spiel. Heißt das Foto wie eine Zeichnung (zum Beispiel `specht`), ersetzt es sie überall.

## Einzelne Bausteine verlinken

`…/wald/?block=kette` öffnet sofort diesen Block, gut für Google Classroom. Kürzel: stock, oeko, forst, nische, foto, boden, kette, netz, pyra, klima, neue, raeuber.

`…/wald/?code=12345` tritt gleich dem Klassenraum bei. Dieser Link steckt im QR-Code auf der Lehrkraft-Seite. Er geht nach dem Anlegen eines Raums von selbst auf, später über den gelben Knopf „QR-Code“ oben.

`…/wald/lehrer.html?probe=1` startet den Probelauf mit Computer-Kindern.

## Ferien

Nach 25 Minuten am Tag schlägt das Spiel vor, für heute aufzuhören. An Schultagen vor 16 Uhr bleibt dieser Hinweis weg, sobald ein Kind im Klassenraum ist, denn dort bestimmt die Lehrkraft. Die Schulferien in NRW bis Sommer 2028 sind eingetragen, bewegliche Ferientage nicht. Neue Ferien kommen als Liste in `config.js`, je Ferien ein Paar aus erstem und letztem Tag, zum Beispiel für den Herbst 2028:

```
ferien: [[20281023, 20281104]]
```

Die Liste in `config.js` ersetzt die eingebaute ganz.

## Testen

Nie gegen die echte Datenbank testen. In `quelle/tests` liegt ein Nachbau:

```
python3 nachbau.py ../..  8766     # Passwort der Lehrkraft: geheim
python3 klasse_test.py             # ganze Klasse mit Neuladen, Funkloch und Nachzügler
python3 stoer_test.py              # Störfälle: Netz weg, Doppeltipp, Kind entfernen, Gerät zu
python3 fragen_test.py             # eigene Fragen: bauen, prüfen, freigeben, spielen
```

## Lizenzen

Fotos: siehe „Bildnachweis“ auf der Startseite. Schriften: Lilita One und Atkinson Hyperlegible, SIL Open Font License. 3D: three.js r128, MIT. QR-Code: qrcode-generator von Kazuhiko Arase, MIT.

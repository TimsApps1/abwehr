# Atomschmiede

Lernspiel für Chemie in Klasse 9 (G- und E-Kurs). Es begleitet die Reihe „Was die Welt zusammenhält“ vom Rätsel im Mineralwasser über Atombau und Periodensystem bis zu Ionen und Salzen.

- **Spiel für die Kinder:** `index.html`
- **Seite für die Lehrkraft:** `lehrer.html`

Das Spiel läuft im Browser, auch auf iPads. Bibliotheken und Schriften liegen im Projekt. Nach dem ersten Laden startet es auch ohne Netz.

## Die Bausteine

| Kapitel | Bausteine |
|---|---|
| 1 Der Fall Mineralwasser | Das Rätsel im Wasser |
| 2 Im Atom | Goldfolien-Versuch Teil 1 und Teil 2, Kern und Hülle, Elektronen abreißen, Aufträge der Schmiede, Isotope, Ordnung wie Mendelejew, Gesellenprüfung |
| 3 Die Familien | Natrium trifft Wasser, Das Gas-Rätsel, Chlor oder Chlorid?, Familientreffen |
| 4 Ionen und Salze | Die Ionen-Werkstatt, Das Geheimnis im Salz, Lauge trifft Säure, Zählen durch Wiegen (E-Kurs), Salz-Detektive, Zurück zum Etikett, Meisterprüfung |

Dazu kommen:

- **Die Akte Mineralwasser** mit zwei Fällen. Fall 1 ist die Leitfrage der Reihe, er wird im Baustein „Das Geheimnis im Salz“ gelöst. Fall 2 fragt nach dem weißen Rückstand, die Lösung kommt in „Zurück zum Etikett“. Sobald eine Akte angelegt ist, hängt sie als Pinnwand in der Übersicht.
- **Aufwärmen**: einmal am Tag drei Fragen zu früheren Themen, zuerst zu dem, was beim letzten Mal falsch war.
- **Feuerprobe**: Fragen aus allen geschafften Bausteinen bis zum ersten Fehler, mit eigenem Rekord. Fehler dort und im schnellen Familientreffen sieht die Lehrkraft nicht.
- **Wörterbuch** mit Partnerübung und „Wörter nachschlagen“ unter den Erklärseiten.
- **Album** mit Atomen und Stoffen, Sterne je Baustein, Ränge, Gesellenbrief und Meisterbrief. Eine Seite zählt höchstens einen Fehler. Wer die falsche Frage am Ende richtig wiederholt, bekommt ihn erlassen: Drei Sterne heißt, am Ende sitzt alles.
- **Halt in der Goldfolie, Teil 2**: Im Raum fehlt nach „Warum passt gerade dieses Modell?“ der Knopf „Weiter“, bis die Lehrkraft „Kern und Hülle“ öffnet. So bleibt die eigene Erklärung stehen, bevor das Spiel auflöst. Ohne Spielcode gibt es den Halt nicht.
- **Klassenrunde**: Alle spielen gleichzeitig dieselben Aufgaben. Vor dem Auflösen sieht die Lehrkraft, wie viele richtig liegen.

## Spielraum

Die Atomschmiede nutzt dieselbe Firebase-Datenbank und dasselbe Lehrer-Konto wie das Spiel „Abwehr“. Die Regeln der Datenbank stehen in der README von „Abwehr“ und gelten unverändert.

- Spielcodes haben hier 6 Ziffern, bei „Säurerest“ 4, bei „Abwehr“ 5 und beim „Nachtdienst“ 7. So bleiben die Räume getrennt.
- Die Lehrkraft schaltet jeden Baustein einzeln frei. Beim Öffnen eines Raums wählt sie, womit die Kinder anfangen: „Das Rätsel im Wasser“ oder Teil 1 des Goldfolien-Versuchs. Alles andere ist zu.
- Kinder schreiben nur ihren eigenen Eintrag. Die Rangliste sieht nur das Lehrer-Konto.
- Am Beamer steht „Diese Woche ganz vorn“, sobald sechs Kinder in der laufenden Woche Punkte haben, sonst die Gesamtwertung. Umschalten geht mit einem Tippen, die Woche beginnt montags.
- Unter „Alle Kinder“ lässt sich ein Spielname vorn verdecken. Das gilt nur auf dem Gerät der Lehrkraft.
- Ohne Spielcode geht der nächste Baustein auf, wenn der davor geschafft ist. Der Stand bleibt dann nur auf dem Gerät.
- Auf einem Gerät, auf dem die Lehrkraft angemeldet ist, ist ohne Spielcode alles offen. Der Knopf „Ansehen“ öffnet einen Baustein so, wie ihn die Kinder sehen, und speichert nichts.
- „Alle nach vorn“ hält das Spiel bei allen Kindern an, „Weiter spielen“ gibt es wieder frei.
- „Aushang drucken“ liefert Adresse, Spielcode und QR-Code auf einer Seite.
- Statistik für die ganze Klasse: „Stolperstellen“ (häufigste falsche Antworten), „Meisterprüfung“ (welches Thema sitzt, welches wackelt) und „Unsere Klasse“ (Fortschritt).
- Statistik je Kind: unter „Alle Kinder“ der Knopf „Lernstand“ (geschaffte und fehlende Bausteine, Meisterprüfung, Klassenrunden, Spieltage, letzte falsche Antworten). Dort gibt es auch alles als Tabelle.

Gespeichert werden je Kind: Spielername (kein echter Name), Punkte, Hilfe-Stufe, geschaffte Bausteine, die eigenen Zahlen aus dem Goldfolien-Versuch, die letzten falschen Antworten, das Ergebnis der Meisterprüfung, Spieltage, Klassenrunden und der Speicher-Code. „Spielraum schließen“ löscht alle Einträge des Raums.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Rahmen des Spiels, 3D-Atom, Übersicht, Kapitel 2, Klassenrunde |
| `bausteine.js` | Liste der Bausteine mit Titel, Thema, Minuten, passendem Zeitpunkt (`w`) und Hinweis für die Lehrkraft, beide Fälle der Akte, Stoffe im Album, Ränge, Themen der Meisterprüfung |
| `reihe/teile.js` | Seiten, die oft vorkommen: Vermutung, Merksatz, Paare, Lückentext, Gleichung, Zahl, Sortieren, Ladung, Merker zum Weitermachen |
| `reihe/labor.js` | Zeichenhilfen und Bühne für die Versuche, Pinnwand der Akte |
| `reihe/wasser.js` bis `reihe/fit.js` | je ein Baustein aus Kapitel 1, 3 und 4 |
| `reihe/worte.js`, `reihe/extra.js` | Wörterbuch, Vorlesen, Aufwärmen, Feuerprobe, Übungsrunden |
| `tasks.js` | Aufgaben der Klassenrunde, des Aufwärmens und der Übungsrunden. `m` nennt den Baustein, zu dem eine Aufgabe gehört |
| `lehrer.html` | Seite für die Lehrkraft |
| `net.js`, `config.js` | Verbindung zur Datenbank und ihre Adresse |
| `sw.js`, `manifest.webmanifest` | Start ohne Netz, Symbol für den Home-Bildschirm |
| `lib/` | three.js, Leuchteffekt, QR-Code, Schriften, Symbole, Lizenzen |

## Fotos in den Versuchen

Alles, was es in echt gibt, zeigt das Spiel als Foto: Gläser, Brenner, Waage, Flaschen, Pinnwand. Gezeichnet sind nur Atome, Ionen, Schalen und Beschriftungen.

- `lib/fotos/` enthält die Bilder (WebP mit durchsichtigem Grund), `reihe/fotos.js` ihre Maße. Eine Einheit ist ein Punkt der gedachten Spielfläche 800 × 640, der Nullpunkt ist die Mitte der Standfläche.
- `D.foto(g, name, x, y, {s, a, w, licht})` zeichnet ein Bild. Solange es noch lädt oder fehlt, zeichnet die Szene das Gerät von Hand. So fällt nie eine Szene aus.
- Die Geräte sind eigene 3D-Modelle (Blender, Python-Paket bpy). Die Skripte liegen in der Sicherung im Ordner `render`: `geraete.py` bis `geraete6.py` bauen und belichten, `packen.py` verkleinert, schreibt `reihe/fotos.js` und trägt neue Bilder in `sw.js` ein, `flamme.py` rechnet die Flamme.
- `e1` bis `e20` sind Alltagsfotos zu den Elementen. Sie sind mit KI erzeugt (Google Gemini), nur `e5` und `e18` sind eigene Modelle. Der Laborhintergrund `labor` ist auch mit KI erzeugt. Im Album steht ein Hinweis darauf.
- Ein geändertes Bild braucht einen neuen Namen, denn `lib/` liegt auf den iPads fest im Speicher.

## Einen Baustein ändern oder ergänzen

1. Texte und Aufgaben eines Bausteins stehen in seiner Datei unter `reihe/`. Jede Frage hat genau drei Antworten, die richtige trägt `ok:true`, die anderen einen Satz `why`.
2. Ein neuer Baustein bekommt eine Datei in `reihe/`, eine Zeile in `bausteine.js`, einen `<script>`-Eintrag in `index.html` und einen Eintrag in der Dateiliste von `sw.js`.
3. Lückentexte: Der erste Eintrag jeder Wortliste ist richtig, `tipps` enthält zu jeder Lücke einen Hinweis.
4. Dateien in `lib/` werden nie geändert. Eine neue Fassung bekommt einen neuen Namen, auch in der Dateiliste von `sw.js`.

## Wie eine Änderung auf die iPads kommt

Jedes Gerät hat das ganze Spiel gespeichert und startet damit sofort. Nach dem Start sieht der Browser im Hintergrund nach, ob sich eine Datei geändert hat. Dann speichert er alles neu, und die Startseite lädt sich einmal selbst neu. Dafür ist kein Handgriff nötig. Wer schon mitten im Spiel ist, bekommt die neue Fassung beim nächsten Start. Fehlt beim Holen eine Datei, bleibt die alte Fassung vollständig erhalten.

## Regeln für Inhalte

- Schalen bis Calcium: 2, 8, 8. Volle Schalen als Paare, außen die ersten vier Elektronen einzeln.
- Atome sind „ungeladen“. „Neutral“ heißt erst bei der Neutralisation: weder sauer noch alkalisch.
- Neutronenzahlen nur bei benannten Isotopen. Atommassen mit einer Nachkommastelle. Hauptgruppen römisch.
- Der Kern wird vor dem Goldfolien-Versuch nirgends gezeigt.
- Im Spiel stehen keine Daten aus einem Schuljahr und keine echten Namen.

Fremde Bestandteile und ihre Lizenzen: `lib/LIZENZEN.txt`.

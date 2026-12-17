# Atomschmiede

Lernspiel zum Atombau für Chemie Klasse 9 (E- und G-Kurs), passend zur Reihe „Was die Welt zusammenhält“. Bisher gibt es **Welt 1: Kern und Hülle** als Testversion.

- **Spiel:** `index.html`
- **Ansicht für die Lehrkraft** (Spielcode, QR-Code, Rangliste): `lehrer.html`

Das Spiel läuft im Browser, auch auf iPads. Es braucht eine Internetverbindung, weil die 3D-Bibliothek und die Schriften aus dem Netz geladen werden.

## Was die Kinder in Welt 1 tun

1. Ausprobieren, welches Teilchen das Element festlegt und was Neutronen bewirken (Protonen, Neutronen, Elektronen frei verändern).
2. Neun Atome bauen, von Helium bis Calcium. Erst die Verteilung der Elektronen auf die Schalen planen, dann prüfen. Das fertige Atom erscheint als drehbares 3D-Modell.
3. Vor Lithium und Natrium eine Vermutung abgeben, wohin das nächste Elektron kommt.
4. Am Ende den Merksatz bauen und ins Heft schreiben.

Drei Hilfe-Stufen im selben Spiel: ★ Merkhilfe immer sichtbar, ★★ Tipp auf Wunsch, ★★★ ohne Hilfe und mit Profi-Fragen. Fehler kosten keine Punkte. Punkte gibt es für richtige Lösungen, Treffer in Folge und richtige Begründungen.

Regeln und Merksatz folgen dem Wortlaut der Reihenplanung: Die 1. Schale fasst 2 Elektronen, die 2. Schale 8, die 3. Schale bis zum Calcium auch 8. Erst wenn eine Schale voll ist, wird die nächste besetzt. Atome sind „ungeladen“.

## Rangliste der Klasse

Die Atomschmiede nutzt **dieselbe Firebase-Datenbank und dasselbe Lehrer-Konto wie das Spiel „Abwehr“**. Es ist nichts neu einzurichten. Die Regeln der Datenbank stehen in der README von „Abwehr“ und gelten unverändert.

- Spielcodes der Atomschmiede haben **6 Ziffern**, die von „Abwehr“ 5. So bleiben die Räume getrennt.
- Wer in „Abwehr“ als Lehrkraft angemeldet ist, ist es auf demselben Gerät auch hier.
- Kinder können nur den eigenen Eintrag schreiben und keine Rangliste lesen. Die Rangliste sieht nur das Lehrer-Konto.

Gespeichert werden pro Spielraum: Spielername, Punkte, die Zahl der geschafften Aufträge, die Hilfe-Stufe und ein Zeitstempel. Keine echten Namen. „Spielraum schließen“ löscht alle Einträge des Raums.

Ohne Spielcode läuft das Spiel auch: Punkte, Rang und Rekord gelten dann nur für das einzelne Gerät.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das Spiel: Gestaltung, Inhalte und Ablauf in einer Datei |
| `lehrer.html` | Ansicht für die Lehrkraft |
| `net.js` | Verbindung zur Rangliste |
| `config.js` | Adresse der Datenbank |

## Geplant

Welt 2: Das Album wird zum Periodensystem. Welt 3: Elementfamilien mit echten Reaktionsvideos. Welt 4: Ionen und Ionengitter. Welt 5: Salz löst sich in Wasser. Später soll die Lehrkraft die Welten einzeln freischalten können.

Die Testanzeige oben rechts im Spiel (Bilder pro Sekunde) kommt wieder weg, sobald klar ist, wie flüssig die 3D-Ansicht auf den Schul-iPads läuft.

3D-Darstellung mit [three.js](https://threejs.org) (MIT-Lizenz).

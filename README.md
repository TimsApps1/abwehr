# Abwehr

Lernspiel zum Immunsystem für die 7. Klasse. Bisher gibt es **Mission 2: Die Soforthilfe** (unspezifische Abwehr: Fresszellen, Eiter, Entzündung, Fieber).

- **Spiel:** `index.html`
- **Ansicht für die Lehrkraft** (Spielcode, QR-Code, Rangliste): `lehrer.html`

Das Spiel läuft im Browser, auch auf iPads. Es braucht eine Internetverbindung, weil die 3D-Bibliothek und die Schriften aus dem Netz geladen werden.

## Rangliste

Ohne weitere Einrichtung speichert jedes Gerät seine eigene Rangliste (Spielername und Punkte, nur im Browser dieses Geräts).

Für eine **gemeinsame Rangliste der Klasse** braucht das Spiel eine Firebase Realtime Database mit Anmeldung (kostenloser Tarif reicht).

### Wer was darf

| | Lehrkraft | Schüler-Gerät | alle anderen |
|---|---|---|---|
| Anmeldung | E-Mail und Passwort | unsichtbar, ohne Passwort | keine |
| Rangliste lesen | ja | nein | nein |
| Eigenen Eintrag schreiben | – | ja, nur mit gültigem Spielcode | nein |
| Fremde Einträge ändern oder löschen | ja | nein | nein |
| Spielräume öffnen und schließen | ja | nein | nein |

Diesen Schutz setzen die Regeln der Datenbank durch, nicht die Webseite.

### Einrichtung

1. Auf <https://console.firebase.google.com> ein **neues, eigenes Projekt** anlegen. Nicht das Google-Projekt verwenden, in dem der Gemini-Schlüssel liegt.
2. Unter „Build → Authentication → Anmeldemethode" zwei Anbieter einschalten: **E-Mail/Passwort** und **Anonym**.
3. Unter „Authentication → Nutzer" das Lehrer-Konto anlegen (E-Mail-Adresse und ein starkes Passwort). In der Nutzerliste steht danach die **Nutzer-UID** dieses Kontos. Sie wird in Schritt 5 gebraucht.
4. Unter „Build → Realtime Database" eine Datenbank erstellen. Als Standort **Belgien (europe-west1)** wählen, im gesperrten Modus starten.
5. Unter „Realtime Database → Regeln" diese Regeln eintragen. `LEHRER_UID` an beiden Stellen durch die Nutzer-UID aus Schritt 3 ersetzen, dann veröffentlichen:

   ```json
   {
     "rules": {
       "rooms": {
         ".read": "auth.uid === 'LEHRER_UID'",
         ".write": "auth.uid === 'LEHRER_UID'",
         "$code": {
           "meta": {
             ".read": "auth != null"
           },
           "players": {
             "$pid": {
               ".write": "auth != null && auth.uid === $pid && root.child('rooms').child($code).child('meta').exists()",
               ".validate": "newData.hasChildren(['name','score']) && newData.child('name').isString() && newData.child('name').val().length <= 16 && newData.child('score').isNumber() && newData.child('score').val() <= 100000"
             }
           },
           "texts": {
             "$pid": {
               "$m": {
                 ".write": "auth != null && auth.uid === $pid && root.child('rooms').child($code).child('meta').exists()",
                 ".validate": "newData.hasChildren(['t']) && newData.child('t').isString() && newData.child('t').val().length <= 700"
               }
             }
           },
           "bonus": {
             "$pid": {
               ".read": "auth != null && auth.uid === $pid"
             }
           }
         }
       }
     }
   }
   ```

6. In `config.js` eintragen:
   - `db`: die Adresse der Datenbank (sie endet auf `firebasedatabase.app`)
   - `apiKey`: den „Web-API-Schlüssel" aus „Projekteinstellungen → Allgemein"

Danach zeigt das Spiel ein Feld „Spielcode der Klasse", und `lehrer.html` verlangt die Anmeldung.

Der Web-API-Schlüssel ist kein Passwort. Er steht bei jeder Firebase-Webseite öffentlich im Code und sagt nur, zu welchem Projekt die Seite gehört. Das Passwort des Lehrer-Kontos steht nirgends im Code.

Falls `lehrer.html` nach der Anmeldung meldet, dass das Konto die Rangliste nicht sehen darf, zeigt die Seite die Kennung des angemeldeten Kontos an. Genau diese gehört in die Regeln.

### Was gespeichert wird

Pro Spielraum: Spielername, Punkte, Sterne, ob die Mission beendet ist, und ein Zeitstempel. Keine echten Namen nötig, keine E-Mail-Adressen der Schüler. Für jedes Schüler-Gerät legt Firebase ein anonymes Konto ohne persönliche Angaben an. „Spielraum schließen" in der Lehrkraft-Ansicht löscht alle Einträge des Raums.

### Expertenmodus

In der Lehrkraft-Ansicht lässt sich der Expertenmodus pro Spielraum freischalten. Die Kinder sehen dann nach jeder Mission ein Fachwort und eine Schreibaufgabe und schicken ihren Text ab. In der Lehrkraft-Ansicht schlägt Gemini für jeden Text 0 bis 300 Punkte und eine kurze Rückmeldung vor. Erst wenn die Lehrkraft den Vorschlag übernimmt, zählen die Punkte in der Rangliste, und das Kind sieht Punkte und Rückmeldung.

- Der Gemini-Schlüssel wird in der Lehrkraft-Ansicht eingegeben und nur im Browser dieses Geräts gespeichert. Er steht nicht im Code.
- An Gemini gehen nur die Texte, keine Spielernamen.
- Schüler-Geräte können nur den eigenen Text schreiben und nur die eigene Bewertung lesen.

### Mehrere Missionen

Spielername und Spielcode gelten für alle Missionen. In der Rangliste der Klasse steht pro Kind die Summe der besten Punkte aus allen gespielten Missionen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html`, `game.js` | Mission 2: unspezifische Abwehr (Fresszellen, Entzündung, Fieber) |
| `mission3.html`, `game3.js` | Mission 3: spezifische Abwehr, Teil 1 (Antigen, T-Helferzellen, Killerzellen) |
| `mission4.html`, `game4.js` | Mission 4: spezifische Abwehr, Teil 2 (B-Zellen, Plasmazellen, Antikörper) |
| `progress.js`, `nav.js` | Gemeinsamer Spielstand und Missionsauswahl |
| `experte.js` | Expertenmodus: Aufgaben und Textfeld |
| `ui.js` | Bedienhilfen für alle Missionen: Vorlesen, Pause, Fragenzähler |
| `net.js` | Verbindung zur Rangliste |
| `config.js` | Adresse der Datenbank |
| `style.css` | Gestaltung |
| `images/`, `audio/` | Bilder und eingesprochene Texte, mit Gemini erzeugt |

3D-Darstellung mit [three.js](https://threejs.org) (MIT-Lizenz).

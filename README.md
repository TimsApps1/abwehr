# Abwehr

Lernspiel zum Immunsystem für die 7. Klasse. Bisher gibt es **Mission 2: Die Soforthilfe** (unspezifische Abwehr: Fresszellen, Eiter, Entzündung, Fieber).

- **Spiel:** `index.html`
- **Ansicht für die Lehrkraft** (Spielcode, QR-Code, Rangliste): `lehrer.html`

Das Spiel läuft im Browser, auch auf iPads. Es braucht eine Internetverbindung, weil die 3D-Bibliothek und die Schriften aus dem Netz geladen werden.

## Rangliste

Ohne weitere Einrichtung speichert jedes Gerät seine eigene Rangliste (Spielername und Punkte, nur im Browser dieses Geräts).

Für eine **gemeinsame Rangliste der Klasse** braucht das Spiel eine kleine Datenbank. Vorgesehen ist eine Firebase Realtime Database (kostenloser Tarif reicht).

1. Auf <https://console.firebase.google.com> ein Projekt anlegen.
2. Im Projekt unter „Build → Realtime Database" eine Datenbank erstellen. Als Standort **Belgien (europe-west1)** wählen.
3. Unter „Regeln" diese Regeln eintragen und veröffentlichen:

   ```json
   {
     "rules": {
       "rooms": {
         "$code": {
           ".read": true,
           ".write": true,
           "players": {
             "$pid": {
               ".validate": "newData.hasChildren(['name','score']) && newData.child('name').isString() && newData.child('name').val().length <= 16 && newData.child('score').isNumber() && newData.child('score').val() <= 100000"
             }
           }
         }
       }
     }
   }
   ```

4. Die Adresse der Datenbank (sie endet auf `firebasedatabase.app`) in `config.js` bei `db` eintragen.

Danach zeigt das Spiel ein Feld „Spielcode der Klasse", und `lehrer.html` kann Spielräume öffnen.

### Was gespeichert wird

Pro Spielraum: Spielername, Punkte, Sterne, ob die Mission beendet ist, und ein Zeitstempel. Keine echten Namen nötig, keine Anmeldung, keine E-Mail-Adressen. „Spielraum schließen" in der Lehrkraft-Ansicht löscht alle Einträge des Raums.

Die Datenbank ist nicht durch Passwörter geschützt: Wer den Spielcode kennt, kann Einträge dieses Raums lesen und ändern. Für Spitznamen und Punktzahlen im Unterricht ist das vertretbar, für persönliche Daten nicht.

## Dateien

| Datei | Inhalt |
|---|---|
| `game.js` | Spiel, 3D-Szene, Wissenstafeln, Quiz |
| `net.js` | Verbindung zur Rangliste |
| `config.js` | Adresse der Datenbank |
| `style.css` | Gestaltung |
| `images/`, `audio/` | Bilder und eingesprochene Texte, mit Gemini erzeugt |

3D-Darstellung mit [three.js](https://threejs.org) (MIT-Lizenz).

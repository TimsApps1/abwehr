// Einstellungen für die gemeinsame Rangliste der Klasse (siehe README.md).
//
// Die Atomschmiede nutzt dieselbe Firebase-Datenbank und dasselbe Lehrer-Konto wie das Spiel „Abwehr“.
// db:     Adresse der Firebase Realtime Database
// apiKey: „Web-API-Schlüssel“ aus den Projekteinstellungen von Firebase.
//         Dieser Schlüssel ist kein Passwort und darf öffentlich sein. Den Schutz übernehmen die Regeln der Datenbank.
//
// Bleiben beide leer, läuft das Spiel ohne Spielcode: Punkte und Rang gelten dann nur für das einzelne Gerät.
window.ATOM_CONFIG = {
  db: "https://abwehr-rangliste-default-rtdb.europe-west1.firebasedatabase.app",
  apiKey: "AIzaSyA27DQjSTDTwlkd-1VTRT58BSHVhe29VlY"
};

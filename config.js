// Einstellungen für die gemeinsame Rangliste der Klasse (siehe README.md).
//
// db:     Adresse der Firebase Realtime Database, zum Beispiel
//         https://mein-projekt-default-rtdb.europe-west1.firebasedatabase.app
// apiKey: "Web-API-Schlüssel" aus den Projekteinstellungen von Firebase.
//         Dieser Schlüssel ist kein Passwort und darf öffentlich sein. Den Schutz übernehmen die Regeln der Datenbank.
//
// Bleiben beide leer, läuft das Spiel ohne Spielcode: Die Rangliste gilt dann nur für das einzelne Gerät.
window.ABWEHR_CONFIG = {
  db: "https://abwehr-rangliste-default-rtdb.europe-west1.firebasedatabase.app",
  apiKey: "AIzaSyA27DQjSTDTwlkd-1VTRT58BSHVhe29VlY"
};

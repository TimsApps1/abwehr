// Einstellungen für den Klassenraum (siehe LIESMICH.md).
//
// Der Nachtdienst nutzt dieselbe Firebase-Datenbank und dasselbe Lehrer-Konto wie
// „Abwehr" und die „Atomschmiede". Es ist nichts neu einzurichten, und an den
// bestehenden Regeln der Datenbank muss nichts geändert werden.
//
// db:     Adresse der Firebase Realtime Database
// apiKey: „Web-API-Schlüssel" aus den Projekteinstellungen von Firebase.
//         Dieser Schlüssel ist kein Passwort und darf öffentlich sein.
//         Den Schutz übernehmen die Regeln der Datenbank.
//
// Bleiben beide leer, läuft die App ohne Klassenraum: Sterne, Noten und
// Statistiken gelten dann nur für das einzelne Gerät.
window.ND_CONFIG = {
  db: "https://abwehr-rangliste-default-rtdb.europe-west1.firebasedatabase.app",
  apiKey: "AIzaSyA27DQjSTDTwlkd-1VTRT58BSHVhe29VlY"
};

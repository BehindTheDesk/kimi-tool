// Zugangsdaten des Firebase-Projekts (öffentlich, kein Geheimnis: geschützt wird über Login und Firestore-Regeln).
// Gleiches Projekt wie die Concierge-Seite, die Daten des Kimi Tools liegen getrennt unter kimi/data.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDL7YhOVTiqQU50z0aYEQjeTEsnAnsxgm8",
  authDomain: "concierge-tool.firebaseapp.com",
  projectId: "concierge-tool",
  storageBucket: "concierge-tool.firebasestorage.app",
  messagingSenderId: "896993166892",
  appId: "1:896993166892:web:e1e84d7d55b5f9ca5f3389"
};
// Wer das Kimi Tool benutzen darf, als SHA-256 der E-Mail in Kleinbuchstaben (damit die Adresse hier nicht im Klartext steht).
// Der echte Schutz sind die Firestore-Regeln (Bereich kimi, nur Kims bestätigte Adresse).
window.KIMI_HASHES = ["5c4cfc000922dde7ffdef9ea5802c1f8759db2f074fbbc3c281cfa22aade64b2"];

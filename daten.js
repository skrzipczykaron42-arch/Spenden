/* =====================================================================
   HIER TRÄGST DU DEINEN SPENDENSTAND EIN
   ---------------------------------------------------------------------
   Nur die Zahlen bzw. Texte zwischen den Anführungszeichen ändern,
   speichern, fertig. Die Website aktualisiert den Kreis automatisch.
   Beträge als ganze Zahl ohne Punkt, ohne Euro-Zeichen: 1250, nicht 1.250 €
   ===================================================================== */

window.SPENDENSTAND = {
  gesammelt: 0,              // bisher eingegangene Spenden in Euro
  ziel: 4500,                // dein Spendenziel in Euro
  unterstuetzer: 0,          // Anzahl Menschen, die schon gespendet haben (0 = nicht anzeigen)
  aktualisiert: "21.12.2026" // Datum deiner letzten Aktualisierung
};

/* =====================================================================
   DEINE KONTAKTDATEN (leer lassen = wird auf der Seite nicht angezeigt)
   ===================================================================== */

window.KONTAKT = {
  email: "",      // z. B. "aron@beispiel.de"
  telefon: "",    // z. B. "+49 170 1234567" (wird auch als WhatsApp-Link benutzt)
  instagram: ""   // z. B. "aron.in.kenia" (ohne @)
};

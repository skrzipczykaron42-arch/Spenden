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
  email: "aronskrzipczyk@icloud.com",
  telefon: "+49 176 32564147",   // wird als WhatsApp-Link (ohne vorgeschriebene Nachricht) benutzt
  instagram: "aron_skr"
};

/* =====================================================================
   TITELFOTO (optional)
   Leer = die gezeichnete Kenia-Landschaft wird angezeigt.
   Mit Foto: Bild in den Ordner "bilder" legen und hier eintragen,
   z. B. "bilder/aron.jpg" (am besten Hochformat)
   ===================================================================== */

window.SEITE = {
  titelfoto: ""
};

/* =====================================================================
   SPENDENFORMULAR
   Leer = das Formular wird auf der Website nicht angezeigt.
   Hier kommt die Web-App-URL deiner Google-Tabelle rein, sie endet mit /exec.
   Wie du sie bekommst, steht in spendenliste/ANLEITUNG.md
   ===================================================================== */

window.FORMULAR = {
  url: "https://script.google.com/macros/s/AKfycbyhE2wIN-U1_vk5SdwSfcGc-9jpIWEXsdVH81nQjIqJ_TUzqgVOuPFVk1fcg43ohslhPg/exec"
};

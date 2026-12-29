/**
 * Spendenliste – nimmt die Einträge aus dem Formular der Website an
 * und schreibt sie in diese Google-Tabelle. Einrichtung: siehe ANLEITUNG.md
 *
 * @OnlyCurrentDoc
 */
const BLATT = "Spenden";
const SPALTEN = ["Eingetragen am", "Vorname", "Nachname", "Firma / Organisation", "Straße und Hausnummer", "PLZ", "Ort", "Land",
  "E-Mail", "Betrag in €", "Rhythmus", "Bescheinigung gewünscht", "Bemerkung", "Geldeingang bestätigt"];

// Einmal ausführen: legt die Tabelle an und fragt nach der Berechtigung.
function einrichten() { blatt_(); }

function doGet() { return antwort_({ ok: true, info: "Die Spendenliste ist bereit." }); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return antwort_({ ok: true });            // Falle für Spam-Programme
    const t = (k, max) => String(d[k] == null ? "" : d[k]).trim().slice(0, max);
    const wunsch = d.bescheinigung === true;
    const betrag = Math.round(Number(d.betrag) * 100) / 100;

    const fehlt = ["vorname", "nachname", "email"].concat(wunsch ? ["strasse", "plz", "ort"] : []).filter(k => !t(k, 200));
    if (fehlt.length) return antwort_({ ok: false, fehler: "Es fehlen Angaben." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t("email", 200))) return antwort_({ ok: false, fehler: "Die E-Mail-Adresse stimmt nicht." });
    if (!(betrag >= 1 && betrag <= 100000)) return antwort_({ ok: false, fehler: "Der Betrag stimmt nicht." });
    if (d.einverstanden !== true) return antwort_({ ok: false, fehler: "Die Einwilligung fehlt." });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      // Derselbe Eintrag wird nicht doppelt gespeichert, wenn jemand erneut auf Senden tippt.
      const cache = CacheService.getScriptCache(), id = "id-" + t("id", 60);
      if (cache.get(id)) return antwort_({ ok: true });

      const s = blatt_(), z = s.getLastRow() + 1;
      const zeile = [new Date(), text_(t("vorname", 80)), text_(t("nachname", 80)), text_(t("firma", 120)),
        text_(wunsch ? t("strasse", 120) : ""), text_(wunsch ? t("plz", 12) : ""), text_(wunsch ? t("ort", 80) : ""), text_(wunsch ? t("land", 60) : ""),
        text_(t("email", 200)), betrag, d.rhythmus === "monatlich" ? "monatlich" : "einmalig", wunsch ? "ja" : "nein", text_(t("bemerkung", 500)), ""];
      const r = s.getRange(z, 1, 1, SPALTEN.length);
      r.setNumberFormats([SPALTEN.map((_, i) => i === 0 ? "dd.mm.yyyy hh:mm" : i === 9 ? "#,##0.00" : "@")]);  // Text, damit PLZ wie 01067 stimmen
      r.setValues([zeile]);
      SpreadsheetApp.flush();
      cache.put(id, "1", 21600);
    } finally { lock.releaseLock(); }
    return antwort_({ ok: true });
  } catch (err) {
    console.error(err);
    return antwort_({ ok: false, fehler: "Das Speichern hat nicht geklappt." });
  }
}

function blatt_() {
  const mappe = SpreadsheetApp.getActiveSpreadsheet();
  let s = mappe.getSheetByName(BLATT);
  if (!s) s = mappe.insertSheet(BLATT, 0);
  if (s.getLastRow() === 0) {
    s.getRange(1, 1, 1, SPALTEN.length).setValues([SPALTEN]).setFontWeight("bold").setBackground("#1f4b31").setFontColor("#ffffff");
    s.setFrozenRows(1);
  }
  return s;
}

// Eingaben, die wie eine Formel beginnen, bleiben reiner Text.
function text_(v) { return /^[=+\-@']/.test(v) ? "'" + v : v; }

function antwort_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

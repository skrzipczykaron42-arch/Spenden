# Spendenliste einrichten (einmalig, am Computer)

Das Formular auf der Website erscheint erst, wenn du diese Schritte gemacht hast.

1. Öffne <https://sheets.new> und melde dich mit deinem Google-Konto an. Nenne die Tabelle „Spendenliste“.
2. Klicke auf **Erweiterungen → Apps Script**. Lösche den Code, der dort steht, und füge den ganzen Inhalt von `Code.gs` ein. Speichern.
3. Wähle oben die Funktion **einrichten** und klicke auf **Ausführen**. Google fragt nach einer Berechtigung. Weil das Skript dein eigenes ist, erscheint eventuell „Google hat diese App nicht überprüft“: **Erweitert → … öffnen → Zulassen**.
4. Klicke auf **Bereitstellen → Neue Bereitstellung**, Typ (Zahnrad) **Web-App**:
   - Ausführen als: **Ich**
   - Zugriff: **Jeder** (nicht „Jeder mit Google-Konto“)
5. Kopiere die **Web-App-URL** (sie endet mit `/exec`) und trage sie in `daten.js` bei `FORMULAR` → `url` ein.
6. Mach auf der Website einen Testeintrag und lösche danach die Zeile in der Tabelle.

„Jeder“ heißt nur: Jeder darf das Formular abschicken. Die Tabelle selbst siehst nur du.

## Als Excel-Datei verschicken

In der Tabelle: **Datei → Herunterladen → Microsoft Excel (.xlsx)**

## Wichtig

- Gib die Tabelle nicht öffentlich frei und lade sie nicht bei GitHub hoch.
- Ein Eintrag heißt nur, dass jemand spenden will. Ob das Geld da ist, weiß nur worldwide volunteers. Dafür gibt es die Spalte „Geldeingang bestätigt“.
- Lösche die Daten, wenn du sie nicht mehr brauchst (auf der Website steht: spätestens Ende 2028).
- Wenn du `Code.gs` später änderst: **Bereitstellen → Bereitstellungen verwalten → Bearbeiten → Neue Version**. So bleibt die URL gleich.

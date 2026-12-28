PKV Manager – Version 1.2.1

Änderungen gegenüber 1.1.0:
- Eigenes Feld für die Rechnungsnummer.
- OCR-Erkennung für Rechnungsnummern, u. a. aus „Rechnung-Original <Nummer>“.
- Rechnungsnummer wird in der verschlüsselten Datenbank gespeichert und beim Bearbeiten wieder angezeigt.
- Original- und optimierte Bildvorschau lassen sich groß öffnen.
- Manuelle Bildbearbeitung: 90-Grad-Drehung und frei markierbarer Zuschnitt.
- Die OCR verwendet das manuell bearbeitete und anschließend automatisch optimierte Bild.
- Das unveränderte Original wird weiterhin als Originaldokument verschlüsselt gespeichert.
- Offline-Cache wurde auf Version 1.2.1 aktualisiert.

Installation:
Die Dateien index.html und sw.js im GitHub-Hauptverzeichnis ersetzen.
Die Datei ocr-assets.tar.gz bleibt unverändert und muss nicht erneut hochgeladen werden.
Icons und manifest.webmanifest bleiben ebenfalls unverändert.

Wichtig:
Die Anwendung speichert Daten lokal verschlüsselt. Diese Entwicklungsfassung ist nicht unabhängig sicherheitsauditiert. Vor produktiver Nutzung mit echten Gesundheits- und Rechnungsdaten ist eine Sicherheitsprüfung erforderlich.

Version 1.2.1: Neues PKV-Manager-App-Logo für PWA, iPhone-Startbildschirm und maskable Icons.

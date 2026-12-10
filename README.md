# iPad-Führerschein

Übungs-App zum Methodentraining iPad, Jahrgang 7 (Oberschule Niedersachsen).

21 Module in 6 Stationen, alle als Simulatoren: Gesten, Einstellungen, Kontrollzentrum,
Home-Bildschirm, Dateien, Kamera, Safari, IServ, Passwörter, Keynote, Pages, Scanner,
Split View (Stand iPadOS 26/27: "Apps als Fenster"), Widgets. Die App prüft jede Handlung selbst,
es wird nichts abgehakt. Wer alle 6 Stationen geschafft hat, bekommt die Urkunde; danach
öffnet sich die freiwillige Bonus-Werkstatt mit 10 weiteren Modulen.

- **Keine Konten, kein Server, keine Datenübertragung.** Der Lernfortschritt liegt
  ausschließlich lokal auf dem Gerät (`localStorage`).
- **Läuft offline**, sobald sie einmal mit Netz geöffnet wurde (Service Worker).
- **Eine einzige HTML-Datei** plus Icons und Manifest.

## Veröffentlichen (GitHub Pages)

Einmalig, damit die iPads eine https-Adresse haben. Über http sperrt Safari sowohl
den Offline-Betrieb als auch den dauerhaften Speicher.

1. Auf github.com ein neues Repository anlegen, zum Beispiel `ipad-fuehrerschein`.
   Sichtbarkeit **public** (GitHub Pages braucht das im kostenlosen Tarif).
2. Diesen Ordner hochladen. Entweder per Drag-and-drop im Browser oder so:

   ```
   git remote add origin https://github.com/DEINNAME/ipad-fuehrerschein.git
   git branch -M main
   git push -u origin main
   ```

3. Im Repository unter **Settings → Pages** als Quelle `main` und `/ (root)` wählen.
   Nach ein bis zwei Minuten steht die Adresse dort.
4. Die Adresse in `..\Verteilung\app_url.txt` eintragen, dann:

   ```
   python ..\Verteilung\make_webclip.py --schule "Name der Schule"
   node ..\create_materials_v5.js
   ```

   Damit entstehen das Web-Clip-Profil fürs MDM, der QR-Code und alle Dokumente
   mit der richtigen Adresse.

## Nach jeder Änderung an der App

In `sw.js` die Zeile `const VERSION = 'v5.3';` hochzählen, zum Beispiel auf `'v5.4'`.

Ohne das behalten die iPads durch den Offline-Speicher dauerhaft die alte Fassung.
Nach dem Hochladen genügt zweimaliges Öffnen der App auf dem Gerät.

## Aufbau von index.html

| Bereich | Was dort steht |
|---|---|
| `PLATTFORM` | Name der Schulplattform, wirkt auf Station 3 und alle Texte |
| `STATIONS` | Alle Inhalte: Stationen, Module, Aufträge. Hier werden Texte geändert. |
| `VIEWS` | Ordnet jedem Modultyp seine Simulator-Funktion zu |
| `App.simOk` / `App.simNo` | Auftrag geschafft bzw. falsche Handlung mit Erklärung |
| Fortschritts-Code | `codeMake`, `codeParse`, `codeApply` samt Prüfsumme |

## Hintergrundbild

`bg-panorama.jpg` ist die Tapete hinter der App und gleichzeitig das Hintergrundbild
im Home-Bildschirm- und Kontrollzentrum-Simulator. Eigenes Foto: Datei gleichen
Namens in den App-Ordner legen (JPG, quer, ideal 2732 x 2048 px, unter 1 MB).
Das Motiv muss dunkel sein: Seit V5.3 stehen Überschriften, Rubriken und Links
in heller Schrift direkt auf dem Bild, ein heller Hintergrund macht sie unlesbar.
Nach dem Tausch die VERSION in `sw.js` hochzählen. Die IServ-Ansicht bleibt
bewusst ohne Bild, weil sie die Weboberfläche nachbaut.

Fortschritt zurücksetzen (versteckt): 5-mal schnell auf den Titel
„iPad-Führerschein“ im Startbildschirm tippen.

## Lokal testen

```
python -m http.server 8123
```

Dann `http://localhost:8123` öffnen. Über localhost funktioniert der Service Worker,
über `http://192.168.x.x` nicht.

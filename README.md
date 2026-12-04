# Tien Übersetzer (installierbare App)

Übersetzer Vietnamesisch ⇄ Deutsch / Englisch. Online übersetzt Claude über einen sicheren Vermittler (`api/translate.js`),
offline nutzt die App ein Sprachpaket (`packs/vi-de-en-v1.json`, 180 Sätze, 120 Wörter), das einmal heruntergeladen wird.

## Teile
- `index.html`, `app.js`: die App (läuft auf dem iPhone über Safari → „Zum Home-Bildschirm“)
- `sw.js`, `manifest.webmanifest`, `icons/`: machen die App installierbar und offline startfähig
- `api/translate.js`: Vermittler auf Vercel; nur er kennt den Claude-Schlüssel
- `scripts/phrases.py`: erzeugt das Sprachpaket

## Einstellungen auf Vercel (Umgebungsvariablen)
- `ANTHROPIC_API_KEY`: der Claude-Schlüssel (aus console.anthropic.com, mit monatlichem Ausgabenlimit)
- `APP_CODE`: ein frei gewähltes Passwort; Tien gibt es einmal in der App ein
- `ELEVENLABS_API_KEY` (optional): Spracherkennung über ElevenLabs; ohne ihn nutzt die App die iPhone-Erkennung

## Foto-Übersetzung
`api/photo.js` nimmt ein verkleinertes Foto (JPEG, max. 1600 px) und lässt Claude den Text lesen und übersetzen. Nutzt dieselben Umgebungsvariablen wie `api/translate.js` (ANTHROPIC_API_KEY, APP_CODE).

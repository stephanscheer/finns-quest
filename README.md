# Finns Quest – Das Land der verlorenen Buchstaben

Ein Lese-Abenteuer für Kinder in der 2. Klasse. Finn findet auf Omas Dachboden eine Karte ins Land Lesanien, in dem der Kobold Krakel die Buchstaben stiehlt. Wer weiterkommen will, muss lesen: Jede Seite endet mit Antworten zur Auswahl, Rätsel lassen sich nur durch genaues Lesen lösen. Ein typischer Durchlauf dauert gut eine Stunde.

**Spielen:** https://stephanscheer.github.io/finns-quest/

## Auf dem Tablet installieren

1. Link in Chrome öffnen und warten, bis „Neues Spiel“ erscheint.
2. Menü **⋮** → **„App installieren“** (oder „Zum Startbildschirm hinzufügen“).
3. Die App startet im Vollbild und läuft danach auch ohne Internet.

Für das Vorlesen beim Antippen eines Worts muss auf dem Tablet eine deutsche Stimme installiert sein (Android-Einstellungen → Text-in-Sprache).

## Spielstand

Wird automatisch gespeichert: nach jeder Antwort, beim Verlassen der App und regelmäßig während des Spielens. Beim nächsten Start geht es mit „Weiterspielen“ genau dort weiter.

Der Spielstand liegt nur auf dem Gerät. Deinstallieren der App oder Löschen der Websitedaten in Chrome löscht ihn. Updates des Spiels behalten ihn.

## Eltern-Menü

Zahnrad oben rechts **3 Sekunden gedrückt halten**. Dort gibt es:

- gelesene Wörter, Spielzeit und Fortschritt
- die Wörter, die sich das Kind vorlesen ließ
- Name auf der Urkunde, Schriftgröße, Silben in Blau und Rot, Vorlesen an/aus, Antworten mischen
- Kapitel springen und Spielstand löschen

## Entwicklung

Voraussetzung: Node 24.

```sh
npm install
npm run dev      # Entwicklungsserver, auch im WLAN erreichbar (Port 5173)
npm run check    # Typprüfung
npm test         # Tests, inklusive Prüfung der ganzen Geschichte
npm run stats    # Länge der Geschichte: Wörter, Seiten, Lesezeit
npm run build    # fertige App nach dist/
```

Über den Entwicklungsserver läuft das Spiel im WLAN, ist dort aber nicht installierbar und nicht offline nutzbar. Dafür braucht Chrome HTTPS.

### Aufbau

| Pfad | Inhalt |
|---|---|
| `src/story/` | Die Geschichte: Intro und ein Modul pro Kapitel |
| `src/engine/` | Spiellogik, Speichern, Prüfung der Geschichte (`validator.ts`, `lint.ts`) |
| `src/ui/` | Oberfläche, Eltern-Menü, Urkunde, Silben, Vorlesen |
| `public/img/` | Die Bilder als WebP |
| `docs/bilder.json` | Prompts, Figuren und gewählte Variante je Bild |
| `docs/bildstil.md` | Bildstil und Regeln für die Bilder |
| `SPEC.md` | Spezifikation mit Regeln (§V) und Aufgaben (§T) |

### Geschichte bearbeiten

Jede Seite ist ein Objekt in `src/story/kapitel<N>.ts`: `id`, `text` (Absätze), optional `bild`, und `wahl` mit den Antworten. Eine Antwort ohne `ziel` gibt einen `hinweis` und lässt das Kind auf der Seite. Mit `effekte` und `wenn` lassen sich Gegenstände, Flags und goldene Buchstaben setzen und abfragen (Typen in `src/story/types.ts`).

`npm test` prüft danach die ganze Geschichte: keine Sackgassen, jede Seite erreichbar, Satz- und Seitenlängen eingehalten, alle Bilder vorhanden.

### Bilder erzeugen

Die Bilder entstehen lokal mit FLUX.1 [schnell] über [mflux](https://github.com/filipstrand/mflux) (Apple Silicon).

```sh
python3 scripts/bilder.py gen [id ...]     # Varianten nach bilder-roh/
python3 scripts/bilder.py sheet [id ...]   # Kontaktbogen zum Vergleichen
python3 scripts/bilder.py export           # gewählte Variante → public/img/, Icons → public/icons/
```

Die gewählte Variante steht pro Bild in `docs/bilder.json`. Bilder dürfen keine Schrift enthalten, weil FLUX dort erfundene Wörter malt, die das Kind dann liest.

## Veröffentlichen

Jeder Push auf `main` testet, baut und veröffentlicht das Spiel per GitHub Actions auf GitHub Pages (`.github/workflows/pages.yml`). Die installierte App holt sich das Update beim nächsten Start mit Internet.

## Lizenzen

Schrift: [Andika](https://software.sil.org/andika/) von SIL, SIL Open Font License (`public/fonts/OFL.txt`).

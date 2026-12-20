# SPEC — Finns Quest

## §G Ziel

Browser-Textadventure für Finn (8, 2. Klasse) → Lesen üben durch Lesen-müssen. Intro m. Bildern, dann Seiten m. kurzem Text + Antwortwahl. Spielzeit v1 ≈ 1–1,5 h, erweiterbar → 3 h.

## §C Rahmen

- Plattform: Browser, statische Dateien, ⊥ Backend. Zielgerät: Samsung Galaxy Tab S5e (Android, Chrome, 10,5", 2560×1600, CSS-Viewport ≈ 1280×800 quer / 800×1280 hoch). Laptop nur Entwicklung/Test.
- Tablet: als installierte Web-App (PWA via Chrome „Zum Startbildschirm hinzufügen“, Vollbild, eigenes Icon). Hoch- & Querformat, Quer bevorzugt. ⊥ Hover-Abhängigkeit, ⊥ Tastatur nötig.
- Vorlesen auf Tablet: Google-Sprachausgabe Deutsch ! offline installiert (Android-Einstellungen → Text-in-Sprache), sonst Wort-Vorlesen still aus.
- Hosting: lokal (`npm run preview -- --host` → LAN), ? später GitHub Pages. Nach 1. Laden komplett offline (Service Worker cached alles).
- Service Worker & PWA-Installation brauchen HTTPS | localhost. LAN-HTTP (`http://<mac>.local:4173`) → Spiel läuft, aber ⊥ offline & ⊥ Installation, außer Chrome-Flag `unsafely-treat-insecure-origin-as-secure` auf Tablet. Dauerhaft ∴ HTTPS-Hosting (GitHub Pages | Cloudflare Pages).
- `base: "./"` → `dist/` läuft unter jedem Pfad.
- Spielstand hängt an Origin (Adresse) → Adresswechsel = neuer Spielstand.
- Stack: Vite + TypeScript, Vanilla DOM (⊥ Framework), Vitest. Boring > clever.
- Sprache Spiel: Deutsch. Zielgruppe Leseniveau Mitte 2. Klasse.
- Text: kurze Sätze, Alltagswörter, ⊥ Fremdwörter ohne Erklärung, Druckschrift (keine Schreibschrift).
- Schrift: `Andika` (SIL, OFL, für Leseanfänger) lokal gebündelt, ≥ 24px, Zeilenabstand ≥ 1.6.
- Kein Druck: ⊥ Zeitlimit, ⊥ Game Over, ⊥ Punkteabzug. Falsche Wahl → sanfte Folge | Hinweis, Spiel geht weiter.
- Sitzungen kurz (10–20 min) → Autosave, Kapitel als Pausenpunkte.
- Datenschutz: ⊥ Tracking, ⊥ externe Requests zur Laufzeit, ⊥ Accounts. Daten nur `localStorage`.
- Lesezeit-Annahme: 40 Wörter/min (konservativ, 2. Klasse) → 1 h ≈ 2400 Wörter auf gespieltem Pfad.
- Umfang v1: 5 Kapitel à ≈ 12–18 min. Gemessen (`npm run stats`, 2026-12-19): 81 Seiten, 2884 Wörter gesamt, typischer Durchlauf ≈ 2300 Wörter ≈ 70 min, kürzester ≈ 2000 Wörter. Ausbau → 3 h: weitere Kapitel | Nebenwege.
- Bilder: Agent erzeugt selbst, lokal auf Mac m. FLUX.1 [schnell] (Apache 2.0) via `mflux-generate`, Modell `mflux-community/flux-1-schnell-mflux-q8`, 4 Steps, ≈ 40–60 s/Bild. Pro Bild mehrere Seeds → Agent wählt vor, Stephan entscheidet. Prompt + Seed pro Bild festgehalten → reproduzierbar.
- Bildformat: Erzeugung 1216×768 (≈ 16:10 wie Tablet), Ausgabe `webp` ≤ 300 KB, ? Hochskalierung ×1,5 für 2560er Display. Intro 4–6 Bilder, ≥ 1 Bild/Kapitel.
- FLUX schnell kennt kaum Negativ-Prompts → Unerwünschtes positiv ausschließen („realistic child proportions, natural-sized eyes“) statt „no chibi“.
- Risiko: Finn auf ∀ Bildern gleich aussehend schwer ohne LoRA → fester Steckbrief-Text, viele Seeds, Auswahl; ? später LoRA.
- Bildstil: ⊥ babyhaft. Gewählt: „Concept-Art, dunkel“ (Fantasy-Concept-Art, Matte Painting, Volumenlicht, tiefe Schatten, realistische Proportionen). Referenz `public/img/k1-truhe.webp`. ⊥ Chibi, ⊥ Riesenaugen, ⊥ Pastell-Bonbonfarben, ⊥ Kleinkind-Cartoon. Gruselig ok bis „spannend“, ⊥ Horror.
- Stilprobe-Befund: „graphic novel“, „watercolor“, „gouache“, „storybook“ → FLUX liefert Anime-Kulleraugen ∴ ⊥ verwenden.
- Finn-Figur: hellblonde wirre Haare (! blond, Stephan 2026-12-19), grüne Kapuzenjacke, brauner Rucksack. Text in `docs/bilder.json` `figuren.finn` → wortgleich in ∀ Prompts. Weitere feste Figuren dort: Oma, Rabe Rufus, Brückentroll, Krakel.
- UI-Stil passend: ⊥ Comic-Schriften, ⊥ Regenbogenfarben; ruhige, dunkle Abenteuer-Optik (Pergament/Karte, Holz, Nacht), Text auf hellem Grund gut lesbar.
- Ton Text: einfache Wörter, aber ⊥ kindisch. Finn mutig & clever, ⊥ Verniedlichungen-Flut.
- Story: Finn findet auf Omas Dachboden Karte ins Land Lesanien. Buchstabendieb klaut Buchstaben → Schilder, Bücher, Zaubersprüche kaputt. Finn sammelt Buchstaben zurück. Kapitel: 1 Dachboden & Karte, 2 Wörterwald, 3 Fluss & Brückentroll (Rätsel), 4 Nebelburg, 5 Buchstabendieb (Finale, versöhnlich).
- Nicht-Ziele v1: Freitext-Eingabe/Parser, Sound/Musik, Mehrspieler, Ranglisten, In-App-Käufe, Story-Editor-UI.

## §I Schnittstellen

cmd: `npm run dev` → Dev-Server :5173, im LAN erreichbar
cmd: `npm run build` → `dist/` statisch
cmd: `npm run preview -- --host` → LAN-URL fürs Tablet
cmd: `npm run check` → `tsc --noEmit`
cmd: `npm test` → Vitest inkl. Story-Validator & Text-Lint
cmd: `npm run stats` → stdout: Seiten, Wörter gesamt, Wörter kürzester/längster Pfad, geschätzte Spielzeit @ 40 WpM

data: `src/story/kapitel<N>.ts` → `Seite[]`; `src/story/intro.ts` → `Folie[]`
data: `src/story/index.ts` → `Story { titel, start, intro: Folie[], kapitel: {nr,titel,start}[], zauberwort: {id,zeichen}[], gegenstaende: {id,name}[], seiten: Record<id, Seite> }`

schema:
```ts
type Seite = {
  id: string;              // eindeutig, z.B. "k1-dachboden"
  kapitel: number;
  bild?: string;           // Dateiname in public/img/, ohne Pfad
  bildAlt?: string;        // ! wenn bild gesetzt
  text: string[];          // Absätze
  beimBetreten?: Effekt[];
  wahl: Wahl[];            // [] ⇔ ende gesetzt
  ende?: "gut" | "super";  // nur positive Enden
};
type Wahl = {
  text: string;
  ziel?: string;           // Seiten-id; fehlt → bleibt auf Seite (Rätsel falsch)
  hinweis?: string;        // gezeigt wenn ziel fehlt, z.B. "Lies noch mal genau."
  wenn?: Bedingung;        // nicht erfüllt → Wahl ausgeblendet
  effekte?: Effekt[];
};
type Effekt = { setze: string } | { loesche: string } | { nimm: string } | { gib: string } | { buchstabe: string };
type Bedingung = { flag: string } | { hat: string } | { buchstabe: string } | { nicht: Bedingung } | { alle: Bedingung[] };
```

store: `localStorage["finns-quest.save.v1"]` → `{ v: 1, zustand: { seite, flags[], inventar[], buchstaben[] }, introFertig, besucht[], gelesenWoerter, spielzeitSek, nachgefragt: Record<wort, anzahl>, beendet? }`
store: `localStorage["finns-quest.settings.v1"]` → `{ schriftGroesse, silbenFarben, wortVorlesen, zufallsReihenfolge, name }`

ui: Startbildschirm → "Neues Spiel" | "Weiterspielen"; Link "Für Eltern: Anleitung" → `eltern.html`
page: `eltern.html` (2. Vite-Eingang, Stil `src/eltern.css`, Basis `src/basis.css`) → Eltern-Anleitung: was, installieren, spielen, Eltern-Menü, Spielstand, Tipps; ⊥ Link aufs Repo
ui: Intro → Bild-Folien m. je 1–3 Sätzen, "Weiter"-Knopf
ui: Seite → Bild (opt.) + Text + Wahl-Knöpfe + Rucksack (Inventar) + Buchstaben-Leiste
ui: Eltern-Menü → Zahnrad 3 s gedrückt halten → Einstellungen, Statistik, Spielstand löschen, Kapitel springen
api: Web Speech `speechSynthesis` `de-DE` → nur Einzelwort bei Antippen

assets: `public/img/*.webp`, `src/assets/fonts/Andika-*.woff2` (gebündelt, Lizenz `public/fonts/OFL.txt`), `public/icons/*.png` (App-Icon 192/512 + maskable)
pwa: `manifest.webmanifest` → `display: "fullscreen"`, `orientation: "any"`, `lang: "de"`, Icons; Service Worker precache ∀ Assets (`vite-plugin-pwa`, nur Build-Zeit)
doc: `docs/bildstil.md` → Stilentscheidung, Ausschluss-Formulierungen, Ablauf; Prompts selbst nur in `docs/bilder.json`
cmd: `python3 scripts/bilder.py gen [id…]` → Varianten nach `bilder-roh/<id>-<seed>.png` (gitignored); `sheet [id…]` → Kontaktbogen; `export` → `public/img/<id>.webp`, Icons → `public/icons/`
data: `docs/bilder.json` → `{ stil, figuren: Record<name, text>, bilder: [{ id, figuren[], szene, seeds[], gewaehlt: seed|null }] }`

## §V Invarianten

V1: ∀ `wahl.ziel` ∈ `seiten`; `start` ∈ `seiten`
V2: ∀ Seite erreichbar von `start` (BFS über (Seite, Zustand))
V3: ∀ erreichbarer (Seite, Zustand) → ∃ Pfad zu Seite m. `ende`. ⊥ Sackgasse, ⊥ Softlock
V4: ∀ erreichbarer (Seite, Zustand) ohne `ende` → ≥ 1 sichtbare Wahl m. `ziel`
V5: `wahl = []` ⇔ `ende` gesetzt
V6: Wahl ohne `ziel` → `hinweis` !
V7: ⊥ Game Over, ⊥ negatives Ende; ∀ `ende` ∈ {"gut","super"}
V8: Satz ≤ 14 Wörter; Absatz ≤ 3 Sätze; Seite ≤ 70 Wörter; Wahl-Text ≤ 10 Wörter. Verstoß → Test rot
V9: Wort ≤ 14 Buchstaben, außer Whitelist `src/story/langeWoerter.ts`
V10: Richtige Wahl ⊥ erkennbar ohne Lesen: alle Wahl-Knöpfe gleiche Farbe/Form/Icon; ⊥ Bild auf Knopf
V11: `zufallsReihenfolge` an → Wahl-Reihenfolge pro Betreten gemischt
V12: ∀ Effekt/Wahl → Autosave sofort; Reload → gleiche Seite & Zustand
V13: Save-Version ≠ v1 | kaputtes JSON → Hinweis "Spielstand unlesbar" + Neustart-Option, ⊥ Absturz
V14: Laufzeit ⊥ Netzwerk-Requests außer eigene statische Assets
V15: `bild` gesetzt → Datei ∃ in `public/img/` & `bildAlt` gesetzt; Bild fehlt zur Laufzeit → Text bleibt nutzbar
V16: Vorlesen nur Einzelwort auf Antippen; ⊥ ganze Seite vorlesen; Eltern können ganz aus schalten
V17: Touch-Ziele ≥ 56×56 px, Abstand ≥ 12 px; Layout ok Tablet hoch (≥ 768 px) & quer (≥ 1024 px); Desktop nur nötig für Test
V18: Text erscheint komplett (⊥ Schreibmaschinen-Effekt ohne Abschalten); Wahl-Knöpfe erst nach 2 s sichtbar → Text zuerst lesen
V19: Engine (Zustand, Bedingungen, Effekte) pur & DOM-frei → testbar ohne Browser
V20: `gelesenWoerter` zählt Wörter jeder Seite nur beim 1. Besuch
V21: Tablet-Gesten ⊥ stören: ⊥ Doppeltipp-Zoom, ⊥ Pull-to-Refresh, ⊥ Textauswahl-Lupe auf Knöpfen; Pinch-Zoom ⊥ nötig (Schrift groß genug)
V22: Android-Navigationsleiste & Statusleiste → ⊥ Knopf verdeckt (`env(safe-area-inset-*)` + Vollbild)
V23: Offline nach 1. Laden: Flugmodus → Spiel startet & alle Bilder da
V24: ∀ Bilder gleicher Stil-Grundprompt `docs/bilder.json` `stil`; ⊥ babyhafte Merkmale (Chibi, Riesenaugen, Pastell)
V25: ∀ `public/img/<id>.webp` → Eintrag in `docs/bilder.json` m. Prompt & gewähltem Seed (reproduzierbar)
V26: Kapitel-Sprung (Eltern-Menü) = leerer Zustand ab `kapitel[n].start` → V3 & V4 gelten auch von dort
V27: Eltern-Menü zeigt Wörter, die Finn sich vorlesen ließ (`nachgefragt`), häufigste zuerst
V28: ∀ gewähltes Bild ⊥ lesbare Schrift (FLUX erfindet Fantasie-Wörter → Lesekind liest Unsinn). Szenen ⊥ Schilder/Aushänge/Tafeln m. Text; nötig → „plain“, „blank“, „empty“ + Sichtprüfung vor `gewaehlt`

## §T Aufgaben

id|status|task|cites
T1|x|Vite+TS+Vitest Gerüst; Skripte `dev` `build` `preview` `check` `test` `stats`; Dev-Server m. `--host` fürs Tablet|I.cmd
T2|x|Story-Typen `Seite` `Wahl` `Effekt` `Bedingung` in `src/story/types.ts`|I.schema
T3|x|Engine pur: Zustand, `pruefe(Bedingung)`, `wende(Effekt)`, `sichtbareWahlen`, `waehle`|V19,V6,V7
T4|x|Story-Validator als Test: Ziele, Erreichbarkeit, Sackgassen, Ende-Regeln|V1,V2,V3,V4,V5,V6,V7
T5|x|Text-Lint als Test: Satz-/Absatz-/Seiten-/Wahl-Länge, lange Wörter|V8,V9
T6|x|Bild-Check als Test: Datei ∃, `bildAlt` gesetzt|V15
T7|x|Speichern/Laden `localStorage`, Versionsprüfung, Fehlerfall|V12,V13,I.store
T8|x|UI Grundlayout: Andika lokal, große Schrift, Touch-Knöpfe, Tablet hoch/quer, Safe-Areas, Gesten-Sperren, Abenteuer-Optik|C,V10,V17,V21,V22
T9|x|UI Seite: Bild, Text, Wahl-Knöpfe m. Verzögerung, Hinweis bei falscher Wahl|V10,V11,V18,V15
T10|x|UI Startbildschirm + Intro-Folien|I.ui
T11|x|UI Rucksack + Buchstaben-Leiste|I.ui
T12|x|Wort antippen → Vorlesen `de-DE`, abschaltbar|V16,I.api
T13|x|Eltern-Menü: Einstellungen, Statistik, Reset, Kapitel springen|I.ui,I.store
T14|x|Statistik: `gelesenWoerter`, Spielzeit; `npm run stats` Pfadanalyse|V20,I.cmd
T15|~|Story Kapitel 1 + Intro (≈ 15 min), dann Spieltest m. Finn|V1-V9
T16|x|`docs/bildstil.md` + `docs/bilder.json` + `scripts/bilder.sh`; Intro- & Kapitel-1-Bilder lokal m. FLUX erzeugen, Auswahl, `webp` ≤ 300 KB|V15,V24,V25,I.cmd
T17|x|Story Kapitel 2–3 + Bilder|V1-V9,V15
T18|x|Story Kapitel 4–5 + Bilder, zwei Enden ("gut" / "super" = alle Buchstaben)|V1-V9,V15
T19|x|Abschluss-Urkunde m. Name, Datum, gelesene Wörter; druckbar|V20
T20|x|? Silbenfärbung (blau/rot) per Silbentrennung de, abschaltbar|I.store
T21|~|Offline-Test: Tablet, Home-Bildschirm-App, Flugmodus → spielbar|V14,V23
T22|.|Spieltest gesamt m. Finn; zu schwere Wörter/Seiten notieren → §B|V8,V9
T23|~|PWA: Manifest, App-Icon (maskable), Service Worker; Installation auf Tab S5e via Chrome|I.pwa,V23
T24|x|Stilprobe: 7 Stile × 2 Seeds Dachboden-Szene → Stephan wählt Stil → Grundprompt fix in `docs/bildstil.md`|V24
T25|x|Eltern-Anleitung `eltern.html` + Link auf Startbildschirm; offline im Precache|I.page,I.ui

## §B Bugs

id|date|cause|fix
B1|2026-12-19|Prompts m. „signs“, „notice board“, „carved letters“ → FLUX malt englische Fantasie-Wörter („NOTICE“, „ONLIE“) in Bild; Lesespiel ∴ Kind liest Unsinn|V28

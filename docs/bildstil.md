# Bildstil — Finns Quest

Gewählt 2026-12-19: Stil „Concept-Art, dunkel“. Referenzbild: `public/img/k1-truhe.webp`. Finn hat **blonde** Haare.

## Quelle der Prompts

`docs/bilder.json` ist die einzige Quelle: `stil` (in jedem Prompt), `figuren` (feste Beschreibung je Figur, wortgleich in jedem Bild mit dieser Figur), `bilder[]` (Szene, Seeds, gewählter Seed).

Prompt = `<stil>. <figur 1>, <figur 2>, <szene>`

## Ablauf

```sh
python3 scripts/bilder.py gen k2-fuchs     # Varianten je Seed nach bilder-roh/ (FLUX.1 schnell, lokal)
python3 scripts/bilder.py sheet k2-fuchs   # Kontaktbogen bilder-roh/_sheet-k2-fuchs.jpg
# gewählten Seed in docs/bilder.json bei "gewaehlt" eintragen
python3 scripts/bilder.py export           # → public/img/<id>.webp (≤ 300 KB), Icon → public/icons/
```

## Ausschluss

FLUX schnell ignoriert Negativ-Prompts weitgehend. Unerwünschtes positiv formulieren:

- Kulleraugen / Anime → `realistic child proportions, natural-sized eyes` (steht schon in FINN)
- Pastell / bonbonbunt → Lichtstimmung im SZENE-Teil nennen (Laterne, Dämmerung, Nebel, Fackeln)
- Text / Signaturen im Bild → Bild verwerfen oder Ecke beschneiden

Stilwörter wie „graphic novel“, „watercolor“, „gouache“, „storybook“ liefern bei diesem Modell Anime-Gesichter → nicht verwenden.

**Keine Schrift im Bild (V28).** Bei „sign“, „notice board“, „tablet with letters“ schreibt FLUX englische Fantasie-Wörter ins Bild. In einem Lesespiel liest Finn die dann. Solche Gegenstände vermeiden oder als „plain“, „blank“, „empty“ beschreiben und jedes Bild vor dem Eintragen von `gewaehlt` auf Schrift prüfen.

## Szenen

Szene = Ort, Handlung, Licht. Figuren nur über `figuren` einbinden, nie neu beschreiben.

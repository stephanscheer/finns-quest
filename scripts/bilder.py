#!/usr/bin/env python3
"""Bilder für Finns Quest lokal mit FLUX.1 [schnell] erzeugen und exportieren.

  python3 scripts/bilder.py gen [id ...]     Varianten nach bilder-roh/<id>-<seed>.png (vorhandene bleiben)
  python3 scripts/bilder.py sheet [id ...]   Kontaktbogen bilder-roh/_sheet-<id>.jpg
  python3 scripts/bilder.py export           gewählte Varianten → public/img/<id>.webp, Icon → public/icons/
"""
import json
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DATEN = json.loads((ROOT / "docs" / "bilder.json").read_text())
ROH = ROOT / "bilder-roh"
IMG = ROOT / "public" / "img"
ICONS = ROOT / "public" / "icons"
MAX_BYTES = 300_000
BREITE, HOEHE = 1216, 768
MODELL = "mflux-community/flux-1-schnell-mflux-q8"


def prompt(bild: dict) -> str:
    teile = [DATEN["figuren"][f] for f in bild["figuren"]]
    return f"{DATEN['stil']}. " + ", ".join(teile + [bild["szene"]])


def auswahl(ids: list[str]) -> list[dict]:
    bilder = DATEN["bilder"]
    if not ids:
        return bilder
    unbekannt = set(ids) - {b["id"] for b in bilder}
    if unbekannt:
        sys.exit(f"unbekannte Bild-ids: {', '.join(sorted(unbekannt))}")
    return [b for b in bilder if b["id"] in ids]


def gen(ids: list[str]) -> None:
    ROH.mkdir(exist_ok=True)
    for bild in auswahl(ids):
        for seed in bild["seeds"]:
            ziel = ROH / f"{bild['id']}-{seed}.png"
            if ziel.exists():
                continue
            subprocess.run(
                ["mflux-generate", "--model", MODELL, "--base-model", "schnell", "--steps", "4",
                 "--seed", str(seed), "--width", str(BREITE), "--height", str(HOEHE),
                 "--prompt", prompt(bild), "--output", str(ziel)],
                check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            )
            print(f"fertig {ziel.name}", flush=True)


def sheet(ids: list[str]) -> None:
    w, h = BREITE // 2, HOEHE // 2
    for bild in auswahl(ids):
        dateien = [ROH / f"{bild['id']}-{s}.png" for s in bild["seeds"]]
        dateien = [d for d in dateien if d.exists()]
        if not dateien:
            continue
        bogen = Image.new("RGB", (w * len(dateien), h), "white")
        for i, d in enumerate(dateien):
            bogen.paste(Image.open(d).convert("RGB").resize((w, h)), (i * w, 0))
        bogen.save(ROH / f"_sheet-{bild['id']}.jpg", quality=80)
        print(ROH / f"_sheet-{bild['id']}.jpg")


def als_webp(quelle: Path, ziel: Path) -> None:
    bild = Image.open(quelle).convert("RGB")
    for q in (82, 75, 68, 60, 50):
        bild.save(ziel, "WEBP", quality=q, method=6)
        if ziel.stat().st_size <= MAX_BYTES:
            return
    sys.exit(f"{ziel.name} bleibt über {MAX_BYTES} Bytes")


def icons(quelle: Path) -> None:
    ICONS.mkdir(parents=True, exist_ok=True)
    bild = Image.open(quelle).convert("RGB")
    seite = min(bild.size)
    links = (bild.width - seite) // 2
    quadrat = bild.crop((links, 0, links + seite, seite))
    for groesse in (192, 512):
        quadrat.resize((groesse, groesse), Image.LANCZOS).save(ICONS / f"icon-{groesse}.png", optimize=True)
    # maskable: Motiv in der inneren Sicherheitszone (80 %), Rand in Hintergrundfarbe
    rand = Image.new("RGB", (512, 512), quadrat.resize((1, 1)).getpixel((0, 0)))
    innen = quadrat.resize((410, 410), Image.LANCZOS)
    rand.paste(innen, (51, 51))
    rand.save(ICONS / "maskable-512.png", optimize=True)


def export() -> None:
    IMG.mkdir(parents=True, exist_ok=True)
    offen = []
    for bild in DATEN["bilder"]:
        seed = bild["gewaehlt"]
        if seed is None:
            offen.append(bild["id"])
            continue
        quelle = ROH / f"{bild['id']}-{seed}.png"
        if bild["id"] == "icon":
            icons(quelle)
        else:
            als_webp(quelle, IMG / f"{bild['id']}.webp")
        print(f"export {bild['id']} (Seed {seed})")
    if offen:
        print("noch nicht gewählt:", ", ".join(offen))


if __name__ == "__main__":
    befehl, *args = sys.argv[1:] or ["help"]
    {"gen": gen, "sheet": sheet, "export": lambda _: export()}.get(befehl, lambda _: print(__doc__))(args)

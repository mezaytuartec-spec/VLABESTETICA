#!/usr/bin/env python3
"""
VLAB — pipeline de imagenes (dev-time, NO se sube al hosting).

Toma los originales de assets/photos/source/ y produce los .webp finales
en assets/img/, recortados y normalizados.

Uso:  python tools/build_images.py
"""

import json
import os
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Falta Pillow.  pip install pillow")
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "photos" / "source"
OUT = ROOT / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

# Anchos objetivo. Nunca se hace upscale: si el original es mas chico,
# se genera solo el ancho nativo.
WIDTHS = [640, 1280, 1920]
QUALITY = 82

# (archivo_origen, nombre_salida, caja_de_recorte o None)
# caja = (left, top, right, bottom) en pixeles del original
JOBS = [
    # --- Hero: sala real de VLAB, sesion en curso (recorte vertical) ---
    ("ig-05.jpg", "hero-sala",        (0, 15, 360, 630)),

    # --- Detalles de aparatologia / procedimiento (familias A, B, C) ---
    ("ig-06.jpg", "detalle-peeling",  (0, 0, 360, 212)),
    ("ig-09.jpg", "detalle-laser",    (0, 0, 361, 265)),
    ("ig-11.jpg", "detalle-micro",    (0, 0, 360, 265)),

    # --- Familia E: equipamiento, tira inferior sin rostros ---
    ("ig-05.jpg", "detalle-equipo",   (0, 405, 360, 640)),

    # --- Antes / despues: Morpheus (estrias / calidad de piel) ---
    ("ig-02.jpg", "ba-morpheus-antes",   (2, 258, 314, 638)),
    ("ig-02.jpg", "ba-morpheus-despues", (326, 258, 638, 638)),

    # --- Textura de lino (overlay de papel) ---
    ("ov-lino.jpg", "textura-lino", None),
]


def build(src_name, out_name, box):
    p = SRC / src_name
    if not p.exists():
        print(f"  SKIP  {src_name} (no existe)")
        return None
    im = Image.open(p).convert("RGB")
    if box:
        im = im.crop(box)
    w, h = im.size
    widths = sorted({min(x, w) for x in WIDTHS if x <= w} | {w})
    made = []
    for tw in widths:
        th = round(h * tw / w)
        v = im.resize((tw, th), Image.LANCZOS) if tw != w else im
        suffix = "" if tw == max(widths) else f"-{tw}"
        dst = OUT / f"{out_name}{suffix}.webp"
        v.save(dst, "WEBP", quality=QUALITY, method=6)
        made.append((dst.name, tw, th, dst.stat().st_size))
    for name, tw, th, size in made:
        print(f"  OK    {name:<34} {tw}x{th}  {size//1024} KB")
    return {"name": out_name, "w": w, "h": h,
            "widths": [m[1] for m in made],
            "files": [m[0] for m in made]}


def main():
    print("VLAB — build de imagenes\n")
    manifest = {}
    for src_name, out_name, box in JOBS:
        r = build(src_name, out_name, box)
        if r:
            manifest[out_name] = r
    (ROOT / "tools" / "images-manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\n{len(manifest)} imagenes generadas en assets/img/")


if __name__ == "__main__":
    main()

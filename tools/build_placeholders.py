#!/usr/bin/env python3
"""
VLAB — genera placeholders honestos, favicon y og-image (dev-time).

Los placeholders NO intentan parecer terminados: dicen en mono
"FOTO PENDIENTE" + la descripcion exacta de la foto que hay que pedirle
a la clienta. Cada uno esta listado en PENDIENTES.md.
"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"
IMG.mkdir(parents=True, exist_ok=True)

HUESO = "#F4F0EA"
ARENA = "#E6DCD1"
GREIGE = "#C7B7A7"
TINTA = "#2A2624"
UMBRA = "#7B5E48"
LUZ = "#C9922E"

# (archivo, ancho, alto, etiqueta, descripcion de lo que falta)
SLOTS = [
    # --- Evidencia: 3 casos, cada uno con su par antes / despues ---
    ("ph-ba-manchas-antes.svg",   620, 760, "ANTES",   "Manchas y melasma",      "left"),
    ("ph-ba-manchas-despues.svg", 620, 760, "DESPUES", "Manchas y melasma",      "right"),
    ("ph-ba-cuerpo-antes.svg",    620, 760, "ANTES",   "Adiposidad localizada",  "left"),
    ("ph-ba-cuerpo-despues.svg",  620, 760, "DESPUES", "Adiposidad localizada",  "right"),
    ("ph-ba-tatuaje-antes.svg",   620, 760, "ANTES",   "Remocion de tatuaje",    "left"),
    ("ph-ba-tatuaje-despues.svg", 620, 760, "DESPUES", "Remocion de tatuaje",    "right"),

    # --- Otros slots pendientes ---
    ("ph-fachada.svg",     1200,  800, "ACCESO", "Fachada y puerta de Soles Solarium", "center"),
    ("ph-profesional.svg",  800, 1000, "EQUIPO", "Retrato de la profesional a cargo",  "center"),
]


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def placeholder(w, h, tag, desc, align="center"):
    """
    align:
      "center" → todo centrado (slots sueltos: fachada, retrato)
      "left"   → contenido en el cuarto izquierdo  (la mitad de un ANTES)
      "right"  → contenido en el cuarto derecho    (la mitad de un DESPUES)

    En los pares antes/despues el slider tapa media imagen de cada una,
    asi que el texto va corrido hacia la mitad que efectivamente se ve.
    """
    # Rejilla de laboratorio muy tenue
    step = 40
    lines = []
    x = step
    while x < w:
        lines.append(f'<line x1="{x}" y1="0" x2="{x}" y2="{h}"/>')
        x += step
    y = step
    while y < h:
        lines.append(f'<line x1="0" y1="{y}" x2="{w}" y2="{y}"/>')
        y += step
    grid = "".join(lines)

    cx = {"center": w / 2, "left": w * 0.25, "right": w * 0.75}[align]
    cy = h / 2
    mono = "'JetBrains Mono','SFMono-Regular',Consolas,monospace"

    # La etiqueta ANTES / DESPUES, grande y en la mitad visible
    tag_size = 30 if align != "center" else 13
    tag_y = cy - 92 if align != "center" else 66
    tag_x = cx if align != "center" else 40
    tag_anchor = "middle" if align != "center" else "start"
    tag_fill = TINTA if align != "center" else UMBRA

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{esc(tag)}: foto pendiente de {esc(desc)}">
  <rect width="{w}" height="{h}" fill="{ARENA}"/>
  <g stroke="{GREIGE}" stroke-width="1" opacity=".28">{grid}</g>
  <line x1="0" y1="0" x2="{w}" y2="0" stroke="{LUZ}" stroke-width="3"/>
  <g fill="none" stroke="{GREIGE}" stroke-width="1" opacity=".8">
    <rect x="24" y="24" width="{w-48}" height="{h-48}"/>
  </g>
  <text x="{tag_x}" y="{tag_y}" text-anchor="{tag_anchor}" font-family="{mono}" font-size="{tag_size}" letter-spacing="{4 if align != 'center' else 2.2}" fill="{tag_fill}">{esc(tag)}</text>
  <g transform="translate({cx} {cy})">
    <line x1="-26" y1="0" x2="26" y2="0" stroke="{LUZ}" stroke-width="1.5"/>
    <line x1="0" y1="-26" x2="0" y2="26" stroke="{LUZ}" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="46" fill="none" stroke="{GREIGE}" stroke-width="1"/>
  </g>
  <text x="{cx}" y="{cy + 96}" text-anchor="middle" font-family="{mono}" font-size="15" letter-spacing="3" fill="{TINTA}">FOTO PENDIENTE</text>
  <text x="{cx}" y="{cy + 126}" text-anchor="middle" font-family="{mono}" font-size="13" letter-spacing="1.2" fill="{UMBRA}">{esc(desc)}</text>
  <text x="40" y="{h-38}" font-family="{mono}" font-size="11" letter-spacing="1.6" fill="{UMBRA}" opacity=".85">VLAB · PENDIENTES.md</text>
</svg>
'''


def favicon():
    """Wordmark VLΛB en tinta sobre hueso. La A sin travesano es la lambda."""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="{HUESO}"/>
  <line x1="10" y1="47" x2="54" y2="47" stroke="{LUZ}" stroke-width="2"/>
  <text x="32" y="38" text-anchor="middle"
        font-family="'Jost','Century Gothic','Futura',sans-serif"
        font-weight="300" font-size="19" letter-spacing="1.6" fill="{TINTA}">VL&#923;B</text>
</svg>
'''


def og_image():
    """1200x630 — wordmark centrado sobre arena, con hairline ambar."""
    w, h = 1200, 630
    mono = "'JetBrains Mono',Consolas,monospace"
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
  <rect width="{w}" height="{h}" fill="{ARENA}"/>
  <line x1="0" y1="{h/2 + 46}" x2="{w}" y2="{h/2 + 46}" stroke="{LUZ}" stroke-width="2"/>
  <text x="{w/2}" y="{h/2 + 14}" text-anchor="middle"
        font-family="'Jost','Century Gothic','Futura',sans-serif"
        font-weight="200" font-size="104" letter-spacing="34" fill="{TINTA}">VL&#923;B</text>
  <text x="{w/2}" y="{h/2 + 96}" text-anchor="middle" font-family="{mono}"
        font-size="17" letter-spacing="7" fill="{UMBRA}">ESTETICA AVANZADA</text>
  <text x="{w/2}" y="{h - 62}" text-anchor="middle" font-family="{mono}"
        font-size="15" letter-spacing="4.5" fill="{UMBRA}" opacity=".9">CORDOBA · CERRO DE LAS ROSAS</text>
</svg>
'''


def main():
    for name, w, h, tag, desc, align in SLOTS:
        (IMG / name).write_text(placeholder(w, h, tag, desc, align), encoding="utf-8")
        print(f"  OK  {name}  {w}x{h}  ({align})")

    (IMG / "favicon.svg").write_text(favicon(), encoding="utf-8")
    print("  OK  favicon.svg")

    (IMG / "og-image.svg").write_text(og_image(), encoding="utf-8")
    print("  OK  og-image.svg")

    # PNG del og-image (los scrapers de WhatsApp/Facebook no leen SVG)
    try:
        import cairosvg  # noqa
        cairosvg.svg2png(url=str(IMG / "og-image.svg"),
                         write_to=str(IMG / "og-image.png"),
                         output_width=1200, output_height=630)
        print("  OK  og-image.png (cairosvg)")
    except Exception:
        try:
            from PIL import Image, ImageDraw, ImageFont
            im = Image.new("RGB", (1200, 630), ARENA)
            d = ImageDraw.Draw(im)

            def font(size):
                for f in ("arialnb.ttf", "ariblk.ttf", "arial.ttf",
                          "segoeui.ttf", "DejaVuSans.ttf"):
                    try:
                        return ImageFont.truetype(f, size)
                    except Exception:
                        continue
                return ImageFont.load_default()

            def centered(text, y, size, fill, spacing=0):
                f = font(size)
                total = sum(d.textlength(c, font=f) + spacing for c in text) - spacing
                x = (1200 - total) / 2
                for c in text:
                    d.text((x, y), c, font=f, fill=fill)
                    x += d.textlength(c, font=f) + spacing

            centered("VLΛB", 236, 96, TINTA, spacing=32)
            d.line([(0, 361), (1200, 361)], fill=LUZ, width=2)
            centered("ESTETICA AVANZADA", 392, 20, UMBRA, spacing=7)
            centered("CORDOBA · CERRO DE LAS ROSAS", 540, 16, UMBRA, spacing=4)
            im.save(IMG / "og-image.png", "PNG")
            print("  OK  og-image.png (pillow)")
        except Exception as e:
            print(f"  WARN og-image.png no generado: {e}")


if __name__ == "__main__":
    main()

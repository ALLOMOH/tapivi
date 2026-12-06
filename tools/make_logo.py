"""Builds the Tapivi logo files (piste C · le V-rabat).

The wordmark is Sora ExtraBold (800), converted to outlines so the SVGs
render the same everywhere, without the font installed.
Usage: python make_logo.py path/to/Sora[wght].ttf
"""
import sys
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

OUT = Path(__file__).parent / "final"
OUT.mkdir(exist_ok=True)

PLUM, PLUM2, CREAM, ORANGE, GOLD = "#2a0f2e", "#3d1640", "#fbf6ef", "#ff6a1a", "#ffb547"
HEART = (
    "M12 21.2s-7.6-4.6-9.7-9.3C.8 8.5 3 4.4 6.7 4.4c2.1 0 3.6 1.2 4.4 2.7.2.3.5.3.7 0"
    " .8-1.5 2.3-2.7 4.4-2.7 3.7 0 5.9 4.1 4.4 7.5-2.1 4.7-8.6 9.3-8.6 9.3z"
)

# ---------- wordmark outlines ----------
font = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": 800})
gs = font.getGlyphSet()
cmap = font.getBestCmap()
upm = font["head"].unitsPerEm
TRACK = -0.03 * upm  # same letter-spacing as the board


def word(text: str, size: float, x0: float, baseline: float):
    """Returns ([(char, svg path)], width, (ymin, ymax)) for `text` at `size` px."""
    k = size / upm
    x = 0.0
    parts, ymin, ymax = [], 1e9, -1e9
    for i, ch in enumerate(text):
        g = gs[cmap[ord(ch)]]
        t = (k, 0, 0, -k, x0 + x * k, baseline)
        pen = SVGPathPen(gs)
        g.draw(TransformPen(pen, t))
        b = BoundsPen(gs)
        g.draw(TransformPen(b, t))
        if b.bounds:
            ymin, ymax = min(ymin, b.bounds[1]), max(ymax, b.bounds[3])
        parts.append((ch, pen.getCommands()))
        x += g.width + (TRACK if i < len(text) - 1 else 0)
    return parts, x * k, (ymin, ymax)


# ---------- the mark (120 × 120 grid) ----------
def mark_defs(p: str) -> str:
    return (
        f'<linearGradient id="{p}g" x1="0" y1="0" x2="0" y2="1">'
        f'<stop offset="0" stop-color="{GOLD}"/><stop offset="1" stop-color="{ORANGE}"/></linearGradient>'
    )


def mark(p: str, rays: str = GOLD, with_rays: bool = True) -> str:
    r = (
        f'<g stroke="{rays}" stroke-width="4.2" stroke-linecap="round">'
        f'<path d="M29 21 l-8 -6"/><path d="M91 21 l8 -6"/><path d="M25 36 l-10 -1"/><path d="M95 36 l10 -1"/></g>'
    ) if with_rays else ""
    return (
        f'<path d="M20 52 L60 90 L100 52" fill="none" stroke="url(#{p}g)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>'
        f'<path transform="translate(38 10) scale(1.85)" d="{HEART}" fill="{ORANGE}"/>'
        + r
    )


def svg(w, h, body, defs=""):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">'
        f"<defs>{defs}</defs>{body}</svg>\n"
    )


def write(name, content):
    (OUT / name).write_text(content, encoding="utf-8")
    print("wrote", name)


# mark alone
write("tapivi-mark.svg", svg(120, 120, mark("m"), mark_defs("m")))

# horizontal logo: mark 120 + gap + wordmark, centred on the x-height block
SIZE = 92
GAP = 26
parts, ww, (ymin, ymax) = word("tapivi", SIZE, 0, 0)
W = 120 + GAP + ww + 6
H = 130
mid_glyph = (ymin + ymax) / 2  # vertical centre of ink (relative to baseline 0)
baseline = H / 2 - mid_glyph + 4


def logo(text_color: str, p: str) -> str:
    ps, _, _ = word("tapivi", SIZE, 120 + GAP, baseline)
    paths = "".join(f'<path d="{d}" fill="{ORANGE if ch == "v" else text_color}"/>' for ch, d in ps)
    return svg(W, H, f'<g transform="translate(0 {(H - 120) / 2:.1f})">{mark(p)}</g>{paths}', mark_defs(p))


write("tapivi-logo.svg", logo(PLUM, "l"))  # for light backgrounds
write("tapivi-logo-light.svg", logo(CREAM, "d"))  # for dark backgrounds

# wordmark alone
ps, ww2, (a, b) = word("tapivi", 100, 2, 0)
hh = b - a
write(
    "tapivi-wordmark.svg",
    svg(ww2 + 6, hh + 8, f'<g transform="translate(0 {-a + 4:.1f})">'
        + "".join(f'<path d="{d}" fill="{ORANGE if ch == "v" else PLUM}"/>' for ch, d in ps) + "</g>"),
)

# app icon / favicon: plum rounded square with the mark
icon_defs = mark_defs("i") + (
    f'<linearGradient id="ibg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a2560"/>'
    f'<stop offset=".55" stop-color="{PLUM2}"/><stop offset="1" stop-color="{PLUM}"/></linearGradient>'
)
write(
    "tapivi-icon.svg",
    svg(120, 120, f'<rect width="120" height="120" rx="28" fill="url(#ibg)"/><g transform="translate(14 16) scale(.77)">{mark("i")}</g>', icon_defs),
)
write(
    "favicon.svg",
    svg(64, 64, f'<rect width="64" height="64" rx="15" fill="url(#ibg)"/><g transform="translate(3 4) scale(.48)">{mark("i", with_rays=False)}</g>', icon_defs),
)
# round profile picture (WhatsApp, Instagram, TikTok): safe zone is the inner circle
write(
    "tapivi-profil.svg",
    svg(120, 120, f'<rect width="120" height="120" fill="url(#ibg)"/><g transform="translate(24 25) scale(.6)">{mark("i")}</g>', icon_defs),
)

"""Builds the Tapvite logo files (text converted to outlines from Sora, SIL OFL)."""
import sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

FONT, OUT = sys.argv[1], pathlib.Path(sys.argv[2])
PLUM, ORANGE, GOLD, CREAM = "#2a0f2e", "#ff6a1a", "#ffb547", "#fff7ee"

font = instantiateVariableFont(TTFont(FONT), {"wght": 700})
gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]

def word(text, x0, tracking=-20):
    out, x = [], x0
    for ch in text:
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs); gs[g].draw(pen)
        out.append((x, pen.getCommands(), ch))
        x += hmtx[g][0] + tracking
    return out, x

# Mark: open envelope, card with a heart, orbit around the world with a tap point
def mark(light=False):
    body = "#3d1640" if not light else "#7a3580"
    return f'''
  <defs>
    <linearGradient id="tvFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GOLD}"/><stop offset="1" stop-color="{ORANGE}"/></linearGradient>
    <linearGradient id="tvBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{body}"/><stop offset="1" stop-color="{PLUM}"/></linearGradient>
  </defs>
  <path d="M10 70 A52 19 -16 0 1 108 42" fill="none" stroke="{ORANGE}" stroke-width="3.2" stroke-linecap="round" opacity=".45"/>
  <path d="M24 52 L60 20 L96 52 Z" fill="url(#tvFlap)"/>
  <rect x="33" y="30" width="54" height="42" rx="5" fill="{CREAM}"/>
  <path d="M60 58.5s-10.6-6.4-13.5-12.9C44.4 40.8 47.5 35 52.6 35c2.9 0 5 1.7 6.1 3.8.3.4.7.4 1 0 1.1-2.1 3.2-3.8 6.1-3.8 5.1 0 8.2 5.8 6.1 10.6-2.9 6.5-11.9 12.9-11.9 12.9z" fill="{ORANGE}"/>
  <path d="M24 52 H96 V92 a8 8 0 0 1-8 8 H32 a8 8 0 0 1-8-8z" fill="url(#tvBody)"{' stroke="#fff7ee" stroke-opacity=".55" stroke-width="2"' if light else ''}/>
  <path d="M24 54 L60 79 L96 54" fill="none" stroke="{CREAM}" stroke-opacity=".9" stroke-width="3" stroke-linejoin="round"/>
  <path d="M108 42 A52 19 -16 0 1 10 70" fill="none" stroke="{ORANGE}" stroke-width="3.6" stroke-linecap="round"/>
  <circle cx="107" cy="43" r="6.5" fill="{ORANGE}"/>
  <circle cx="107" cy="43" r="11" fill="none" stroke="{ORANGE}" stroke-opacity=".45" stroke-width="2"/>
  <path d="M100 14l2.4 5.4 5.4 2.4-5.4 2.4-2.4 5.4-2.4-5.4-5.4-2.4 5.4-2.4z" fill="{GOLD}"/>'''

def svg(w, h, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}\n</svg>\n'

(OUT / "tapvite-mark.svg").write_text(svg(120, 120, mark()), encoding="utf-8")

# Wordmark "tapvıte" with a heart as the dot of the i
upm = font["head"].unitsPerEm
S = 72 / upm  # cap ~ 72px tall text
def wordmark(tap_color):
    a, x = word("tap", 0)
    b, x2 = word("vıte", x)
    paths = []
    for gx, d, ch in a:
        paths.append(f'<path transform="translate({gx} 0)" d="{d}" fill="{tap_color}"/>')
    i_x = None
    for gx, d, ch in b:
        paths.append(f'<path transform="translate({gx} 0)" d="{d}" fill="{ORANGE}"/>')
        if ch == "ı": i_x = gx + hmtx[cmap[ord("ı")]][0] / 2
    xh = font["OS/2"].sxHeight
    heart = f'<g transform="translate({i_x} {xh + 230}) scale(13 -13) translate(-12 -12.5)"><path d="M12 21.2s-7.6-4.6-9.7-9.3C.8 8.5 3 4.4 6.7 4.4c2.1 0 3.6 1.2 4.4 2.7.2.3.5.3.7 0 .8-1.5 2.3-2.7 4.4-2.7 3.7 0 5.9 4.1 4.4 7.5-2.1 4.7-8.6 9.3-8.6 9.3z" fill="{ORANGE}"/></g>'
    return "".join(paths) + heart, x2

for name, tapc, light in [("tapvite-logo.svg", PLUM, False), ("tapvite-logo-light.svg", CREAM, True)]:
    g, wpx = wordmark(tapc)
    width_units = wpx
    txt_w = width_units * S
    W = int(132 + txt_w + 10)
    body = f'''
  <g>{mark(light)}</g>
  <g transform="translate(136 86) scale({S:.5f} {-S:.5f})">{g}</g>'''
    (OUT / name).write_text(svg(W, 120, body), encoding="utf-8")

# Favicon: mark on a plum rounded square
fav = f'''<rect width="120" height="120" rx="28" fill="{CREAM}"/>
  <g transform="translate(4 6) scale(.92)">{mark()}</g>'''
(OUT / "favicon.svg").write_text(svg(120, 120, fav), encoding="utf-8")
print("done", W)

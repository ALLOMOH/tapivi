"""Generates neutral couple illustrations (no real faces) for the demo models."""
import sys

def couple(w, h, bg1, bg2, sun, bride_wrap, bride_cloth, groom_cloth, groom_cap, style, accent, two=False):
    skin, skin2 = "#7b4a2d", "#5e3720"
    if style == "hijab":
        bride_head = f'''
  <path d="M250 1000 C238 790 300 700 334 612 C318 480 376 412 446 412 C516 412 574 480 558 612 C592 700 654 790 642 1000Z" fill="{bride_wrap}"/>
  <path d="M300 1000 C300 860 340 790 446 770 C552 790 592 860 592 1000Z" fill="{bride_cloth}" opacity=".9"/>
  <ellipse cx="446" cy="572" rx="60" ry="76" fill="url(#skin)"/>
  <path d="M380 540 C384 470 508 470 512 540 C496 500 396 500 380 540Z" fill="{bride_wrap}"/>
  <path d="M372 640 C400 700 492 700 520 640 C500 720 392 720 372 640Z" fill="{bride_wrap}" opacity=".85"/>'''
    else:
        bride_head = f'''
  <path d="M270 1000 C270 820 330 735 446 722 C562 735 622 820 622 1000Z" fill="{bride_cloth}"/>
  <path d="M270 1000 C270 900 300 830 340 790 L380 1000Z" fill="{accent}" opacity=".55"/>
  <rect x="420" y="620" width="52" height="110" rx="20" fill="url(#skin)"/>
  <ellipse cx="446" cy="580" rx="62" ry="78" fill="url(#skin)"/>
  <path d="M372 548 C350 470 400 398 470 404 C548 392 598 452 566 520 C548 476 496 470 446 482 C410 488 384 508 372 548Z" fill="{bride_wrap}"/>
  <path d="M470 404 C484 340 560 320 600 352 C578 360 548 384 530 410Z" fill="{bride_wrap}"/>
  <path d="M410 430 C450 420 520 424 556 450" fill="none" stroke="{accent}" stroke-width="7" opacity=".7"/>
  <circle cx="446" cy="710" r="5" fill="{accent}"/><circle cx="426" cy="704" r="4" fill="{accent}"/><circle cx="466" cy="704" r="4" fill="{accent}"/>'''
    cap = ""
    if groom_cap:
        cap = f'''
  <path d="M624 518 C622 448 778 448 776 518 C744 502 656 502 624 518Z" fill="{groom_cap}"/>
  <path d="M630 500 C680 488 720 488 770 500" fill="none" stroke="{accent}" stroke-width="6" stroke-dasharray="10 8" opacity=".8"/>'''
    figs = f'''
  <path d="M520 1000 C520 820 578 734 700 722 C822 734 880 820 880 1000Z" fill="{groom_cloth}"/>
  <path d="M700 724 L668 800 L700 1000 L732 800Z" fill="{accent}" opacity=".35"/>
  <rect x="674" y="620" width="52" height="112" rx="20" fill="url(#skin)"/>
  <ellipse cx="700" cy="572" rx="66" ry="82" fill="url(#skin)"/>{cap}
  {bride_head}'''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax slice">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{bg1}"/><stop offset="1" stop-color="{bg2}"/></linearGradient>
    <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{sun}" stop-opacity=".95"/><stop offset=".6" stop-color="{sun}" stop-opacity=".35"/><stop offset="1" stop-color="{sun}" stop-opacity="0"/></radialGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{skin}"/><stop offset="1" stop-color="{skin2}"/></linearGradient>
  </defs>
  <rect x="-1500" y="-1500" width="4000" height="4000" fill="url(#bg)"/>
  <circle cx="575" cy="520" r="430" fill="url(#sun)"/>
  <g fill="none" stroke="{accent}" stroke-opacity=".35" stroke-width="3">
    <circle cx="575" cy="520" r="300"/><circle cx="575" cy="520" r="360" stroke-dasharray="4 14"/>
  </g>
  <g fill="{accent}" opacity=".55">
    <path d="M160 300l8 18 18 8-18 8-8 18-8-18-18-8 18-8z"/><path d="M860 230l6 13 13 6-13 6-6 13-6-13-13-6 13-6z"/><path d="M820 420l5 10 10 5-10 5-5 10-5-10-10-5 10-5z"/>
  </g>
  {figs}
</svg>'''

PRESETS = {
  "terre-cuite": dict(bg1="#f6e6cf", bg2="#e7b98f", sun="#fff3dc", bride_wrap="#c0582f", bride_cloth="#d98a3d", groom_cloth="#9c4a24", groom_cap=None, style="gele", accent="#b8862f"),
  "kente-royal": dict(bg1="#f8efe1", bg2="#d9a36b", sun="#fff6e0", bride_wrap="#5b3a1e", bride_cloth="#c0582f", groom_cloth="#7a4a1f", groom_cap=None, style="gele", accent="#d4a017"),
  "velours-bordeaux": dict(bg1="#5a1119", bg2="#2a0609", sun="#f6dc8c", bride_wrap="#fbf3e4", bride_cloth="#f3e4c4", groom_cloth="#fbf3e4", groom_cap="#e9dcc0", style="hijab", accent="#e0b04e"),
  "lanternes": dict(bg1="#c98a45", bg2="#f6e3c6", sun="#fff4d6", bride_wrap="#6b1a2b", bride_cloth="#f3e6d0", groom_cloth="#fbf7ef", groom_cap="#7a3a1a", style="hijab", accent="#c8922f"),
}
if __name__ == "__main__":
    name, w, h, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
    open(out, "w", encoding="utf-8").write(couple(w, h, **PRESETS[name]))

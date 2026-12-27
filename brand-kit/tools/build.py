"""Builds every Keyarc logo file. Needs shapely, fonttools, playwright and Google Sans (OFL)."""
import math, os, sys, urllib.request
from pathlib import Path
from shapely.geometry import Polygon, Point
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
LIME, FOREST, MIST = "#C8F400", "#0B2420", "#EEF3E6"
URL = "https://raw.githubusercontent.com/google/fonts/main/ofl/googlesans/GoogleSans%5BGRAD,opsz,wght%5D.ttf"

def mark_path():
    A, B, C, ra, rb, n = (72, 222), (232, 98), (62, 70), 42, 68, 13
    left, right = [], []
    for i in range(241):
        t = i / 240; u = 1 - t
        x = u*u*A[0] + 2*u*t*C[0] + t*t*B[0]; y = u*u*A[1] + 2*u*t*C[1] + t*t*B[1]
        dx = 2*u*(C[0]-A[0]) + 2*t*(B[0]-C[0]); dy = 2*u*(C[1]-A[1]) + 2*t*(B[1]-C[1])
        d = math.hypot(dx, dy); nx, ny = -dy/d, dx/d
        h = n + (ra-n)*u**4 + (rb-n)*t**4
        left.append((x+nx*h, y+ny*h)); right.append((x-nx*h, y-ny*h))
    g = Polygon(left + right[::-1]).buffer(0).union(Point(A).buffer(ra, 128)).union(Point(B).buffer(rb, 128))
    g = g.buffer(46, 128).buffer(-46, 128)
    d = "M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in g.exterior.coords) + "Z"
    return d, g.bounds

def wordmark(text="Keyarc", size=200):
    cache = Path("/tmp/gs.ttf")
    if not cache.exists():
        urllib.request.urlretrieve(URL, cache)
    font = instantiateVariableFont(TTFont(cache), {"wght": 700, "opsz": 18, "GRAD": 0})
    cmap, glyphs, upm = font.getBestCmap(), font.getGlyphSet(), font["head"].unitsPerEm
    s, x, out = size / upm, 0, []
    for ch in text:
        name = cmap[ord(ch)]; pen = SVGPathPen(glyphs); glyphs[name].draw(pen)
        out.append(f'<path transform="translate({x:.2f} 0) scale({s} {-s})" d="{pen.getCommands()}"/>')
        x += glyphs[name].width * s - size * 0.02
    cap = font["OS/2"].sCapHeight * s
    return "".join(out), x + size * 0.02, cap

def svg(w, h, body, bg=None, radius=0):
    back = f'<rect width="{w:.0f}" height="{h:.0f}" rx="{radius}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.0f}" height="{h:.0f}" viewBox="0 0 {w:.0f} {h:.0f}">{back}{body}</svg>\n'

d, (x0, y0, x1, y1) = mark_path()
mw, mh = x1 - x0, y1 - y0
def mark(x, y, height, color):
    k = height / mh
    return f'<path fill="{color}" transform="translate({x:.2f} {y:.2f}) scale({k:.4f}) translate({-x0:.2f} {-y0:.2f})" d="{d}"/>'

word, ww, cap = wordmark()
files = {}
# light = for light backgrounds, dark = for dark backgrounds
for mode, ink, bg in (("light", FOREST, MIST), ("dark", LIME, FOREST)):
    for suffix, back in (("", None), ("-bg", bg)):
        k = 640 / max(mw, mh)
        files[f"mark/keyarc-mark-{mode}{suffix}"] = svg(1024, 1024, mark((1024-mw*k)/2, (1024-mh*k)/2, mh*k, ink), back)
        h, pad, gap = 240, 60, 48
        sw = mw * h / mh
        W, H = pad*2 + sw + gap + ww, h + pad*2
        body = mark(pad, pad, h, ink) + f'<g fill="{ink}" transform="translate({pad+sw+gap:.2f} {H/2+cap/2:.2f})">{word}</g>'
        files[f"lockup/keyarc-lockup-{mode}{suffix}"] = svg(W, H, body, back)
for name, ink, bg in (("lime", FOREST, LIME), ("forest", LIME, FOREST)):
    k = 620 / max(mw, mh)
    files[f"icon/keyarc-icon-{name}"] = svg(1024, 1024, mark((1024-mw*k)/2, (1024-mh*k)/2, mh*k, ink), bg, 224)

with sync_playwright() as p:
    browser = p.chromium.launch(); page = browser.new_page()
    def shot(markup, out):
        w, h = (int(markup.split(f'{a}="')[1].split('"')[0]) for a in ("width", "height"))
        page.set_viewport_size({"width": w, "height": h})
        page.set_content('<body style="margin:0">' + markup)
        page.screenshot(path=str(out), omit_background=True)
    for key, markup in files.items():
        group, name = key.split("/")
        (ROOT/"logo"/group/"svg"/f"{name}.svg").write_text(markup)
        shot(markup, ROOT/"logo"/group/"png"/f"{name}.png")
    cells = ["lockup/keyarc-lockup-dark-bg", "lockup/keyarc-lockup-light-bg", "icon/keyarc-icon-lime", "icon/keyarc-icon-forest"]
    def place(k, x, y, w, h):
        return files[k].replace("<svg ", f'<svg x="{x}" y="{y}" ', 1).replace(files[k].split('width="')[1].split('"')[0].join(['width="', '"']), f'width="{w}"', 1).replace('height="' + files[k].split('height="')[1].split('"')[0] + '"', f'height="{h}"', 1)
    sheet = svg(1600, 1000, place(cells[0],40,40,740,440) + place(cells[1],820,40,740,440) + place(cells[2],360,540,400,400) + place(cells[3],840,540,400,400), "#FFFFFF")
    (ROOT/"preview"/"brand-sheet.svg").write_text(sheet); shot(sheet, ROOT/"preview"/"brand-sheet.png")
    browser.close()

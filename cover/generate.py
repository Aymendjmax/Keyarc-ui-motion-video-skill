"""Renders cover.jpg (1280x640 at 2x). Change the number in cover.json and push to main."""
import base64, json, re, sys, tempfile, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
K = HERE.parent
FONT = Path(tempfile.gettempdir()) / 'keyarc-gs.ttf'
if not FONT.exists():
    urllib.request.urlretrieve('https://raw.githubusercontent.com/google/fonts/main/ofl/googlesans/GoogleSans%5BGRAD,opsz,wght%5D.ttf', FONT)
data = lambda p, mime: f"data:{mime};base64," + base64.b64encode(Path(p).read_bytes()).decode()
stars = int(json.loads((HERE / 'cover.json').read_text())['stars'])
mark = (K / 'brand-kit/logo/mark/svg/keyarc-mark-dark.svg').read_text()
path = re.search(r'<path[^>]*/>', mark).group(0).replace('fill="#C8F400"', 'fill="currentColor"')
vb = re.search(r'viewBox="([^"]+)"', mark).group(1)
logo = lambda s, extra='': f'<svg width="{s}" height="{s}" viewBox="{vb}" style="{extra}">{path}</svg>'
ICONS = K / 'site/node_modules/@lobehub/icons-static-svg/icons'
icon = lambda n: (ICONS / f'{n}.svg').read_text()

def arc(t):  # the motion path every object sits on
    u = 1 - t
    return (u*u*560 + 2*u*t*700 + t*t*1250, u*u*640 + 2*u*t*10 + t*t*70)
ghosts = ''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{6+i*2.6:.0f}" fill="#C8F400" opacity="{.10+i*.075:.2f}"/>' for i, (x, y) in enumerate(arc(k/11) for k in range(1, 11)))
chips = ''.join(f'<div class="chip" style="left:{x}px;top:{y}px;transform:rotate({r}deg);filter:blur({b}px)">{icon(n)}</div>'
    for n, x, y, r, b in [('claudecode',640,92,-9,0),('codex',1168,236,8,0),('antigravity',1180,478,-7,0),('cursor',600,520,10,1.2),('claude',900,34,7,2.5)])

SCENE = '<div class="glass" style="left:696px;top:132px;width:500px;border-radius:30px;padding:14px;transform:perspective(1300px) rotateY(-11deg) rotateX(3deg)">\n<svg viewBox="0 0 472 280" style="display:block;width:100%;border-radius:19px;background:#EEF3E6;font-family:G">\n  <circle cx="420" cy="20" r="130" fill="#dfead2"/>\n  <text x="34" y="66" font-size="34" font-weight="700" fill="#0B2420" letter-spacing="-1">Your idea,</text>\n  <text x="34" y="104" font-size="34" font-weight="700" fill="#6b8a1c" letter-spacing="-1">in motion.</text>\n  <path d="M74 222Q150 190 236 122" fill="none" stroke="#0B2420" stroke-opacity=".3" stroke-dasharray="3 7" stroke-width="2"/><circle cx="74" cy="222" r="9" fill="#C8F400" opacity="0.18"/><circle cx="101" cy="216" r="11" fill="#C8F400" opacity="0.29"/><circle cx="128" cy="206" r="14" fill="#C8F400" opacity="0.40"/><circle cx="155" cy="191" r="16" fill="#C8F400" opacity="0.51"/><circle cx="182" cy="174" r="18" fill="#C8F400" opacity="0.62"/><circle cx="209" cy="154" r="20" fill="#C8F400" opacity="0.73"/><circle cx="236" cy="132" r="23" fill="#C8F400" opacity="0.84"/>\n  <g transform="translate(276 92) rotate(5)">\n    <rect x="7" y="12" width="158" height="150" rx="20" fill="#0B2420" opacity=".14"/>\n    <rect width="158" height="150" rx="20" fill="#0B2420"/>\n    <circle cx="30" cy="31" r="13" fill="#C8F400"/><rect x="52" y="22" width="72" height="7" rx="3.5" fill="#EEF3E6"/><rect x="52" y="35" width="48" height="6" rx="3" fill="#6f8a80"/>\n    <rect x="18" y="96" width="20" height="36" rx="6" fill="#2d5a4c"/><rect x="46" y="80" width="20" height="52" rx="6" fill="#2d5a4c"/><rect x="74" y="88" width="20" height="44" rx="6" fill="#2d5a4c"/><rect x="102" y="60" width="20" height="72" rx="6" fill="#C8F400"/>\n  </g>\n  <path d="m388 214 34 12-15 6-6 15z" fill="#C8F400" stroke="#0B2420" stroke-width="3" stroke-linejoin="round"/>\n</svg>\n<div style="position:relative;display:flex;align-items:center;gap:14px;height:50px;padding:10px 10px 0">\n  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EEF3E6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5v14M15 5v14"/></svg>\n  <div style="position:relative;flex:1;height:5px;border-radius:5px;background:rgba(238,243,230,.2)"><div style="left:0;top:0;width:58%;height:5px;border-radius:5px;background:#C8F400"></div><div style="left:58%;top:-5px;width:15px;height:15px;margin-left:-7px;border-radius:50%;background:#fff"></div></div>\n  <span style="font-size:13px;opacity:.75">0:23 / 0:40</span>\n  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EEF3E6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6"/></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EEF3E6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>\n</div></div>\n'
html = f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:G;src:url({data(FONT,'font/ttf')});font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}body{{width:1280px;height:640px;overflow:hidden;font-family:G;color:#EEF3E6;position:relative;
background:radial-gradient(760px 520px at 74% 46%,#1f5443,transparent 70%),radial-gradient(500px 380px at 0% 100%,#143c31,transparent 70%),#081C19}}
div,svg.abs{{position:absolute}}
.dots{{inset:0;background:radial-gradient(#EEF3E6 1px,transparent 1.5px) 0 0/34px 34px;opacity:.09;-webkit-mask:radial-gradient(600px 420px at 75% 45%,#000,transparent)}}
.glass{{background:linear-gradient(150deg,rgba(238,243,230,.14),rgba(238,243,230,.04));border:1px solid rgba(238,243,230,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 28px 60px rgba(0,0,0,.45);backdrop-filter:blur(14px)}}
.chip{{width:66px;height:66px;border-radius:20px;display:flex;align-items:center;justify-content:center;background:rgba(238,243,230,.10);border:1px solid rgba(238,243,230,.2);box-shadow:0 18px 34px rgba(0,0,0,.45);color:#EEF3E6}}
.chip svg{{width:36px;height:36px}}
</style><body>
<div class="dots"></div>
<svg class="abs" width="1280" height="640" style="left:0;top:0"><path d="M560 640Q700 10 1250 70" fill="none" stroke="#C8F400" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 10"/>{ghosts}</svg>

{SCENE}{chips}

<div style="left:68px;top:54px;display:flex;align-items:center;gap:14px;color:#C8F400;font-size:42px;font-weight:700;letter-spacing:-.02em">{logo(58)}Keyarc</div>
<div style="left:66px;top:154px;font-size:66px;line-height:1.08;font-weight:700;letter-spacing:-.03em;white-space:nowrap">Motion video,<br><span style="color:#C8F400">scene by scene.</span></div>
<div style="left:68px;top:320px;font-size:22px;line-height:1.55;color:#AFC3B8">An AI skill that agrees on every scene with you,<br>then builds the video in code.</div>

<div class="glass" style="left:68px;top:420px;height:62px;border-radius:18px;padding:0 22px;display:flex;align-items:center;font:16px monospace;white-space:nowrap;background:rgba(2,14,12,.55)"><span style="color:#C8F400;margin-right:12px">$</span>npx skills add Aymendjmax/Keyarc-ui-motion-video-skill</div>

<div class="glass" style="left:68px;top:516px;height:80px;border-radius:40px;display:flex;align-items:center;gap:14px;padding:0 30px 0 10px">
  <img src="{data(HERE/'author-avatar.png','image/png')}" style="width:60px;height:60px;border-radius:50%;background:#EEF3E6">
  <span style="font-size:13px;color:#AFC3B8;line-height:1.3">Developed by<br><b style="font-size:23px;color:#EEF3E6">Aymendjmax</b></span></div>
<div class="glass" style="left:366px;top:516px;height:80px;border-radius:40px;display:flex;align-items:center;gap:14px;padding:0 30px;font-size:32px;font-weight:700">
  <span style="width:34px;height:34px;display:flex;fill:#fff">{icon('github').replace('<svg ','<svg style="width:34px;height:34px" ')}</span>
  {(HERE/"star.svg").read_text()}+{stars}</div>
'''
with sync_playwright() as p:
    b = p.chromium.launch(); page = b.new_page(viewport={'width': 1280, 'height': 640}, device_scale_factor=2)
    page.set_content(html); page.wait_for_load_state(); page.evaluate('document.fonts.ready'); page.wait_for_timeout(500); page.screenshot(path=str(HERE / 'cover.jpg'), type='jpeg', quality=88); b.close()

#!/usr/bin/env python3
"""Make a page with ES-module imports work from file:// (browsers block module imports there).
Relative imports become data: URLs. CLI output also inlines local classic scripts, giving one shareable HTML.
Images and fonts are not inlined.  Usage: python bundle.py page.html --out preview.html"""
import argparse, atexit, base64, pathlib, re

IMPORT = re.compile(r"""(\bfrom\s*|\bimport\s*\(?\s*)(['"])(\.{1,2}/[^'"\n]+)\2""")
SCRIPT = re.compile(r"(<script\b[^>]*>)(.*?)(</script\s*>)", re.S | re.I)
SRC = re.compile(r"""\s+src\s*=\s*(['"])(.*?)\1""", re.I)

def _rewrite(code, folder, cache):
    def swap(m):
        path = (folder / m[3]).resolve()
        if not path.is_file(): return m[0]
        if path not in cache:
            body = _rewrite(path.read_text(encoding="utf-8"), path.parent, cache)
            cache[path] = "data:text/javascript;base64," + base64.b64encode(body.encode()).decode()
        return m[1] + m[2] + cache[path] + m[2]
    return IMPORT.sub(swap, code)

def bundle(page, classic=True):
    page = pathlib.Path(page).resolve(); cache = {}
    def tag(m):
        head, code, end = m.groups(); module = bool(re.search(r"""type\s*=\s*['"]module""", head, re.I))
        src = SRC.search(head); folder = page.parent
        if src:
            path = folder / src[2]
            if "://" in src[2] or not path.is_file() or not (module or classic): return m[0]
            head, code, folder = SRC.sub("", head), path.read_text(encoding="utf-8"), path.resolve().parent
        if module: code = _rewrite(code, folder, cache)
        return head + code.replace("</script", "<\\/script") + end if src else head + code + end
    return SCRIPT.sub(tag, page.read_text(encoding="utf-8"))

def page_uri(page):
    """file:// URI the export scripts can load; writes a temporary copy next to the page only if needed."""
    page = pathlib.Path(page).resolve(); out = bundle(page, classic=False)
    if out == page.read_text(encoding="utf-8"): return page.as_uri()
    tmp = page.with_name(f".{page.stem}.bundled.html"); tmp.write_text(out, encoding="utf-8")
    atexit.register(tmp.unlink, missing_ok=True)
    return tmp.as_uri()

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__); p.add_argument("page"); p.add_argument("--out", default="preview.html"); a = p.parse_args()
    pathlib.Path(a.out).write_text(bundle(a.page), encoding="utf-8"); print(a.out)

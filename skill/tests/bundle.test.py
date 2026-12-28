import base64, pathlib, sys, tempfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "scripts"))
from bundle import bundle, page_uri

with tempfile.TemporaryDirectory() as d:
    d = pathlib.Path(d)
    (d / "a.js").write_text("import { b } from './b.js';\nexport const a = b;")
    (d / "b.js").write_text("export const b = 1;")
    (d / "c.js").write_text("window.c = '</script>';")
    page = d / "p.html"
    page.write_text('<script src="c.js"></script><script type="module">import { a } from \'./a.js\';</script>')
    out = bundle(page)
    assert "./a.js" not in out and "data:text/javascript;base64," in out and 'src="c.js"' not in out
    assert out.count("</script>") == 2
    inner = base64.b64decode(out.split("base64,")[1].split("'")[0]).decode()
    assert "./b.js" not in inner
    assert page_uri(page) != page.as_uri()
    page.write_text("<p>plain</p>")
    assert page_uri(page) == page.as_uri()
print("bundle tests passed")

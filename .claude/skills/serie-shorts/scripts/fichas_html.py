"""Storyboard em HTML (um arquivo só): fichas de todos os planos + quadros-chave + folha do elenco.
Uso: python -X utf8 fichas_html.py tempos.json saida.html --titulo "SÉRIE · EP01"
       [--quadro p02=img.jpg p06=img2.jpg] [--elenco folhaA.png folhaB.png] [--nota "texto" "texto"]"""
import json, pathlib, html, base64, argparse

ap = argparse.ArgumentParser(); ap.add_argument("tempos"); ap.add_argument("saida"); ap.add_argument("--titulo", default="Storyboard")
ap.add_argument("--quadro", nargs="*", default=[]); ap.add_argument("--elenco", nargs="*", default=[]); ap.add_argument("--nota", nargs="*", default=[])
a = ap.parse_args()
J = json.loads(pathlib.Path(a.tempos).read_text(encoding="utf-8"))


def b64(f):
    f = pathlib.Path(f)
    return ("image/png" if f.suffix.lower() == ".png" else "image/jpeg"), base64.b64encode(f.read_bytes()).decode()


IMG = {q.split("=")[0]: b64(q.split("=", 1)[1]) for q in a.quadro}
TIP = {"inserto": "#6aa6ff", "aberto": "#7bd88f", "geral": "#7bd88f", "medio": "#ffd23f", "close": "#ff9a1f", "detalhe": "#ff6b6b", "cartao": "#c8a2ff"}
cards = []
for j in J:
    im = ""
    if j["p"] in IMG:
        t, d = IMG[j["p"]]
        im = f'<img src="data:{t};base64,{d}" alt="quadro {j["p"]}">'
    cards.append(
        f'<article class="f{" k" if im else ""}">{im}<div class="h"><b>{j["p"].upper()}</b><span>{j["t0"]:.1f}s · {j["t1"] - j["t0"]:.1f}s</span>'
        f'<i style="background:{TIP.get(j["tipo"], "#999")}">{j["tipo"]}</i><i style="background:#c9d2e0">{html.escape(j["lugar"])}</i></div>'
        f'<p class="a">{html.escape(j["acao"])}</p><p class="fala">“{html.escape(j["fala"])}”</p></article>')
el = "".join(f'<img src="data:{t};base64,{d}" alt="elenco">' for t, d in (b64(f) for f in a.elenco))
notas = "".join(f"<li>{html.escape(x)}</li>" for x in a.nota)
CSS = """:root{--bg:#0e1117;--card:#171c25;--fg:#e8ecf3;--mut:#93a0b4}*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font-family:Inter,Segoe UI,sans-serif;padding:16px}
main{max-width:1200px;margin:auto}h1{font-size:26px;margin:8px 0 4px}h2{margin:28px 0 10px;font-size:18px;color:#FF9A1F}
.sub,ul{color:var(--mut)}ul{line-height:1.6;padding-left:20px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.f{background:var(--card);border-radius:12px;padding:10px 12px}
.f.k{border:1px solid #FF9A1F55}.f img{width:100%;border-radius:8px;display:block;margin-bottom:8px}
.h{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--mut);flex-wrap:wrap}.h b{color:var(--fg);font-size:14px;margin-right:4px}
.h i{font-style:normal;color:#111;border-radius:6px;padding:1px 7px;font-size:11px;font-weight:700}.h i:first-of-type{margin-left:auto}
.a{margin:8px 0 4px;font-size:14px;line-height:1.4}.fala{margin:0;font-size:13px;color:var(--mut);font-style:italic}
.el img{width:100%;border-radius:10px;margin-bottom:10px}"""
elenco = f"<h2>Elenco</h2><div class='el'>{el}</div>" if el else ""
H = (f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
     f'<title>{html.escape(a.titulo)}</title><style>{CSS}</style></head><body><main>'
     f'<h1>{html.escape(a.titulo)}</h1><p class="sub">{len(J)} planos · {J[-1]["t1"]:.0f} s · vertical 1080×1920</p><ul>{notas}</ul>'
     f'<h2>Planos</h2><div class="g">{"".join(cards)}</div>{elenco}</main></body></html>')
pathlib.Path(a.saida).write_text(H, encoding="utf-8")
print("ok", a.saida, len(H) // 1024, "KB")

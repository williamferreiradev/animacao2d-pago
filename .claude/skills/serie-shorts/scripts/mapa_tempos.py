"""Casa cada plano (âncora = primeiras palavras) com o tempo real das palavras. Gera tempos.json ao lado do planos.txt.
planos.txt: id|âncora|tipo|lugar|ação   (linhas com # são comentário)
Uso: python -X utf8 mapa_tempos.py planos.txt palavras_roteiro.json [--folga 1.2]"""
import json, re, pathlib, unicodedata, argparse

ap = argparse.ArgumentParser(); ap.add_argument("planos"); ap.add_argument("palavras"); ap.add_argument("--folga", type=float, default=1.2)
a = ap.parse_args()
PL = pathlib.Path(a.planos)
W = json.loads(pathlib.Path(a.palavras).read_text(encoding="utf-8"))


def n(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", s)


ws = [n(w["word"]) for w in W]
P = [l.split("|") for l in PL.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
pos, out = 0, []
for pid, anc, tipo, lugar, acao in P:
    k = [n(x) for x in anc.split()]
    achou = next((i for i in range(pos, len(ws)) if ws[i:i + len(k)] == k), None)
    if achou is None:
        raise SystemExit(f"NÃO ACHEI a âncora do {pid}: '{anc}'")
    t0 = 0.0 if not out else round(max(0, W[achou]["start"] - .1), 2)
    out.append(dict(p=pid, tipo=tipo, lugar=lugar, acao=acao, t0=t0, wi=achou))
    pos = achou + 1
for i, o in enumerate(out):
    nxt = out[i + 1] if i + 1 < len(out) else None
    o["t1"] = nxt["t0"] if nxt else round(W[-1]["end"] + a.folga, 2)
    o["fala"] = " ".join(w["word"] for w in W[o["wi"]:(nxt["wi"] if nxt else len(W))])
(PL.parent / "tempos.json").write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf-8")
for o in out:
    print(f'{o["p"]:5} {o["t0"]:6.2f} {o["t1"] - o["t0"]:4.1f}s {o["tipo"]:8} {o["fala"]}')
curtos = [o["p"] for o in out if o["t1"] - o["t0"] < 1.0]
if curtos:
    print("ATENÇÃO: planos com menos de 1 s (junte com o vizinho):", ", ".join(curtos))

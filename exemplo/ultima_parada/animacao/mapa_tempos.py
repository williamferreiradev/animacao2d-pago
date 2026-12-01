"""Casa cada plano (âncora = primeiras palavras) com o tempo real das palavras do EP01. Gera tempos.json."""
import json, re, pathlib, unicodedata
AQUI = pathlib.Path(__file__).parent
W = json.loads((AQUI / "palavras_roteiro.json").read_text(encoding="utf-8"))
def n(s):
    s = unicodedata.normalize("NFD", s.lower()); s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", s)
ws = [n(w["word"]) for w in W]
P = [l.split("|") for l in (AQUI / "planos.txt").read_text(encoding="utf-8").splitlines() if l and not l.startswith("#")]
FIM = W[-1]["end"] + 1.2
pos, out = 0, []
for pid, anc, tipo, lugar, acao in P:
    a = [n(x) for x in anc.split()]; achou = None
    for i in range(pos, len(ws)):
        if ws[i:i + len(a)] == a: achou = i; break
    if achou is None: raise SystemExit("NÃO ACHEI " + pid + " " + anc)
    t0 = 0.0 if not out else max(0, W[achou]["start"] - 0.1)
    out.append(dict(p=pid, tipo=tipo, lugar=lugar, acao=acao, t0=round(t0, 2), wi=achou)); pos = achou + 1
for k, o in enumerate(out):
    o["t1"] = out[k + 1]["t0"] if k + 1 < len(out) else round(FIM, 2)
    wf = out[k + 1]["wi"] if k + 1 < len(out) else len(W)
    o["fala"] = " ".join(w["word"] for w in W[o["wi"]:wf])
json.dump(out, open(AQUI / "tempos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
for o in out: print(f'{o["p"]} {o["t0"]:6.2f} {o["t1"]-o["t0"]:4.1f}s {o["tipo"]:8} {o["fala"]}')

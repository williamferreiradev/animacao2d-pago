"""Troca as palavras do Whisper pelas do roteiro, mantendo os tempos (difflib). Corrige nomes mal ouvidos.
Uso: python -X utf8 alinhar.py palavras.json narracao.txt palavras_roteiro.json"""
import json, re, difflib, unicodedata, pathlib, sys

W = json.load(open(sys.argv[1], encoding="utf-8"))
S = pathlib.Path(sys.argv[2]).read_text(encoding="utf-8").replace("—", " ").split()


def n(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", s)


a = [n(w["word"]) for w in W]
b = [n(s) for s in S]
out = []
for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if op == "equal":
        for k in range(j2 - j1):
            w = W[i1 + k]
            out.append({"word": S[j1 + k], "start": w["start"], "end": w["end"]})
    elif op in ("replace", "insert") and j2 > j1:
        if i2 > i1:
            t0, t1 = W[i1]["start"], W[i2 - 1]["end"]
        else:
            t0 = W[i1 - 1]["end"] if i1 > 0 else 0
            t1 = W[i1]["start"] if i1 < len(W) else t0 + .3 * (j2 - j1)
        L = [max(1, len(b[j])) for j in range(j1, j2)]
        tot, acc = sum(L), t0
        for k, j in enumerate(range(j1, j2)):
            d = (t1 - t0) * L[k] / tot
            out.append({"word": S[j], "start": round(acc, 3), "end": round(acc + d, 3)})
            acc += d
        print(op, [W[i]["word"] for i in range(i1, i2)], "->", S[j1:j2])
json.dump(out, open(sys.argv[3], "w", encoding="utf-8"), ensure_ascii=False)
print(len(out), "palavras; fim", out[-1]["end"])

"""Gera os seq.json do EP01 (testes e completo) a partir de tempos.json. Uso: python montar_seq.py"""
import json, pathlib
AQUI = pathlib.Path(__file__).parent
# Narração é OPCIONAL: coloque narracao_ep01.wav (ou .mp3) nesta pasta, ou em ../../entrada/. Sem ela, o vídeo sai só com sons e legenda.
NARRACAO = next((str(c.relative_to(AQUI)) if AQUI in c.parents else str(c) for c in
    [AQUI / "narracao_ep01.wav", AQUI / "narracao_ep01.mp3", AQUI / "../../entrada/narracao_ep01.wav", AQUI / "../../entrada/narracao_ep01.mp3"] if c.exists()), None)
J = {j["p"]: j for j in json.loads((AQUI / "tempos.json").read_text(encoding="utf-8"))}
BASE = {"tema": "apocalipse", "formato": "9:16", "extras": ["up.js", "onibus.js"],
        "tema_extra": {"destaque": "#FF9A1F", "perigo": "#FF4D57", "acento": "#FFD23F", "leg": {"tam": 50}},
        "palavras": "palavras_roteiro.json",
        "cores": {"SERRA": "o", "VAZIO.": "r", "ABERTA.": "r", "ATACANDO": "r", "FORRÓ": "y", "FAROL,": "y", "TONHO,": "o", "TONHO": "o", "ACOSTAMENTO.": "o",
                  "LANTERNA": "y", "DEVAGAR.": "r", "TOSSIR.": "r", "BRAÇO.": "o", "QUARENTA": "r", "ENFAIXADO.": "r", "MORDIDA": "r", "ROSTO": "r", "UM:": "o", "DOIS:": "b", "COMENTA": "o"},
        "render": {"cq": 24, "q": 88, "chromium": ["--enable-gpu-rasterization", "--ignore-gpu-blocklist", "--use-angle=d3d11"]}}
def relay(t0, t1, v=.12):  # clique do pisca-alerta (liga e desliga)
    out, t = [], t0
    while t < t1: out.append(["clique", round(t, 2), v]); t += .5
    return out
def seq(nome, planos, sons):
    S = dict(BASE, nome=nome, pasta=f"render_{nome}", saida=f"saida/{nome}.mp4", sons=sons,
             cenas=[[f"cenas/{p}.js", J[p]["t0"], J[p]["t1"], f"var T0={J[p]['t0']};"] for p in planos])
    if NARRACAO: S["audio"] = NARRACAO
    (AQUI / f"seq_{nome}.json").write_text(json.dumps(S, ensure_ascii=False, indent=1), encoding="utf-8"); print("ok", nome)
seq("teste_gancho", ["p01", "p02", "p03", "p04", "p05"],
    [["drone", 0, .22, 12.2], ["impacto", .55, .35], ["vento", 1.4, .25, 3.6], ["whoosh", 6.9, .2]] + relay(0, 12.2))
seq("teste_gesto", ["p27", "p28", "p29"], [["drone", 58.15, .2, 5.9], ["susto", 61.62, .35]] + relay(58.15, 64.0, .08))
seq("teste_climax", ["p33", "p34"], [["vento", 70.05, .15, 1.3], ["impacto", 72.28, .9], ["susto", 72.28, .6], ["drone", 72.3, .3, 1.5]])
TODOS = [j for j in J]
FIM = J["p37"]["t1"]
SONS = ([["drone", 0, .2, 43.6], ["drone", 45.35, .2, 24.6], ["drone", 72.3, .26, FIM - 72.35]]
        + relay(0, 43.7) + relay(45.4, 69.9) + relay(73.9, FIM - .1, .1)
        + [["impacto", .55, .35], ["vento", 1.4, .25, 3.6], ["whoosh", 6.9, .2], ["vento", 35.2, .2, 3.3], ["vento", 50.15, .18, 1.6],
           ["passos", 28.7, .3, 1.8], ["passos", 47.1, .25, 2.9], ["susto", 61.64, .35], ["coracao", 64.1, .35, 5.8],
           ["vento", 70.05, .15, 1.4], ["impacto", 72.28, .9], ["susto", 72.28, .6], ["pop", 73.88, .5], ["pop", 78.02, .5], ["pop", 82.12, .5]])
seq("EP01_o_banco_vazio", TODOS, SONS)

#!/usr/bin/env python3
"""Junta o motor (temas + motor + rig + kit + extras do canal) e UM cena.js num HTML autocontido.
Uso:
  python montar.py cena.js saida.html [--tema terror] [--vertical] [--extra elenco.js ...] [--titulo "Cena"] [--dur 6]
Se existir animacao.json na pasta atual (ou --config caminho), lê dele: tema, formato ("16:9"/"9:16"), extras, tema_extra.
O cena.js pode usar DUR e LEG (o render.py troca pelos valores reais do plano)."""
import sys, re, json, pathlib, argparse

A = pathlib.Path(__file__).resolve().parent.parent / "assets"


def ler_config(caminho=None):
    p = pathlib.Path(caminho) if caminho else pathlib.Path.cwd() / "animacao.json"
    if p.exists():
        cfg = json.loads(p.read_text(encoding="utf-8"))
        cfg["_base"] = str(p.parent)
        return cfg
    return {}


def montar_html(cena, tema="base", formato="16:9", extras=(), titulo="Cena", tema_extra=None, base="."):
    w, h = (720, 1280) if formato in ("9:16", "vertical") else (1280, 720)
    cfg = f"var FORMATO={{w:{w},h:{h}}};var TEMA_NOME={json.dumps(tema)};var TEMA_EXTRA={json.dumps(tema_extra or {}, ensure_ascii=False)};"
    ext = ""
    for e in extras:
        p = pathlib.Path(e)
        if not p.is_absolute():
            p = pathlib.Path(base) / p
        ext += f"\n/* extra: {p.name} */\n" + p.read_text(encoding="utf-8")
    t = (A / "template.html").read_text(encoding="utf-8")
    rep = {"__TITULO__": titulo, "__MAXW__": "1000" if w > h else "420", "__W2__": str(w + 100), "__H2__": str(h + 100), "__W__": str(w), "__H__": str(h)}
    for k, v in rep.items():
        t = t.replace(k, v)
    for marca, conteudo in (("/*CONFIG*/", cfg), ("/*TEMAS*/", (A / "temas.js").read_text(encoding="utf-8")), ("/*MOTOR*/", (A / "motor.js").read_text(encoding="utf-8")),
                            ("/*RIG*/", (A / "rig.js").read_text(encoding="utf-8")), ("/*KIT*/", (A / "kit.js").read_text(encoding="utf-8")),
                            ("/*EXTRAS*/", ext), ("/*CENA*/", cena)):
        t = t.replace(marca, conteudo, 1)
    return t


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cena"); ap.add_argument("saida")
    ap.add_argument("--tema"); ap.add_argument("--vertical", action="store_true"); ap.add_argument("--extra", nargs="*", default=None)
    ap.add_argument("--titulo", default=None); ap.add_argument("--dur", type=float, default=None); ap.add_argument("--config")
    a = ap.parse_args()
    cfg = ler_config(a.config)
    cena = pathlib.Path(a.cena).read_text(encoding="utf-8")
    cena = re.sub(r"\bDUR\b", str(a.dur if a.dur is not None else 6), cena)
    cena = re.sub(r"\bLEG\b", "[]", cena)
    html = montar_html(cena, a.tema or cfg.get("tema", "base"), "9:16" if a.vertical else cfg.get("formato", "16:9"),
                       a.extra if a.extra is not None else cfg.get("extras", []), a.titulo or pathlib.Path(a.cena).stem,
                       cfg.get("tema_extra"), cfg.get("_base", "."))
    out = pathlib.Path(a.saida); out.parent.mkdir(parents=True, exist_ok=True); out.write_text(html, encoding="utf-8")
    print(f"ok {out} ({len(html)//1024} KB)")

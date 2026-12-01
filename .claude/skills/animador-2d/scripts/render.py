#!/usr/bin/env python3
"""RENDER do animador-2d: quadro a quadro no Chromium (Playwright) → FFmpeg (NVENC se tiver, senão libx264).
Modo 1 · HTMLs soltos:   python render.py cena1.html cena2.html --out saida/teste.mp4 [--audio narracao.wav]
Modo 2 · vídeo inteiro:  python render.py --seq seq.json [--stills] [--folha] [--so 3,4] [--j 3] [--escala 1.5]
  seq.json (caminhos relativos à pasta do seq.json):
  {"nome":"ep01","tema":"terror","formato":"16:9","extras":["elenco.js"],"tema_extra":{},
   "audio":"audio/narracao.wav","palavras":"audio/palavras.json","cores":{"PORTA":"r"},
   "musica":{"arquivo":"midia/musica.mp3","volume":0.12},
   "sons":[["susto",12.4,0.8],["drone",0,0.25,30],["passos",3.0,0.4,2.0]],
   "pasta":"render","saida":"saida/ep01.mp4",
   "cenas":[["cenas/c01.js",0.00,4.20],["cenas/c02.js",4.20,9.00,"var MODO=2;"]]}
  Em cada cena.js, DUR vira a duração exata do plano e LEG vira a legenda palavra a palavra daquele trecho.
  Cache: uma cena só re-renderiza se o HTML dela mudou. --stills: 3 quadros por cena. --folha: folha de contato + storyboard.html."""
import sys, json, re, pathlib, subprocess, tempfile, shutil, hashlib, argparse, functools
AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from montar import montar_html  # noqa: E402

FPS = 30


@functools.lru_cache(None)
def encoder(cq=18):
    try:
        r = subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=c=black:s=256x256:d=0.2", "-c:v", "h264_nvenc", "-f", "null", "-"], capture_output=True, timeout=30)
        if r.returncode == 0:
            return ["-c:v", "h264_nvenc", "-rc", "vbr", "-cq", str(cq), "-b:v", "0", "-maxrate", "12M", "-bufsize", "24M", "-preset", "p4"]
    except Exception:
        pass
    return ["-c:v", "libx264", "-preset", "veryfast", "-crf", str(cq)]


def frames_para_mp4(pg, n, mp4, tmpdir, cq=18, vf=None, q=92):
    """Leve: os quadros vão direto do navegador para o FFmpeg pela memória (sem gravar JPEG no disco)."""
    cmd = ["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-"]
    cmd += (["-vf", vf] if vf else []) + encoder(cq) + ["-pix_fmt", "yuv420p", "-r", str(FPS), str(mp4)]
    ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for k in range(n):
        pg.evaluate(f"window.__render({k / FPS})")
        ff.stdin.write(pg.screenshot(type="jpeg", quality=q))
    ff.stdin.close()
    if ff.wait():
        raise RuntimeError("ffmpeg falhou em " + str(mp4))


def abrir(pg, html):
    erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.goto(pathlib.Path(html).resolve().as_uri() + "?render=1")
    pg.wait_for_function("!!window.__render", timeout=15000)
    pg.wait_for_timeout(500)  # fontes
    return erros


def worker(job):
    from playwright.sync_api import sync_playwright
    J = json.loads(pathlib.Path(job).read_text(encoding="utf-8"))
    with sync_playwright() as p:
        b = p.chromium.launch(args=J.get("chromium", []))
        pg = b.new_page(viewport={"width": J["w"], "height": J["h"]}, device_scale_factor=J["escala"])
        for it in J["itens"]:
            try:
                erros = abrir(pg, it["html"])
            except Exception as e:
                print(f"[{it['i']}] FALHOU AO CARREGAR {it['html']}: {e}", flush=True); continue
            if J["stills"]:
                for q in (.15, .5, .85):
                    pg.evaluate(f"window.__render({it['n'] / FPS * q})")
                    pg.screenshot(path=str(pathlib.Path(it["stills"]) / f"c{it['i']:03d}_{int(q*100)}.jpg"), type="jpeg", quality=82)
            else:
                tmp = pathlib.Path(tempfile.mkdtemp())
                frames_para_mp4(pg, it["n"], it["clip"], tmp, J.get("cq", 18), J.get("vf"), J.get("q", 92))
                shutil.rmtree(tmp, ignore_errors=True)
                pathlib.Path(it["clip"] + ".hash").write_text(it["hash"])
            print(f"[{it['i']}] {pathlib.Path(it['html']).stem} {it['n']} quadros", "ERRO JS: " + erros[0][:300] if erros else "ok", flush=True)
        b.close()


def paralelo(itens, w, h, escala, stills, j, pasta, rcfg=None):
    grupos = [itens[k::j] for k in range(j) if itens[k::j]]
    procs = []
    for g_i, g in enumerate(grupos):
        jf = pasta / f"_job{g_i}.json"
        jf.write_text(json.dumps(dict({"w": w, "h": h, "escala": escala, "stills": stills, "itens": g}, **(rcfg or {}))), encoding="utf-8")
        procs.append(subprocess.Popen([sys.executable, "-X", "utf8", __file__, "--worker", str(jf)]))
    if any(p.wait() for p in procs):
        sys.exit("erro ao renderizar (veja as mensagens acima)")


# ---------------- legenda a partir das palavras ----------------
def ler_palavras(p):
    d = json.loads(pathlib.Path(p).read_text(encoding="utf-8"))
    if isinstance(d, dict):
        d = d.get("words") or d.get("palavras") or d.get("segments") or []
    out = []
    for w in d:
        if isinstance(w, (list, tuple)):
            out.append([str(w[0]).strip(), float(w[1]), float(w[2])])
        else:
            out.append([str(w.get("word") or w.get("palavra") or w.get("text")).strip(), float(w.get("start", w.get("inicio", 0))), float(w.get("end", w.get("fim", 0)))])
    return [w for w in out if w[0]]


def legenda(W, t0, t1, cores, maxp=4):
    ws = [w for w in W if t0 - .05 <= w[1] < t1 - .02]
    gr, g = [], []
    for w in ws:
        g.append(w)
        if len(g) == maxp or re.search(r"[.,!?…:;]$", w[0]):
            gr.append(g); g = []
    if g:
        gr.append(g)
    out = []
    for i, g in enumerate(gr):
        fim = min(t1, gr[i + 1][0][1] if i + 1 < len(gr) else g[-1][2] + .6, g[-1][2] + .7) - t0
        ww = []
        for w, a, b in g:
            s = re.sub(r"[.,!?\"“”:;…()]", "", w).upper()
            ww.append([s, round(max(0, a - t0), 3)] + ([cores[s]] if s in cores else []))
        out.append({"ate": round(fim, 3), "w": ww})
    return json.dumps(out, ensure_ascii=False)


# ---------------- sons sintetizados (sem licença de terceiros) ----------------
SONS = {  # nome: (tipo, expressão/filtro, duração padrão)
    "impacto": ("t", "(sin(2*PI*50*t)+0.6*sin(2*PI*82*t))*exp(-3.5*t)", 1.6),
    "susto": ("t", "0.4*(sin(2*PI*(900+400*t)*t)+sin(2*PI*(1310+300*t)*t)+sin(2*PI*(1650-200*t)*t))*exp(-2.2*t)*(1-exp(-60*t))", 1.6),
    "clique": ("t", "0.8*sin(2*PI*1800*t)*exp(-90*t)", 0.12),
    "pop": ("t", "0.6*sin(2*PI*(700-450*t)*t)*exp(-22*t)", 0.25),
    "ding": ("t", "0.5*sin(2*PI*1320*t)*exp(-4*t)+0.25*sin(2*PI*2640*t)*exp(-6*t)", 1.2),
    "moeda": ("t", "0.5*sin(2*PI*2093*t)*exp(-8*t)+0.5*sin(2*PI*2637*(t-0.08))*exp(-7*(t-0.08))*gte(t,0.08)", 0.9),
    "coracao": ("t", "0.9*sin(2*PI*50*mod(t,0.85))*exp(-18*mod(t,0.85))+0.7*sin(2*PI*45*(mod(t,0.85)-0.22))*exp(-18*(mod(t,0.85)-0.22))*gte(mod(t,0.85),0.22)", 3.4),
    "drone": ("t", "0.3*sin(2*PI*55*t)+0.2*sin(2*PI*82.4*t)*(0.6+0.4*sin(2*PI*0.2*t))+0.12*sin(2*PI*58*t)", 10),
    "porta": ("t", "0.4*sin(2*PI*(260+60*sin(2*PI*0.8*t))*t)*exp(-1.2*t)", 1.6),
    "subida": ("t", "0.3*sin(2*PI*(200+500*t*t)*t)*(t/1.5)", 1.5),
    "whoosh": ("r", "pink|bandpass=f=1200:w=900,afade=t=in:d=0.25,afade=t=out:st=0.3:d=0.4", 0.7),
    "vento": ("r", "brown|bandpass=f=400:w=300,volume='0.6+0.4*sin(2*PI*0.3*t)':eval=frame", 8),
    "passos": ("r", "pink|bandpass=f=900:w=600,volume='gt(sin(2*PI*2*t),0.85)':eval=frame", 3),
    "trovao": ("r", "brown|lowpass=f=300,afade=t=out:st=0.2:d=2.8", 3),
    "chuva": ("r", "white|highpass=f=1500,lowpass=f=6000", 10),
}


def filtro_som(nome, at, vol, dur=None):
    tipo, ex, d0 = SONS[nome]
    d = dur or d0
    ms = int(at * 1000)
    if tipo == "t":
        return f"aevalsrc='{ex}':s=48000:d={d},afade=t=out:st={max(0, d - .05):.3f}:d=0.05,adelay={ms}|{ms},volume={vol}"
    cor, fl = ex.split("|", 1)
    return f"anoisesrc=color={cor}:amplitude=1:d={d}:r=48000,{fl},adelay={ms}|{ms},volume={vol}"


def mixar(video, total, saida, audio=None, a0=0.0, musica=None, sons=(), base=pathlib.Path(".")):
    ins = ["-i", str(video)]
    g, labs, idx = [], [], 1
    if audio:
        ins += ["-i", str(base / audio)]
        g.append(f"[{idx}:a]atrim={a0}:{a0 + total:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,asplit=2[voz][vozsc]")
        labs.append("[voz]"); idx += 1
    if musica:
        ins += ["-stream_loop", "-1", "-i", str(base / musica["arquivo"])]
        g.append(f"[{idx}:a]atrim=0:{total:.3f},aresample=48000,aformat=channel_layouts=stereo,volume={musica.get('volume', .12)}[mus0]")
        if audio:
            g.append("[mus0][vozsc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=450[mus]")
        else:
            g[-1] = g[-1].replace("[mus0]", "[mus]")
        labs.append("[mus]"); idx += 1
    elif audio:
        g.append("[vozsc]anullsink")
    for i, s in enumerate(sons):
        g.append(filtro_som(s[0], s[1] - a0, s[2] if len(s) > 2 else .5, s[3] if len(s) > 3 else None) + f"[s{i}]"); labs.append(f"[s{i}]")
    if not labs:
        shutil.copy(video, saida); return
    g.append("".join(labs) + f"amix=inputs={len(labs)}:normalize=0:duration=longest,atrim=0:{total:.3f},aresample=48000[mix]")
    fc = ";".join(g)
    tmp = pathlib.Path(saida).with_suffix(".mix.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error"] + ins + ["-filter_complex", fc, "-map", "[mix]", "-c:a", "pcm_s16le", str(tmp)], check=True)
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tmp), "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", o, re.S).group(0))
    af = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}"
          f":offset={m['target_offset']}:linear=true,alimiter=limit=0.89:level=false")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-i", str(tmp), "-map", "0:v", "-map", "1:a", "-af", af, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-t", f"{total:.3f}", "-movflags", "+faststart", str(saida)], check=True)
    tmp.unlink(missing_ok=True)


def juntar(clips, saida):
    lst = pathlib.Path(saida).with_suffix(".txt")
    lst.write_text("".join(f"file '{pathlib.Path(c).resolve().as_posix()}'\n" for c in clips), encoding="utf-8")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(saida)], check=True)
    lst.unlink()


def folha(itens, pasta, nome, textos):
    from PIL import Image, ImageDraw
    ims = []
    for it in itens:
        f = pasta / "stills" / f"c{it['i']:03d}_50.jpg"
        if f.exists():
            ims.append((it, Image.open(f)))
    if not ims:
        return
    tw = 480; th = int(ims[0][1].height * tw / ims[0][1].width); cols = min(4, len(ims)); rows = (len(ims) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (tw + 10) + 10, rows * (th + 40) + 10), (16, 18, 24)); d = ImageDraw.Draw(sheet)
    for k, (it, im) in enumerate(ims):
        x, y = 10 + (k % cols) * (tw + 10), 10 + (k // cols) * (th + 40)
        sheet.paste(im.resize((tw, th)), (x, y)); d.text((x, y + th + 6), f"{it['i']:03d} · {pathlib.Path(it['arq']).stem} · {it['dur']:.1f}s", fill=(230, 230, 230))
    sheet.save(pasta / f"folha_{nome}.jpg", quality=85)
    cards = "".join(f"<figure><div class=t>" + "".join(f"<img src='stills/c{it['i']:03d}_{q}.jpg'>" for q in (15, 50, 85)) +
                    f"</div><figcaption><b>{it['i']:03d} · {pathlib.Path(it['arq']).stem}</b> · {it['t0']:.2f}–{it['t1']:.2f} s ({it['dur']:.1f} s)<br>{textos.get(it['i'], '')}</figcaption></figure>" for it, _ in ims)
    (pasta / f"storyboard_{nome}.html").write_text(f"""<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Storyboard {nome}</title>
<style>body{{background:#0e1117;color:#e6e8ee;font-family:system-ui,sans-serif;margin:0;padding:16px}}h1{{font-size:22px}}figure{{margin:0 0 18px;background:#161a22;border-radius:10px;padding:10px}}
.t{{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}}img{{width:100%;border-radius:6px;display:block}}figcaption{{font-size:14px;margin-top:8px;color:#b9c0cc;line-height:1.5}}</style>
<h1>Storyboard · {nome}</h1>{cards}""", encoding="utf-8")
    print("folha:", pasta / f"folha_{nome}.jpg", "· storyboard:", pasta / f"storyboard_{nome}.html")


def modo_seq(a):
    sp = pathlib.Path(a.seq).resolve(); base = sp.parent; S = json.loads(sp.read_text(encoding="utf-8"))
    nome = S.get("nome", sp.stem); vert = S.get("formato", "16:9") in ("9:16", "vertical"); w, h = (720, 1280) if vert else (1280, 720)
    pasta = base / S.get("pasta", "render"); (pasta / "clips").mkdir(parents=True, exist_ok=True); (pasta / "html").mkdir(exist_ok=True); (pasta / "stills").mkdir(exist_ok=True)
    W = ler_palavras(base / S["palavras"]) if S.get("palavras") else []
    cores = {k.upper(): v for k, v in S.get("cores", {}).items()}
    cenas = S["cenas"]; T0 = cenas[0][1]; so = [int(x) for x in (a.so or "").split(",") if x]
    itens, textos = [], {}
    for i, c in enumerate(cenas, 1):
        arq, t0, t1 = c[0], float(c[1]), float(c[2]); pre = c[3] if len(c) > 3 else ""
        n = round((t1 - T0) * FPS) - round((t0 - T0) * FPS); dur = n / FPS
        js = (base / arq).read_text(encoding="utf-8"); lg = legenda(W, t0, t1, cores, 3 if vert else 4)
        js = re.sub(r"\bDUR\b", f"{dur:.4f}", js); js = re.sub(r"\bLEG\b", lambda m: lg, js)
        html = montar_html(pre + "\n" + js, S.get("tema", "base"), S.get("formato", "16:9"), S.get("extras", []), f"{nome} {i:03d}", S.get("tema_extra"), base)
        hh = hashlib.md5(html.encode()).hexdigest()[:12]; hp = pasta / "html" / f"c{i:03d}.html"; hp.write_text(html, encoding="utf-8")
        clip = pasta / "clips" / f"c{i:03d}.mp4"
        itens.append({"i": i, "arq": arq, "t0": t0, "t1": t1, "dur": dur, "n": n, "html": str(hp), "hash": hh, "clip": str(clip), "stills": str(pasta / "stills")})
        textos[i] = " ".join(w[0] for w in W if t0 - .05 <= w[1] < t1 - .02)
    alvo = [it for it in itens if not so or it["i"] in so]
    if not a.stills and not a.folha:
        alvo = [it for it in alvo if not (pathlib.Path(it["clip"]).exists() and pathlib.Path(it["clip"] + ".hash").exists() and pathlib.Path(it["clip"] + ".hash").read_text() == it["hash"])]
    print(f"{nome}: {len(itens)} cenas, {len(alvo)} para {'quadros' if (a.stills or a.folha) else 'render'} · encoder {encoder()[1]} · cq {S.get('render', {}).get('cq', 18)}", flush=True)
    if alvo:
        RC = S.get("render", {})  # leve: {"cq":21,"q":88,"grao":6,"chromium":[...]} — grão no FFmpeg (o extras zera o grão SVG no render)
        rcfg = {"cq": RC.get("cq", 18), "q": RC.get("q", 92), "chromium": RC.get("chromium", []),
                "vf": (f"noise=alls={RC['grao']}:allf=t" if RC.get("grao") else None)}
        paralelo(alvo, w, h, a.escala, a.stills or a.folha, max(1, a.j), pasta, rcfg)
    if a.folha:
        folha(itens if not so else alvo, pasta, nome, textos)
    if a.stills or a.folha or so:
        return
    video = pasta / f"{nome}_video.mp4"; juntar([it["clip"] for it in itens], video)
    total = itens[-1]["t1"] - T0; saida = base / S.get("saida", f"saida/{nome}.mp4"); saida.parent.mkdir(parents=True, exist_ok=True)
    mixar(video, total, saida, S.get("audio"), T0, S.get("musica"), S.get("sons", []), base)
    print("pronto:", saida)


def modo_htmls(a):
    pasta = pathlib.Path(tempfile.mkdtemp()); itens = []
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg0 = b.new_page()
        for i, hp in enumerate(a.htmls, 1):
            abrir(pg0, hp); d = pg0.evaluate("window.__DUR"); wv = pg0.evaluate("window.__W"); hv = pg0.evaluate("window.__H")
            itens.append({"i": i, "arq": hp, "t0": 0, "t1": d, "dur": d, "n": round(d * FPS), "html": str(pathlib.Path(hp).resolve()), "hash": "", "clip": str(pasta / f"c{i:03d}.mp4"), "stills": str(pasta)})
        b.close()
    paralelo(itens, wv, hv, a.escala, False, max(1, min(a.j, len(itens))), pasta)
    out = pathlib.Path(a.out); out.parent.mkdir(parents=True, exist_ok=True); video = pasta / "video.mp4"; juntar([it["clip"] for it in itens], video)
    total = sum(it["n"] for it in itens) / FPS
    mixar(video, total, out, str(pathlib.Path(a.audio).resolve()) if a.audio else None, 0.0, None, [], pathlib.Path("."))
    shutil.rmtree(pasta, ignore_errors=True); print("pronto:", out)


if __name__ == "__main__":
    if "--worker" in sys.argv:
        worker(sys.argv[sys.argv.index("--worker") + 1]); sys.exit()
    ap = argparse.ArgumentParser()
    ap.add_argument("htmls", nargs="*"); ap.add_argument("--seq"); ap.add_argument("--out", default="saida/teste.mp4"); ap.add_argument("--audio")
    ap.add_argument("--stills", action="store_true"); ap.add_argument("--folha", action="store_true"); ap.add_argument("--so")
    ap.add_argument("--j", type=int, default=3); ap.add_argument("--escala", type=float, default=1.5)
    a = ap.parse_args()
    modo_seq(a) if a.seq else modo_htmls(a)

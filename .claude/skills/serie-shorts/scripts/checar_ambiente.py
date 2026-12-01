"""Confere se o computador tem o que a série precisa (sem instalar nada).
Uso: python -X utf8 checar_ambiente.py      → imprime uma tabela e, no fim, os comandos de instalação do que faltar."""
import shutil, subprocess, sys, importlib.util

itens, faltam = [], []


def ok(nome, bom, detalhe, comando=None, pra_que=""):
    itens.append((nome, bom, detalhe, pra_que))
    if not bom and comando:
        faltam.append((nome, comando, pra_que))


ok("Python 3.9+", sys.version_info >= (3, 9), sys.version.split()[0], "baixe em python.org", "roda os scripts")

ff = shutil.which("ffmpeg")
enc = "—"
if ff:
    try:
        r = subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=c=black:s=256x256:d=0.2", "-c:v", "h264_nvenc", "-f", "null", "-"],
                           capture_output=True, timeout=30)
        enc = "h264_nvenc (placa NVIDIA, rápido)" if r.returncode == 0 else "libx264 (processador)"
    except Exception:
        enc = "libx264 (processador)"
ok("FFmpeg", bool(ff), enc if ff else "não encontrado", "winget install Gyan.FFmpeg  (Mac: brew install ffmpeg)", "junta os quadros e o som no vídeo")

pw = importlib.util.find_spec("playwright") is not None
ok("Playwright", pw, "ok" if pw else "não encontrado", "pip install playwright", "desenha cada quadro no navegador")
if pw:
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(); b.close()
        ok("Chromium do Playwright", True, "ok")
    except Exception:
        ok("Chromium do Playwright", False, "não instalado", "python -m playwright install chromium", "o navegador que desenha")

fw = importlib.util.find_spec("faster_whisper") is not None
ok("faster-whisper", fw, "ok" if fw else "não encontrado", "pip install faster-whisper", "tira o tempo de cada palavra da narração")
for mod, cmd in (("numpy", "pip install numpy"), ("PIL", "pip install pillow")):
    t = importlib.util.find_spec(mod) is not None
    ok(mod, t, "ok" if t else "não encontrado", cmd, "contas de áudio e imagens das folhas")

print("| Programa | Situação | Detalhe |\n|---|---|---|")
for nome, bom, det, _ in itens:
    print(f"| {nome} | {'✅' if bom else '❌ falta'} | {det} |")
if faltam:
    print("\nFALTA INSTALAR (peça permissão antes, explicando pra que serve):")
    for nome, cmd, pra in faltam:
        print(f"- {nome} ({pra}): {cmd}")
else:
    print("\nTudo pronto. Nada pra instalar.")

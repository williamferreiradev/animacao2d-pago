"""Tempo de cada palavra de uma narração (faster-whisper na CPU; o áudio é lido via FFmpeg).
Uso: python -X utf8 transcrever.py narracao.wav palavras.json [--dica "nomes, lugares"] [--idioma pt] [--modelo small]
Gera palavras.json ([{word,start,end}]) e palavras_frases.json."""
import json, subprocess, argparse
import numpy as np
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser(); ap.add_argument("wav"); ap.add_argument("out")
ap.add_argument("--dica", default=""); ap.add_argument("--idioma", default="pt"); ap.add_argument("--modelo", default="small")
a = ap.parse_args()
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.wav, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
m = WhisperModel(a.modelo, device="cpu", compute_type="int8")
segs, _ = m.transcribe(x, language=a.idioma, initial_prompt=a.dica or None, word_timestamps=True, beam_size=5, vad_filter=False)
W, F = [], []
for s in segs:
    F.append([round(s.start, 2), round(s.end, 2), s.text.strip()])
    print(f"[{s.start:7.2f}] {s.text.strip()}", flush=True)
    for w in s.words:
        W.append({"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
json.dump(W, open(a.out, "w", encoding="utf-8"), ensure_ascii=False)
json.dump(F, open(a.out.replace(".json", "_frases.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(len(W), "palavras")

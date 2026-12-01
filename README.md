# animacao2d — 2D animation in code, for serialized vertical Shorts

Open-source toolkit for making **vertical animated series** (TikTok, Reels, YouTube Shorts) drawn 100% in code (SVG + JS), with no video generator and no stock footage. Built to be driven by [Claude Code](https://claude.com/claude-code).

## What's inside
| Path | What it is |
|---|---|
| `.claude/skills/animador-2d/` | The 2D animation engine: rigged characters, layered sets, a camera that never stops (parallax, push, pull, shake), word-by-word captions, synthesized sound effects, GPU-accelerated render (Playwright → FFmpeg). |
| `.claude/skills/serie-shorts/` | The series workflow: guided setup, a **series bible** that locks continuity (wounds don't vanish, nobody teleports, world rules never change), audience-choice scripts ("comment 1 or 2"), storyboard, tests, final render, posting text. |
| `exemplo/ultima_parada/` | A complete real episode (EP01 "O banco vazio") as reference: scenes, timing, storyboard, bible. |
| `CLAUDE.md` | The manual Claude Code reads automatically when you open the folder. |

## Quick start
**Easiest path:** install [Claude Code](https://claude.com/claude-code) and Python 3.9+, open this folder in Claude Code and type `Começar`. At the end of the setup questions it checks your machine (FFmpeg, Playwright, Chromium, Pillow, numpy, faster-whisper), explains what each missing piece is for, and **asks your permission before installing anything**.

**Manual path:**
1. Install Python 3.9+ and FFmpeg, then: `pip install playwright pillow numpy faster-whisper` and `playwright install chromium` (faster-whisper is only needed to time a recorded narration). Run `python .claude/skills/serie-shorts/scripts/checar_ambiente.py` to check your machine. Works on CPU (libx264); an NVIDIA GPU (NVENC) is used automatically when available and renders faster.
2. Open this folder in Claude Code and type `Começar` (or "Start"). It asks 8 questions, one at a time.

Test the example (narration is optional):
```
cd exemplo/ultima_parada/animacao
python montar_seq.py
python ../../../.claude/skills/animador-2d/scripts/render.py --seq seq_teste_gancho.json
```
Put `narracao_ep01.wav` in that folder and rerun `montar_seq.py` to add a voice track.

More detail in [`LEIA_PRIMEIRO.md`](LEIA_PRIMEIRO.md) (Portuguese).

## License
[MIT](LICENSE) © 2026 William Ferreira

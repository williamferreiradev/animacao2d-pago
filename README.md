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
1. Install Python 3, FFmpeg and Playwright (`pip install playwright && playwright install chromium`).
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

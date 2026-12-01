# Série de Shorts com Bíblia: passo a passo (1 página)

Crie uma **série animada vertical** (TikTok, Reels, Shorts, Facebook) em que **o público decide** o próximo episódio comentando 1 ou 2. Tudo é desenhado em código pelo Claude: sem gerador de vídeo e sem imagem de banco. A **bíblia** da série trava a continuidade: o machucado não some, ninguém some do lugar e as regras do mundo não mudam.

**Você precisa de:** Claude Code (plano Pro ou maior), **Python 3.9 ou mais novo** (python.org), um computador com Chrome e uns 5 GB livres. O resto (FFmpeg, Playwright etc.) o Claude confere e instala **com a sua permissão**.

## Instalar (2 minutos)
1. **Descompacte** esta pasta num lugar fácil, por exemplo `Documentos/minha-serie`.
2. **Abra a pasta no Claude Code:** no app, vá na aba **Code** e escolha a pasta. Ou abra o terminal dentro dela e digite `claude`.
3. **Digite:** `Começar`

Pronto. O resto é ele que pergunta.

## O que acontece depois que você digita "Começar"
Ele faz **8 perguntas, uma por vez**. Você responde com o número da opção ou escreve do seu jeito. Se não souber, diga "decide tu".

| Passo | Pergunta |
|---|---|
| 1 | Nome do canal (se não tiver, ele sugere 5) |
| 2 | Nicho: terror, mistério, ficção, drama, comédia ou infantil |
| 3 | Tema: quem fica preso onde (ele dá exemplos) |
| 4 | A ameaça e a regra que nunca muda |
| 5 | Personagem: o seu, ou **ele cria 3 únicos** e você escolhe 1 |
| 6 | Idioma e jeito de narrar |
| 7 | Voz: a sua, uma voz de IA grátis ou um arquivo |
| 8 | Final de cada episódio (1 ou 2) e duração |

No fim, ele **confere se o computador tem os programas** (FFmpeg, Playwright, faster-whisper). Se faltar algum, ele explica para que serve e **pede sua permissão** antes de instalar.

## Depois do começo: o episódio
Cada etapa só avança quando você diz **"aprovado"**:
1. 3 conceitos da série
2. Bíblia
3. Folha do elenco
4. Roteiro do EP01
5. Voz (você grava ou gera, e manda o arquivo)
6. Storyboard
7. 3 testes curtos
8. Episódio completo, com o texto de postagem

## Próximos episódios
Poste, espere os comentários e diga **"ganhou a 1"** ou **"ganhou a 2"**. Ele lê a bíblia, continua exatamente de onde parou e atualiza a bíblia no fim.

## Achou um erro?
Mande a lista do que está errado, por exemplo: "no segundo 12 a moça sumiu do banco" ou "o curativo trocou de braço". Ele corrige na raiz e anota a regra para não repetir.

## O que vem no pacote
| Pasta | O que é |
|---|---|
| `.claude/skills/serie-shorts/` | a skill: passo a passo, fases, travas de continuidade, modelos e scripts |
| `.claude/skills/animador-2d/` | o motor de animação 2D em código |
| `exemplo/ultima_parada/` | um episódio real completo, para servir de referência |
| `CLAUDE.md` | o manual que o Claude lê sozinho toda vez que você abre a pasta |

## Dicas
- **Lugar forte e fechado** rende mais: ônibus de madrugada, hospital no apagão, aeroporto vazio, elevador.
- **Voz de IA:** confira se o plano permite uso comercial e ligue o rótulo de IA nas redes quando pedirem.
- **Música de terceiros** pode ser silenciada ou reivindicada pelas redes. Os sons do pacote são todos sintetizados.
- **Episódio postado é oficial:** não reedite depois de publicado.

## Testar o exemplo (sem narração)
```
cd exemplo/ultima_parada/animacao
python montar_seq.py
python ../../../.claude/skills/animador-2d/scripts/render.py --seq seq_teste_gancho.json
```
A narração é **opcional**: sem `narracao_ep01.wav` na pasta, o vídeo sai só com sons e legenda. Quer com voz? Coloque o arquivo ali e rode `montar_seq.py` de novo.

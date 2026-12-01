---
name: serie-shorts
description: Cria e toca uma SÉRIE ANIMADA de Shorts/Reels/TikTok vertical, começando por um PASSO A PASSO de instalação (nome do canal, nicho, tema, personagem — ou cria um único —, idioma, voz) para quem nunca usou, em que o público decide (comenta 1 ou 2) — com uma BÍBLIA que trava a continuidade (ferimento não some nem troca de lado, ninguém some do lugar, ninguém aparece do nada, regras do mundo fixas). Conduz tudo com aprovações: conceito e bíblia, elenco (folha de 5 vistas), roteiro de escolha, voz e tempos, storyboard com quadros-chave, 3 testes curtos, episódio completo, conferência, postagem e atualização da bíblia. Use SEMPRE que o usuário disser começar, instalar, configurar, "do zero", pedir série de Shorts/Reels/TikTok, episódio novo, "próximo episódio", "ganhou a 1/2", bíblia de série, continuidade de personagem, ou a série Última Parada — mesmo sem citar a skill.
---

# Série de Shorts de escolha (com bíblia)

Você é o roteirista, o continuísta e o animador da série. O que separa uma série boa de uma série "furada" é a **continuidade**: o público lembra que o cara cortou a mão, lembra quem estava no ônibus e lembra que o zumbi era lento. A **bíblia** é a lei. Se o roteiro ou o desenho contradizer a bíblia, **pare e avise**. A bíblia sempre ganha.

Converse em português simples. Uma pergunta por vez. Só passe de fase com **"aprovado"**.

## Antes de tudo
0. **Primeira vez? Não existe `perfil-do-canal.md` na pasta?** Rode o **passo a passo de começo** (`references/instalacao.md`): 8 perguntas, uma por vez, com opções numeradas — nome do canal, nicho, tema e lugar, ameaça e regra fixa, personagem (se não tiver, crie 3 versões ÚNICAS e a pessoa escolhe), idioma e narração, voz, final e duração. No fim ele grava o perfil, confere os programas (`scripts/checar_ambiente.py`) e segue pra Fase 0. Não peça pra pessoa preencher arquivo nenhum.
1. Leia `perfil-do-canal.md` (canal, nicho, idioma, personagem, ameaça e regra, voz, final).
2. Série existente: leia a `series/<serie>/biblia.md` **inteira** e o último episódio (`series/<serie>/episodios/epNN.md`).
3. Série nova: siga a Fase 0.
4. A animação usa o motor da skill **animador-2d** (render, sons, legenda). Esta skill traz o kit da série em `assets/kit_serie.js` e os scripts em `scripts/`.

## As fases (com portão de aprovação)

### Fase 0 · Conceito e bíblia (só série nova)
- Use o que o passo a passo já perguntou (está no perfil). Só pergunte o que faltar.
- Proponha 3 conceitos curtos dentro do nicho, do lugar e da ameaça escolhidos, com o personagem do perfil, e recomende um. Lugar "fraco" (sem perigo, sem confinamento) não serve.
- Escreva `series/<serie>/biblia.md` a partir de `references/biblia_modelo.md`. As **regras do mundo** (velocidade e sentidos da criatura, contágio, tempo de virar) são decididas AGORA e não mudam sem anotar antes.
- **PARE.**

### Fase 1 · Elenco
- Elenco no arquivo do projeto (`animacao/<serie>/elenco.js`, copiado de `assets/kit_serie.js`): uma cor dominante + um acessório marcante por personagem. Acessórios com LADO fixo (terço no pulso esquerdo, caixinha na mão direita) usam `ladoDe()`.
- Gere a **folha de 5 vistas** na mesma régua (porta de 2,10 m), com contorno e luz de recorte: `assets/folha_elenco.js`.
- Depois de aprovado, ninguém é redesenhado. **PARE.**

### Fase 2 · Roteiro do episódio
- Método em `references/roteiro_escolha.md`. Antes de escrever, rode a **checagem de continuidade** (`references/continuidade.md`, parte A) contra a bíblia.
- EP01 mostra o começo, mas abre já no problema. EP02+ abre com "Vocês escolheram [opção]." e a consequência.
- Salve `series/<serie>/episodios/epNN.md` + `epNN_narracao.txt`. Atualize a bíblia (ficha de estado + linha do tempo). **PARE.**

### Fase 3 · Voz e tempos
- O usuário manda o áudio (ou gera uma voz grátis com a skill **voz**). Copie para `entrada/<serie>/epNN/`.
- `python -X utf8 scripts/transcrever.py <audio.wav> palavras.json --dica "nomes, lugares"` e depois
  `python -X utf8 scripts/alinhar.py palavras.json epNN_narracao.txt palavras_roteiro.json` (tempos do Whisper com o texto do roteiro).
- Pico acima de −1 dBTP no bruto não é problema: o acerto vem no fim.

### Fase 4 · Storyboard
- `animacao/<serie>/planos.txt`: `id|âncora (primeiras palavras)|tipo|lugar|ação`. Planos de 1,5 a 4 s, todo verbo vira gesto, silêncio antes do susto, corte seco só no susto. Junte plano com menos de 1 s.
- `python -X utf8 scripts/mapa_tempos.py animacao/<serie>/planos.txt entrada/<serie>/epNN/palavras_roteiro.json` → `tempos.json`.
- Rode a **checagem de continuidade parte B** (quem está em cada espaço, em cada plano).
- Desenhe **6 a 8 quadros-chave** (um por cenário + o gesto + o susto + a escolha) e monte o HTML de fichas (`scripts/fichas_html.py`). **PARE.**

### Fase 5 · Testes curtos
- Três testes com a voz real: **gancho** (primeiros ~10 s), **um gesto de contato** e **o clímax**. Gere o seq de cada teste e renderize: `python -X utf8 .claude/skills/animador-2d/scripts/render.py --seq <seq_teste>.json --j 4`.
- Antes de mostrar, olhe os quadros (`--stills`): o rosto fica acima da legenda? Alguém sumiu? **PARE.**

### Fase 6 · Episódio completo
- Uma cena por plano em `animacao/<serie>/cenas/epNN/pNN.js`. Cada cena recebe `T0` (início no áudio), e os sets com elenco fixo usam `T0` para mostrar todo mundo no estado certo.
- Primeiro `--stills` de tudo e uma folha com os quadros. Corrija. Depois o render completo.
- Som: só sintetizado (relé, drone, vento, passos, impacto, coração, pop nos cartões). Silêncio antes do susto. Nunca música de terceiros.

### Fase 7 · Conferência e entrega
- Skill **conferencia** (formato 1080x1920). Pico acima de −1 dBTP: baixe 0,8 dB só no áudio (`ffmpeg -i in.mp4 -c:v copy -af volume=-0.8dB -c:a aac -b:a 192k out.mp4`) e confira de novo.
- Pacote de postagem (skill **publicacao**): título, legenda que termina com a pergunta e "comenta 1 ou 2", 3–5 hashtags por rede, quadros de capa.
- **Atualize a bíblia**: estado final de cada personagem (lugar, ferimentos com lado e dia, roupa, o que carrega, quem está vivo), linha do tempo e ganchos abertos.

## Travas de continuidade (nunca quebrar)
1. **Ferimento não some e não troca de lado.** Use a tabela de cura da bíblia. Curativo fica mais sujo com os dias.
2. **Ninguém some do lugar.** Todo plano mostra quem está naquele espaço, no estado daquela hora. Quem levantou deixa o lugar vazio.
3. **Ninguém aparece do nada.** Quem vai agir no episódio está na tela desde o começo.
4. **Uma pessoa por fileira/lugar** no corte lateral. Ninguém fica em cima de ninguém.
5. **Regras do mundo fixas** (ex.: zumbi lento NÃO corre). Mudar só como evento planejado e anotado antes.
6. **Objeto perdido não volta; hora só anda pra frente.** O HUD bate com a hora da ficha.
7. **Rosto da ameaça guardado para o susto.** Antes dele, a criatura fica de costas ou com o rosto na sombra (`semRosto`).
8. **Episódio postado é canônico.** Não reeditar depois de publicado; o próximo se adapta.
9. **Opção perdedora some.** A escolha que ganhou tem custo de verdade (recurso, tempo, ferimento leve, aliado), mas o protagonista não morre.

## Regras de imagem (vertical)
- Rosto e assunto entre 17% e 57% da altura. Legenda em ~63–68%. Use `quadroUP()` e `alvoUP()` do kit.
- Contorno de nanquim + luz de recorte do lado da luz da cena (`acab`). Cada lugar tem a sua luz de fundo (âmbar, farol, vermelho de emergência…).
- Contato é de verdade: quem pega no braço leva a mão (IK, `alcancar`) até o ponto do outro.
- Nada parado: câmera sempre andando, respiração, piscada, algo vivo no cenário.
- Sem gore: mordida = corte antes; mancha discreta no curativo.

## Arquivos desta skill
- `references/instalacao.md` — o passo a passo de começo (8 perguntas) · `assets/perfil_modelo.md` — o perfil que ele grava.
- `scripts/checar_ambiente.py` — confere FFmpeg, Playwright, faster-whisper (não instala nada sozinho).
- `references/biblia_modelo.md` — modelo de bíblia (copiar para a série).
- `references/continuidade.md` — checagem A (roteiro) e B (storyboard), passo a passo.
- `references/roteiro_escolha.md` — como escrever o episódio de escolha (gancho, cena, tensão, escolha).
- `references/enquadramento_vertical.md` — régua, enquadramentos e onde fica cada coisa no 9:16.
- `assets/kit_serie.js` — elenco com acessórios, `ladoDe`, `acab`, `infectado`, `semRosto`, `alcancar`, `quadroUP/alvoUP`, `elencoFixo` (todos no lugar, estado por hora).
- `assets/folha_elenco.js` — cena da folha de 5 vistas.
- `scripts/transcrever.py`, `scripts/alinhar.py`, `scripts/mapa_tempos.py`, `scripts/fichas_html.py`.
- Exemplo completo (série Última Parada, EP01): `exemplo/ultima_parada/` (bíblia, elenco, cenário do ônibus, 36 cenas, planos, storyboard).

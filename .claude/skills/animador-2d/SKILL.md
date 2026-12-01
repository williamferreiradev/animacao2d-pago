---
name: animador-2d
description: Cria vídeos animados 2D em QUALQUER nicho (terror, finanças, apocalipse, história, mistério/true crime, ciência, curiosidades, infantil, motivação), desenhados 100% em código (SVG+JS) com o método do EP01 - personagem em rig com proporção real, cenários em camadas com uma régua só, câmera que nunca para (respira, push, pull, pan, travelling, tremor), gestos em fases, insertos/infográficos, HUD, legenda palavra a palavra, sons sintetizados e render na GPU. Conduz tudo com aprovações - tema e canal, elenco (folha de 5 vistas), minicena, roteiro, storyboard em quadros, testes curtos e render final. Use SEMPRE que o usuário pedir animação, desenho animado, personagem animado, vídeo animado de um nicho, storyboard animado, "faz igual ao EP01/nosso estilo" ou um vídeo animado de terror, finanças etc., mesmo sem citar a skill.
---

# Animador 2D (qualquer nicho)

Motor pronto em `assets/`. O visual **não é reinventado**: o tema muda as cores e o clima; você só escreve um `cena.js` curto por plano.
Converse em português simples. Uma pergunta por vez. Só avance de fase com "aprovado".

## Regras de ouro
1. **Não reescreva** `assets/*.js` nem `template.html` dentro de um vídeo. Coisas do canal (elenco, cenário próprio, objeto recorrente) vão num `elenco.js` / `cenarios.js` do canal, passados como `extras`.
2. **Nada parado**: toda cena tem câmera em movimento (padrão `CAM.respira()` + câmera na mão do tema), personagem respirando/piscando, e algo vivo no cenário (luz piscando, poeira, chuva, tela, fumaça).
3. **Uma régua**: tudo em cm (pessoa 176, porta 90×210, pé-direito 260). Quem aproxima é a câmera/enquadramento (`enquadrar("aberto"|"medio"|"close")`), nunca o boneco cresce.
4. **Todo verbo da fala vira gesto em fases visíveis** (abre, aponta, entrega, conta 1-2-3), no tempo da palavra. Nada de pose parada com zoom.
5. **Ritmo**: plano de 3–5 s (gancho mais rápido), ~40% de insertos/infográficos, corte seco; fade só em passagem de tempo.
6. **Continuidade**: objetos e figurinos seguem uma tabela; HUD atualizado por trecho; lembrança marcada como lembrança.
7. Personagens, nomes e marcas **originais**. Sem gore (criatura = silhueta com olhos). Respeite as políticas do YouTube do nicho.
8. Antes de render longo: **folha de contato/storyboard aprovado** e **testes curtos** (gancho, um gesto, o clímax).

## Quando ler o quê
- Começar canal/vídeo, fases e portões → `references/fluxo.md`
- Escolher/ajustar o tema do nicho → `references/temas.md`
- Câmera (qual movimento usar e quando) → `references/camera.md`
- Animar personagem (ciclos, IK, gestos, poses) → `references/animacao.md`
- Montar cenário, régua e camadas → `references/cenarios.md`
- Exemplos prontos para copiar → `exemplos/` (minicena de terror, de finanças, folha de elenco, inserto, elenco)

## Arquivos do canal (na pasta do projeto)
- `animacao.json` → `{"canal":"...","tema":"terror","formato":"16:9","extras":["animacao/elenco.js"],"tema_extra":{"destaque":"#FFD23F"}}`
- `animacao/elenco.js` → configs dos personagens (copie `exemplos/elenco_exemplo.js`).
- `animacao/<video>/seq.json` + `cenas/*.js` → um vídeo.

## API do cena.js
```js
var Q=enquadrar("aberto",520,VW*.42), A=alvo(Q,820,-120);      // régua + ponto para a câmera mirar
var CENA={dur:DUR, luz:"noite", legenda:LEG,                    // DUR/LEG: o render troca pelos valores reais
  cam:CAM.keys([[0,1,-60,0],[2.6,1.03,10,0],[4.4,1.3,A.x,A.y]]), // ou CAM.respira() / push / pull / pan / tilt / segue
  tremor:[[4.15,.5,9]], hud:{l1:"DIA 3 · 03:12",l2:"CASA DA PRAIA",l3:["FALTAM ","2 DIAS"],barras:[["ÁGUA",.4,"#4aa3ff"]]}};
function montar(L){ var s=setQuarto(L,Object.assign({},Q,{hora:"noite"})); P=pessoa(HEROI,"dir"); s.ch.appendChild(P.r); OBJ.lanterna(P); }
function quadro(t){ var c=caminho(t,.2,2.6,140,560,1), p=c.p;                 // anda com arranque/freada e pé plantado
  if(!c.anda) p=mix(parado(t,1),POSE.lanterna,k01(t,2.6,3.0));                  // gesto em fases
  pose(P,p,{blink:piscar(t,1),px:2}); colocar(P,c.x,0,1); }
```
- **Camadas** `L`: `bg` (longe, paralaxe .45, desfocado) · `mid` · `ch` · `fx` (luzes, por cima da luz do plano) · `fgl` (frente desfocada, paralaxe 1.7) · `tela` (fixo na tela).
- **Sets** (cm): `setSala setEscritorio setQuarto setCorredor setEscada setRua setFloresta setCasa setEstudio` → devolvem `{ch,fx,fg,w,...refs}`.
- **Peças**: `janela porta(.abrir(k)) lampada quadroParede planta sofa mesa cadeira monitor(.cont) estante cama abajur arvore pinheiro carro poste skyline lua`.
- **Personagem**: `pessoa(cfg,vista)` · `criatura("zumbi"|"sombra"|"magro",vista)` · `pose` · `colocar` · `parado andar correr arrastar` · `viva("pose",t)` · `POSE.*` · `braco(c,p,1,x,y,peso)` (IK: a mão vai ao objeto) · `caminho` · `maoAberta` · `boca(c,"sorri"|"o"|"triste")` · `OBJ.lanterna/celular/dinheiro/maleta/vela/livro...` · `onde(el,grupo)`.
- **Efeitos**: `brilho cone feixe piscaLuz fogo fumaca chuva onda nevoa relampago particulas poeira`.
- **Insertos** `INS.*`: `relogio celular grafico barras numero cartela titulo lista comparar mapa olhos moedas`.
- **Tempo**: `ease easeOut easeBack k01(t,a,b) bp(t,a,dura) mix lerp tremer piscar`.
- **Cores**: `TM.c.*` (cenário), `TM.acento TM.perigo TM.ok TM.destaque`; legenda: `[palavra,t,"r"|"y"|"o"|"g"|"b"]`.

## Comandos (rode da pasta do projeto)
```
python .claude/skills/animador-2d/scripts/montar.py cena.js saida/previa.html --tema terror --extra animacao/elenco.js --dur 7
python .claude/skills/animador-2d/scripts/render.py --seq animacao/video01/seq.json --folha      # quadros + storyboard.html (aprovação)
python .claude/skills/animador-2d/scripts/render.py --seq animacao/video01/seq.json --so 1,2     # testes curtos
python .claude/skills/animador-2d/scripts/render.py --seq animacao/video01/seq.json --j 4        # vídeo final (cache por cena)
```
Render leve (recomendado): no `seq.json` → `"render":{"cq":24,"q":88,"chromium":["--enable-gpu-rasterization","--ignore-gpu-blocklist","--use-angle=d3d11"]}`. Os quadros vão do navegador ao FFmpeg pela memória; a GPU desenha o SVG (~2,4× mais rápido) e o NVENC usa qualidade constante (~3–5 Mbps em vez de ~10).
Prévia: publique o HTML montado (ele toca sozinho, com Replay/Pausa) ou mande a folha de contato. Render: Playwright + FFmpeg; usa `h264_nvenc` se a placa tiver, senão `libx264`. Saída 1920×1080 (ou 1080×1920), 30 fps, áudio −14 LUFS / −1 dBTP.
Sons sem licença de terceiros (sintetizados) em `seq.json → sons`: `impacto susto clique pop ding moeda coracao drone porta subida whoosh vento passos trovao chuva`.

## Checagem de cada cena (antes de mostrar)
Tema certo · régua certa (porta > pessoa) · câmera se mexendo · personagem vivo · gesto no tempo da palavra · algo vivo no cenário · legenda legível (vertical: acima dos botões) · HUD certo · continuidade · sem gore · `render.py --so N` sem "ERRO JS". O vídeo final ainda passa pela skill **conferencia**.

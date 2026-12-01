# Cenários: régua única e camadas

## A régua do mundo
Existe UMA escala. Tudo é desenhado em cm em relação à pessoa (176 cm), e o enquadramento decide o tamanho na tela.
porta 90×210 (1,2× a pessoa) · degrau 18×28 · corrimão 90 · mesa 75 · sofá 85 · janela: peitoril 100, altura 120–140 · pé-direito 260 · carro 145 de altura · andar de prédio 290.
No plano aberto a pessoa ocupa ~30–34% da altura da tela. Nunca aumente o boneco para "caber".

## Camadas (sempre)
1. **Céu/fundo** (`#ceu` + `L.bg`): degradê da hora (`ceuDe(hora)`), skyline/montanhas dessaturados. Paralaxe 0,45 e desfoque leve.
2. **Cenário** (`s.w.m` = `L.mid`): o set em corte lateral ("casa de boneca"): teto, chão e parede visíveis.
3. **Personagens** (`s.ch`).
4. **Luz do plano** (automática, `CENA.luz`): escurece/tinge 1–3.
5. **Luzes** (`s.fx` = `L.fx`): brilhos, feixes, telas, olhos — ficam por cima da luz do plano.
6. **Frente** (`s.fg` = `L.fgl`): colunas, troncos, móveis escuros que passam rápido (paralaxe 1,7) e desfocados. Use em plano de tensão/espionagem.
7. **Acabamento** (automático): vinheta, grão, HUD com halo, legenda.

## Vida no cenário (sempre algo se mexendo além do personagem)
Luz piscando (`piscaLuz`), poeira em raio de janela (`CENA.raios`), névoa (tema), chuva, fumaça, fogo, tela com gráfico, carros/criaturas ao fundo, folhas, relâmpago, ventilador. Pelo menos UM por plano.

## Sets prontos (todos em cm, chão y=0, cores do tema)
`setSala` (sofá, janela, luminária, porta) · `setEscritorio` (estante, mesa, monitor com `.cont` para desenhar a tela) · `setQuarto` (cama, abajur, armário com `.fresta`) · `setCorredor` (portas numeradas, lâmpadas; `pisca:1`) · `setEscada` (patamar com lances) · `setRua` (calçada, postes com cone, carros, skyline) · `setFloresta` (pinheiros em 3 profundidades, lua, troncos na frente) · `setCasa` (exterior, janelas acesas `acesas:true|n`) · `setEstudio` (fundo infinito com grade, para explicar).
Opções comuns: `{ox,chao,PX}` (de `enquadrar`), `hora:"dia|tarde|noite"`, `parede`, `piso`, `raio:false`.

## Cenário novo do canal
Escreva em `animacao/cenarios.js` (vai em `extras`), no mesmo padrão: `function setPadaria(L,o){var w=mundo(L,o),m=w.m; _interior(w,o); ...; return{ch:w.ch,fx:w.fx,fg:w.fg,w:w}}`. Use as peças do kit e as cores `TM.c.*` para o tema funcionar. Desenhe com `Rr` (retângulo), `E("path"|"circle"|"ellipse",...)`, `VG(a,b)` (degradê).

## Insertos (~40% dos planos)
Fundo limpo (sem a luz escura do plano), um elemento grande, animação de entrada, câmera respirando:
`relogio celular grafico barras numero cartela titulo lista comparar mapa olhos moedas`. Inserto de objeto (close de mão com chave, rádio etc.) = desenhe o objeto grande em `L.mid` (como no EP01: `INS.radio`, `INS.chaves`).

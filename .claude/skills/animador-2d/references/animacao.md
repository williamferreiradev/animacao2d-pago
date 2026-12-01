# Animação de personagem

## O rig
- 1 unidade = 1 cm, origem no quadril, pessoa ≈ 176 cm, ~5,5 cabeças. Cores chapadas, sem contorno grosso; linha fina só em óculos/boca.
- Peças: tronco `to`, cabeça `hd`, braços `a/e` (ombro/cotovelo), pernas `h/k` (quadril/joelho), pés `pe`. Arrays `[trás, frente]`.
- Vistas: `"dir"`, `"esq"`, `"frente"`, `"costas"`. Mão da frente: `c.m1` (objetos presos ali: `OBJ.*`).
- A emoção vem do **corpo** (postura, cabeça, ombros), não de careta. `boca()` é detalhe.

## Os 6 princípios que deixam fluido (estudo da referência)
1. **Animado em 1**: a pose muda em todo quadro (30 fps). O motor recalcula `quadro(t)` sempre.
2. **Arcos e peso**: `andar/correr` sobem e descem o quadril, dobram o joelho no avanço, o tronco inclina na corrida, braço balança com atraso.
3. **Pé plantado**: a fase do ciclo vem da DISTÂNCIA (`distância/PASSADA`), não do tempo. Use `caminho()` (arranque e freada já embutidos).
4. **Ease em tudo**: `k01(t,a,b)` para entrar numa pose; `bp(t,a,dura)` para gesto que vai e volta; `easeBack` para "pop".
5. **Parado não é parado**: `parado(t,seed)` respira, troca o peso e mexe a cabeça; `viva("pose",t)` põe respiração por cima de pose fixa; piscar a cada ~3,3 s com seeds diferentes por personagem.
6. **Movimento secundário**: rabo de cavalo (`cab`), chaves balançando, mochila; objetos com atraso de 0,1–0,2 s.

## Gesto em fases (regra aprendida no EP01)
Todo verbo da narração vira gesto visível, em fases, no tempo da palavra:
- **abrir a porta**: aproxima → mão na maçaneta (IK `braco`) → puxa (`POSE.puxar`) → folha abre (`porta.abrir(k)`) → olha.
- **apontar**: cabeça vira primeiro (0,1 s) → braço sobe (`k01` 0,3 s) → segura → desce.
- **entregar**: estende (`POSE.entregar`) → o outro estende → objeto troca de mão (mude o pai do objeto no meio) → recolhem.
- **contar 1-2-3**: `maoAberta` com dedos, um por palavra.
- **acenar**: braço sobe, mão aberta (`R(mao,"scale(1)")`), 2–3 balanços com `Math.sin`, desce.
Monte com `mix(poseA, poseB, k01(t, t_palavra-0.15, t_palavra+0.25))`. Nunca troque de pose num quadro só.

## Ferramentas
- `pose(c,P,{blink,px})` aplica; `colocar(c,x,chao,1)` dentro do grupo `s.ch` do set (já está na régua).
- `braco(c,p,1,tx,ty,peso)` — IK: leva a mão ao ponto (cm no espaço do tronco: x para a frente, y para baixo; ombro em y≈-45).
- `onde(c.m1, s.fx)` — onde está a mão agora (para feixe de lanterna, faísca, objeto que sai voando).
- Poses prontas `POSE.*`: sentado, sentadoChao, apontar, carregar, xicara, medo, porta, puxar, lanterna, dedo, maosCabeca, abraco, entregar, olharBaixo, olharCima, escalar, estender, levantarLuz, notebook, encostado, explicar, comemorar, pensar, bracosCruzados, agachado. Crie novas no `elenco.js` do canal (`POSE.minha={...}`).
- Criaturas: `arrastar(fase)` (corpo torto, braços à frente). Grupos de criaturas ao fundo com seeds diferentes; raramente em close.

## Continuidade
Mantenha uma tabela (no storyboard) de: figurino de cada personagem por trecho, objetos (quem está com o quê), estado de portas/luzes, HUD. Lembrança/flashback: luz `sepia` + texto "LEMBRANÇA".

# Câmera: o vídeo nunca fica parado

O motor aplica a câmera em cada camada com **paralaxe** (fundo 0,45 · cenário/personagens 1 · frente 1,7) e soma sempre:
- **câmera na mão** (`TM.camMao`, por tema; desligue numa cena com `camMao:0`);
- **tremores** pontuais `tremor:[[t0, duração, força_px]]` (susto, batida, explosão, porta batendo).

## Movimentos (`CENA.cam`)
| atalho | o que faz | quando usar |
|---|---|---|
| `CAM.respira(i)` | zoom 1→1,05 + pan lento ±18 px (padrão) | todo plano "calmo"; é o que deixa o cenário vivo |
| `CAM.push(i,x,y)` | aproxima (até +16%·i) | tensão, emoção, revelar detalhe, frase forte |
| `CAM.pull(i,x,y)` | afasta | revelar o lugar, solidão, "olha o tamanho disso" |
| `CAM.pan(dx,z)` | varre lateral | cenário em corte (casa de boneca), multidão, rua |
| `CAM.tilt(dy,z)` | sobe/desce | prédio, árvore, criatura alta, olhar para cima |
| `CAM.segue(fn,z)` | travelling atrás de alguém | caminhada/corrida longa: `fn=function(t){return Q.ox+posX(t)*Q.PX}` |
| `CAM.keys([[t,z,x,y],...])` | várias batidas com ease | planos com virada no meio (o mais usado no EP01) |
| `{z:[a,b],x:[a,b],y:[a,b]}` | do início ao fim do plano | ajuste fino |

**Mirar**: `alvo(Q, x_cm, y_cm)` devolve `{x,y}` que centraliza aquele ponto do mundo. Ex.: `[4.4, 1.3, A.x, A.y]` empurra até o armário.
`x` positivo olha para a direita; `y` positivo olha para baixo.

## Regras
1. **Toda cena se mexe.** Mesmo inserto: `CAM.push(.3)` ou `respira`.
2. **A câmera obedece a fala**: a virada (push, parada, tremor) cai na palavra-chave (tempo do `palavras.json`). Acompanhar → parar → empurrar é a batida mais forte.
3. Velocidade: pan lento 20–40 px/s; push de emoção 4–8%/s; push de susto 20–30% em 0,3 s.
4. Ease em tudo (o `keys` já faz). Movimento linear só em travelling contínuo (`curva:"linear"`).
5. Zoom máximo ~1,8 (acima disso o traço engorda); para chegar mais perto, troque o enquadramento (`enquadrar("close")`) num corte.
6. Varie entre planos: não repita o mesmo movimento 3 vezes seguidas. Alterne aberto ↔ médio/close ↔ inserto.
7. Terror: câmera na mão maior, pushes lentos que "respiram" e um rápido no susto. Finanças: suave, push curto no número, pull ao concluir.
8. Corte seco entre planos (fade 0,03 s). Fade longo só em passagem de tempo ou abertura/fim (`fade:[.4,.03]`).

## Enquadramentos (pela régua)
`enquadrar(tipo, xFoco_cm, xTela, sentado)` → `{ox,chao,PX}` para passar ao set.
- `geral` pessoa ≈ 15% da altura (lugar inteiro) · `aberto` ≈ 34% (padrão) · `medio` cintura para cima · `close` rosto · `detalhe` mão/objeto.
- Regra dos terços: `xTela = VW*.38` ou `VW*.62`, olhando para o lado vazio.
- No vertical (9:16) a ação fica numa faixa 16:9 no meio da tela e a legenda fica abaixo do chão, fora dos botões.

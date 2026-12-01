# Enquadramento vertical (9:16) e régua

O motor desenha em 720x1280 (sai em 1080x1920). Tudo no mundo é em cm: pessoa 176, porta 90x210.

## Faixas da tela
| Faixa (altura) | O que vai |
|---|---|
| 0–14% | HUD (dia · hora · lugar) |
| 17–57% | rosto e assunto principal |
| 63–68% | legenda (2–3 palavras) |
| 70–100% | pernas, chão, neblina; a interface do app cobre parte disso |

## `quadroUP(tipo, xFoco, xTela, yCorpo)`
| tipo | pessoa ocupa | uso |
|---|---|---|
| geral | 13% da altura | o lugar inteiro (ônibus na estrada) |
| aberto | 30% | onde estamos + quem está ali |
| medio | 58% (da cabeça à coxa) | gesto, duas pessoas |
| close | rosto | emoção, reação, susto |
| detalhe | objeto/pé/mão | inserto dentro do cenário |
- `yCorpo`: quanto o corpo está mais baixo (sentado = 41 cm).
- Câmera: `alvoUP(Q, x, y)` deixa o ponto a ~35% da altura (acima da legenda). Não use `alvo()` puro no vertical: ele centraliza e joga o rosto embaixo da legenda.

## Ritmo
- Plano de 1,5 a 4 s (gancho mais rápido). ~30–40% de insertos (painel, relógio, rádio, objeto).
- Câmera sempre andando: push na tensão, pull para revelar o lugar, pan/travelling acompanhando.
- Corte seco só no susto, com tremor + grave.

## Luz
- Cada lugar tem uma cor de luz (ex.: âmbar no corredor, farol amarelo, vermelho de emergência, azul da noite na janela).
- `acab(c, lado, cor)`: contorno escuro + borda de luz do lado de onde vem a luz. Troque a cor quando a pessoa muda de lugar.

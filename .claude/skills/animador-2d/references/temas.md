# Temas por nicho

O tema (em `assets/temas.js`) troca de uma vez: cores do cenário (`TM.c`), luz padrão, vinheta, grão, câmera na mão, névoa/partículas, legenda e HUD. Os sets e insertos leem essas cores, então o mesmo `setQuarto` fica sombrio no terror e aconchegante no infantil.

| tema | para | clima | luz padrão | vinheta / grão | câmera na mão | destaque |
|---|---|---|---|---|---|---|
| `terror` | assombração, lenda, casa, floresta (terror de verdade) | quase preto, frio, névoa | noite | 0,90 / 0,28 | 3 (nervosa) | vermelho |
| `apocalipse` | sobrevivência, zumbi, desastre (estilo EP01) | azul-noite, HUD de dias | noite | 0,70 / 0,16 | 1,4 | amarelo |
| `financas` | dinheiro, investimento, negócios, carreira | claro, limpo, verde | dia | 0,18 / 0 | 0,5 (suave) | verde |
| `historia` | história, biografia, guerras | sépia, papel, grão de filme | sepia | 0,78 / 0,32 | 0,8 | dourado |
| `misterio` | true crime, casos, investigação | noir azul, chuva, poste | noite | 0,86 / 0,22 | 1,8 | âmbar |
| `ciencia` | ciência, tecnologia, espaço | azul profundo + ciano | frio | 0,60 / 0,06 | 0,6 | ciano |
| `curiosidades` | top listas, fatos | claro, colorido | dia | 0,15 / 0 | 0,4 | amarelo |
| `infantil` | crianças, histórias | muito claro, saturado | dia | 0,08 / 0 | 0 | rosa/amarelo |
| `motivacao` | desenvolvimento, superação | amanhecer quente | tarde | 0,50 / 0,08 | 0,7 | laranja |

## Luzes do plano (`CENA.luz`)
`dia manha tarde noite lanterna vela emerg sepia neon frio escritorio` — multiplicam o cenário e os personagens; o que está em `L.fx` (brilhos, feixes, telas) fica por cima, então a lanterna "acende" de verdade no escuro.

## Regras por nicho
- **Terror**: escuro mas legível (o personagem sempre tem uma luz perto: abajur, lanterna, janela). Susto = silêncio curto → corte/push rápido + tremor + som `susto`. Criatura aparece aos poucos (olhos primeiro, de longe). Nada de sangue. Piscar de luz (`piscaLuz`) antes do susto.
- **Finanças**: fundo claro, sem grão, câmera suave. Todo número vira inserto (`grafico`, `barras`, `numero`, `comparar`, `lista`). Verde = ganho, vermelho = perda. Personagem em escritório/sala/estúdio, gestos de explicar e apontar. Não prometa retorno.
- **História**: sépia, cartelas de data (`titulo`), mapa com rota (`mapa`), figurino de época via cores e chapéu.
- **Mistério/true crime**: noir, chuva, poste, celular com mensagens, mapa do caso, relógio. Respeito às vítimas; nada gráfico.
- **Infantil**: sem tremor e sem susto; cores vivas; gestos grandes e alegres (`comemorar`).

## Criar um tema novo
Copie o bloco mais parecido em `TEMAS`, troque o nome e as cores. Ou, sem mexer no motor, ajuste pelo canal: `animacao.json → "tema_extra": {"destaque":"#FFD23F","c":{"parede":"#..."}}`.

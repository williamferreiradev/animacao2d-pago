# Fluxo com portões de aprovação

Uma fase por vez. Só avança com "aprovado". Resposta curta. Nunca pergunte o que já está no `animacao.json`, no `perfil-do-canal.md` ou na conversa.

## Fase 0 · Canal e tema (uma pergunta por vez)
1. Nicho do vídeo → escolha o tema em `temas.md` (terror, financas, apocalipse, historia, misterio, ciencia, curiosidades, infantil, motivacao). Se não encaixar, crie um tema novo copiando o mais parecido (só cores e clima).
2. Formato: longo 16:9 ou Shorts 9:16.
3. Narração: voz própria, voz grátis (`ferramentas/voz_gratis.py`) ou ElevenLabs. Tempo das palavras: `palavras_edge.json` da voz grátis ou Whisper (`ferramentas/transcrever.py`).
4. Cor de destaque da legenda (padrão do tema; o perfil do canal manda se tiver).
Grave `animacao.json` na pasta do projeto.

## Fase 1 · Elenco
- Pergunte só o essencial de cada personagem: idade, tom de pele, cabelo, UMA cor dominante de roupa, UM acessório marcante (óculos, chapéu, mochila, gravata, boné). Se o usuário mandar imagem, recrie em código pelas cores e formas (sem copiar personagem de terceiros).
- Escreva `animacao/elenco.js` (modelo: `exemplos/elenco_exemplo.js`). Criança: use `cm` menor. Criatura: `CRIATURAS` (silhueta, olhos claros; nunca gore).
- Entregue a **folha de elenco** (`exemplos/folha_elenco.js`): 5 vistas (frente, direita, esquerda, costas, frente) ao lado de uma porta de 2,10 m. **Pare e peça aprovação.**

## Fase 2 · Minicena (prova do estilo)
- 6–8 s com o personagem fazendo UMA ação com um objeto, num set do tema, com câmera em 3 batidas (acompanha → para → push no clímax).
- Copie `exemplos/minicena_terror.js` ou `minicena_financas.js`. Publique o HTML montado (toca sozinho). **Aprovação.**

## Fase 3 · Roteiro (se o usuário não trouxer)
- Use a skill **roteiro** do canal. Para animação: frases curtas (≤12 palavras), uma ação por frase, verbos visíveis.
- Gancho nos primeiros 5–15 s: abrir no momento mais forte (flash-forward) e voltar, ou pergunta direta com imagem forte.
- Terror: tensão crescente, susto com respiro antes. Finanças: problema → número concreto → solução em passos → recapitulação.
- Não invente fato, número ou data. Não prometa ganho.

## Fase 4 · Storyboard (antes de qualquer render longo)
- Quebre a narração em planos de 3–5 s, cada um casado com a frase (use `palavras.json`). Para cada plano, uma **ficha**:
  `Pxx · t0–t1 · set/inserto · enquadramento (geral/aberto/médio/close) · câmera (CAM.*) · ação em fases com o tempo de cada palavra · luz · som · HUD · continuidade`.
- Mistura alvo: ~35% cenário aberto com personagens pequenos, ~25% médio/close, ~40% insertos/infográficos.
- Escreva as cenas (`cenas/pNNN_nome.js`, ≤ 40 linhas cada) e o `seq.json`. Desenhe tudo com `render.py --seq ... --folha` → `storyboard_<nome>.html` com 3 quadros por plano + a fala. **Aprovação.**

## Fase 5 · Testes curtos
- `render.py --seq ... --so N,M` em 2–3 planos-chave: o gancho, um gesto difícil, o clímax. Mostre o MP4 (clips em `render/clips/`). Ajuste antes de seguir.

## Fase 6 · Render final e entrega
- `render.py --seq seq.json --j 4` (cache: só re-renderiza cena que mudou). Vídeos longos: renderize por sequência (um `seq.json` por bloco de 2–4 min) e junte no fim com a skill **montagem** ou um concat.
- Música (opcional): `"musica":{"arquivo":"midia/x.mp3","volume":0.12}` — abaixa sozinha quando a voz fala. Só música CC0/CC BY conferida (crédito em `midia/creditos.txt`).
- Depois: skill **conferencia** (obrigatória), **capa**, **publicacao**.
- Quando o usuário corrigir algo, anote a regra nova em "Regras aprendidas" do CLAUDE.md.

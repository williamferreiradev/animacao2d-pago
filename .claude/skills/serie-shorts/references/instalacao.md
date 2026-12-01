# Passo a passo de começo (instalador)

Roda SOZINHO quando não existe `perfil-do-canal.md` na pasta, ou quando a pessoa diz "começar", "instalar", "configurar" ou "do zero".
Objetivo: em ~5 minutos a pessoa sai com o canal configurado, o personagem definido e pronta pra Fase 0 (conceitos).

## Como conduzir
- **Uma pergunta por mensagem.** Numere o passo ("Passo 2 de 8") pra pessoa saber onde está.
- Sempre dê **opções numeradas** + "ou escreve do teu jeito". A pessoa pode responder só com o número.
- Toda pergunta tem um **padrão**. Se a pessoa disser "tanto faz", "decide tu" ou "pula", use o padrão e siga.
- Linguagem simples, sem termo técnico. Nada de pedir chave, senha ou login.
- Guarde as respostas e só escreva o perfil no fim (Passo 9). Se a pessoa mudar algo depois, atualize o perfil.

## Passo 0 · Boas-vindas (uma mensagem curta)
"Vou te fazer 8 perguntas rápidas pra montar a tua série. Responde com o número ou do teu jeito. Se não souber, diz 'decide tu' que eu escolho."
Logo em seguida, rode `python -X utf8 .claude/skills/serie-shorts/scripts/checar_ambiente.py` e guarde o resultado (não mostre agora, só no Passo 9).

## Passo 1 de 8 · Nome do canal
"Qual o nome do teu canal?"
1. Já tenho: [escreve o nome]
2. Ainda não tenho: me dá ideias
→ Se 2: pergunte o nicho primeiro (Passo 2) e depois sugira **5 nomes** curtos (2–3 palavras), fáceis de falar e sem marca de ninguém. A pessoa escolhe ou escreve outro.

## Passo 2 de 8 · Nicho
"Que tipo de história vai ser?"
1. Terror / sobrevivência (zumbi, criatura, apagão…) — padrão
2. Mistério / suspense (algo estranho acontecendo, sem monstro)
3. Ficção científica (nave, futuro, experimento que deu errado)
4. Drama / vida real (escolhas difíceis do dia a dia)
5. Comédia (situação absurda, escolhas engraçadas)
6. Infantil / família (aventura leve, nada assustador)
→ Infantil: anotar no perfil "conteúdo para crianças: SIM" e as regras (nada assustador, sem violência).

## Passo 3 de 8 · Tema em uma frase + lugar de partida
"Em uma frase: quem fica preso onde, e por quê?" Dê 4 exemplos DO NICHO escolhido, com lugar forte e fechado e cara do país do idioma. Ex. (terror, pt-BR):
1. Ônibus de viagem parado na serra de madrugada
2. Plantão de hospital quando a luz cai
3. Último voo num aeroporto vazio
4. Zoológico fechando à noite
→ Padrão: a opção 1 do nicho.

## Passo 4 de 8 · A ameaça e a regra fixa
"O que ameaça os personagens, e qual é a regra que NUNCA muda?" Dê 3 opções do nicho. Ex. (terror):
1. Zumbis LENTOS que não correm; o barulho atrai
2. Uma criatura que só se mexe no escuro
3. Algo que imita a voz de quem você conhece
→ A regra vira a seção "Regras do mundo" da bíblia. Mudar depois só como evento planejado.

## Passo 5 de 8 · Personagem principal
"Já tem um personagem (mascote do canal) ou eu crio um?"
1. Já tenho → "Me descreve: nome, idade, pele, cabelo, roupa e uma marca registrada (ex.: óculos, boné, cicatriz). Se tiver imagem, manda."
2. Cria um pra mim → pergunte só: "Nome dele(a)? (ou decide tu)". Depois **crie 3 versões ÚNICAS** e diferentes entre si (uma cor dominante que lê de longe + um acessório marcante em cada; nada parecido com personagem famoso), desenhe as 3 numa folha só (`assets/folha_elenco.js`, vista de frente e de lado) e pergunte "1, 2 ou 3?".
→ O escolhido vira o protagonista. A folha de 5 vistas completa (com o resto do elenco) vem na Fase 1.

## Passo 6 de 8 · Idioma e narração
"Em que idioma e de que jeito a história é contada?"
1. Português · 2ª pessoa ("você abre a porta…") — padrão
2. Português · narrador contando ("ele abre a porta…")
3. Português · os personagens falam entre si
4. Inglês (mesmas 3 formas)  5. Espanhol (mesmas 3 formas)
→ Inglês/espanhol: TUDO sai no idioma (voz, legenda, HUD, cartões, título, descrição).

## Passo 7 de 8 · Voz
"Quem vai narrar?"
1. Eu mesmo gravo (mando o áudio)
2. Voz de IA grátis (o computador fala)
3. Gero a voz em outro site e mando o arquivo — padrão
→ Lembrete curto: se for voz de IA, confira se pode usar comercialmente.

## Passo 8 de 8 · Final de cada episódio e duração
"Como termina cada episódio?"
1. Escolha 1 ou 2 nos comentários (a mais votada continua) — padrão
2. "Continua…" com gancho (sem votação)
"E a duração?" 1. 61–90 s (padrão; passar de 1 min ajuda em algumas redes) · 2. 40–60 s · 3. até 3 min

## Passo 9 · Fechar a instalação
1. Escreva `perfil-do-canal.md` a partir de `assets/perfil_modelo.md` com todas as respostas.
2. Mostre um **resumo** em tabela (canal, nicho, tema, ameaça e regra, personagem, idioma e narração, voz, final e duração).
3. Mostre o resultado do `checar_ambiente.py`. Se faltar programa, explique pra que serve em uma linha e **peça permissão** antes de instalar.
4. Pergunte: "Tudo certo? Posso criar os 3 conceitos da série?" Com "sim", siga pra **Fase 0** do SKILL.md (os conceitos já usam o nicho, o lugar, a ameaça e o personagem escolhidos).

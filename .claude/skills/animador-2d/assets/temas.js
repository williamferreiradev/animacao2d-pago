/* TEMAS POR NICHO · animador-2d
   Um tema muda TUDO de uma vez: cores do cenário, luz padrão, vinheta, grão, câmera na mão, legenda e HUD.
   Escolha com TEMA_NOME (o montar.py escreve) ou crie um novo copiando um bloco. TEMA_EXTRA sobrescreve campos. */
var TOM={ /* luz do plano: [cor, força] aplicada por multiplicação sobre cenário+personagens (as luzes do fx ficam por cima) */
 dia:["#ffffff",0],manha:["#f2e3c4",.07],tarde:["#f0a868",.15],noite:["#0b1430",.38],lanterna:["#05070d",.42],
 vela:["#3a1c08",.32],emerg:["#5a0610",.36],sepia:["#7a5a2a",.24],neon:["#1a0b3a",.32],frio:["#1d3550",.2],escritorio:["#e8f0ff",.04]};

var TEMAS={
 base:{nome:"base",fundo:"#0b0f17",
  c:{ceuDia:["#a8cbe4","#f2ead8"],ceuTarde:["#f2a46a","#6b5a86"],ceuNoite:["#0b1324","#24304a"],
     parede:"#b9ae9c",parede2:"#a59a88",rodape:"#8d8476",teto:"#8d8476",piso:"#6b5a48",piso2:"#5c4c3c",
     madeira:"#7a5a3e",madeira2:"#5e4430",metal:"#9aa3ad",vidro:"#cfe0ff",porta:"#5a4b3e",porta2:"#45392f",detalhe:"#3c3f45",
     predio:"#8e98a6",predioLonge:"#b4bcc8",janelaLuz:"#d9b45a",folha:"#4f7a4a",tronco:"#4a3828",grama:"#5f8a4e",
     rua:"#45484d",calcada:"#8f877a",tecido:"#4a6d8a",tecido2:"#3a566e",escuro:"#12151b",corte:"#14171d"},
  acento:"#ffd23f",perigo:"#e0434c",ok:"#4cd18a",info:"#4aa3ff",destaque:"#ffd23f",texto:"#eef0f3",
  luz:"dia",vinheta:.55,grao:.12,camMao:1,nevoa:0,poeira:0,desfoqueFundo:true,
  leg:{fonte:"Montserrat,Arial Black,sans-serif",peso:800,tam:48,cor:"#ffffff",contorno:"#000000",larg:8,acende:true,modo:"aparece"},
  hud:{ligado:true,fonte:"Oswald,Impact,sans-serif",cor:"#eef0f3",cor2:"#a9b0bb",num:"#ffd23f",halo:true},
  fonteTitulo:"Oswald,Impact,sans-serif"},

 /* TERROR DE VERDADE (assombração, casa, floresta): escuro, frio, câmera nervosa, névoa e grão fortes */
 terror:{fundo:"#05060a",
  c:{ceuDia:["#5d6672","#9aa1a8"],ceuTarde:["#3a2a3a","#7a4a4a"],ceuNoite:["#030409","#101626"],
     parede:"#2a2c33",parede2:"#212329",rodape:"#17181d",teto:"#141519",piso:"#1b1a1c",piso2:"#141315",
     madeira:"#3a2b22",madeira2:"#2a1f19",metal:"#5a5f68",vidro:"#8fa3b8",porta:"#2e2620",porta2:"#221c18",detalhe:"#45474f",
     predio:"#151925",predioLonge:"#1f2533",janelaLuz:"#c9a85a",folha:"#1d2a22",tronco:"#16120f",grama:"#1a231c",
     rua:"#1c1d21",calcada:"#2b2b2e",tecido:"#3b2f3a",tecido2:"#2b222a",escuro:"#060709"},
  acento:"#e8d8a8",perigo:"#ff2e3a",ok:"#7fb08a",info:"#8fb8ff",destaque:"#ff2e3a",texto:"#e8e4da",
  luz:"noite",vinheta:.9,grao:.28,camMao:3,nevoa:.16,poeira:14,
  leg:{tam:46,cor:"#ece6d8",contorno:"#000000",larg:9},
  hud:{ligado:false,cor:"#e8e4da",cor2:"#8a8a8a",num:"#ff2e3a"}},

 /* APOCALIPSE / SOBREVIVÊNCIA (o estilo do EP01) */
 apocalipse:{fundo:"#0b0f17",
  c:{parede:"#2a303b",parede2:"#232832",rodape:"#3b414c",teto:"#3b414c",piso:"#3b414c",piso2:"#12151b",detalhe:"#4b525e",
     porta:"#4c6b58",porta2:"#3f5a4a",predio:"#131a28",predioLonge:"#2a3346"},
  acento:"#ffd23f",perigo:"#e0434c",destaque:"#ffd23f",luz:"noite",vinheta:.7,grao:.16,camMao:1.4,nevoa:.08,poeira:18},

 /* FINANÇAS / NEGÓCIOS: claro, limpo, verde de dinheiro, câmera suave, sem grão */
 financas:{fundo:"#eef2f6",
  c:{ceuDia:["#cfe6f7","#f5f9fc"],ceuTarde:["#ffd9b0","#f6efe6"],ceuNoite:["#1d2a44","#3a4a6a"],
     parede:"#eef1f4",parede2:"#e2e7ec",rodape:"#cdd5dd",teto:"#f6f8fa",piso:"#c9b296",piso2:"#b89f82",
     madeira:"#c79a6b",madeira2:"#a87e54",metal:"#b8c2cc",vidro:"#dff0ff",porta:"#ffffff",porta2:"#dfe5ea",detalhe:"#5b6b7b",
     predio:"#9fb3c8",predioLonge:"#c8d6e4",janelaLuz:"#ffe7a3",folha:"#3f9a5a",tronco:"#7a5a3e",grama:"#7cc06a",
     rua:"#8a939c",calcada:"#d6dbe0",tecido:"#2f6db5",tecido2:"#24589a",escuro:"#2a3440",corte:"#dfe5ec"},
  acento:"#16a34a",perigo:"#dc2626",ok:"#16a34a",info:"#2563eb",destaque:"#22c55e",texto:"#0f172a",
  luz:"dia",vinheta:.18,grao:0,camMao:.5,nevoa:0,poeira:0,desfoqueFundo:false,
  leg:{tam:50,cor:"#ffffff",contorno:"#0f172a",larg:9},
  hud:{ligado:false,cor:"#0f172a",cor2:"#475569",num:"#16a34a",halo:false}},

 /* HISTÓRIA: sépia, papel antigo, grão de filme */
 historia:{fundo:"#1e1810",
  c:{ceuDia:["#d8c49a","#f0e2c0"],ceuTarde:["#d09060","#8a6a5a"],ceuNoite:["#1d1a24","#3a3444"],
     parede:"#c9b48e",parede2:"#b49e78",rodape:"#7a6448",teto:"#8a7458",piso:"#6e5638",piso2:"#5a4630",
     madeira:"#6e4e30",madeira2:"#523820",porta:"#5a3e26",porta2:"#45301c",detalhe:"#4a3a28",predio:"#a48c68",predioLonge:"#c4b08a",grama:"#8a9a5a"},
  acento:"#c9a43c",perigo:"#a8322a",destaque:"#e0b84a",texto:"#f3e7cf",luz:"sepia",vinheta:.78,grao:.32,camMao:.8,poeira:20},

 /* MISTÉRIO / TRUE CRIME: noir azul, chuva, luz de poste */
 misterio:{fundo:"#070a12",
  c:{ceuNoite:["#05080f","#18223a"],parede:"#262b38",parede2:"#1e2230",rodape:"#151822",piso:"#191c26",piso2:"#11131b",
     madeira:"#3a2e28",porta:"#2c2a30",porta2:"#211f25",predio:"#10141f",predioLonge:"#1b2130",rua:"#16181e",calcada:"#262830"},
  acento:"#e0b84a",perigo:"#e0434c",destaque:"#e0b84a",luz:"noite",vinheta:.86,grao:.22,camMao:1.8,nevoa:.12,poeira:12},

 /* CIÊNCIA / TECNOLOGIA: azul profundo com ciano e neon */
 ciencia:{fundo:"#071224",
  c:{ceuDia:["#1b3a66","#2d5a8a"],ceuNoite:["#040a18","#0f2140"],parede:"#13233d",parede2:"#0f1c33",rodape:"#1d3254",piso:"#0d1a2e",piso2:"#091322",
     metal:"#6f8aa8",vidro:"#7fe3ff",porta:"#1d3254",porta2:"#16294a",detalhe:"#3a5a80",predio:"#0f2140",predioLonge:"#1a3358"},
  acento:"#22d3ee",perigo:"#f43f5e",ok:"#34d399",info:"#22d3ee",destaque:"#22d3ee",luz:"frio",vinheta:.6,grao:.06,camMao:.6,poeira:30},

 /* CURIOSIDADES / TOP LISTAS: claro e colorido, amarelo de destaque */
 curiosidades:{fundo:"#fff8e8",
  c:{ceuDia:["#8fd3ff","#e8f7ff"],parede:"#ffe9b8",parede2:"#ffdf9c",rodape:"#e8b86a",piso:"#d79b5a",piso2:"#c2864a",porta:"#4aa3ff",porta2:"#3b86d6",predio:"#7fb8e6",predioLonge:"#b9dcf5",corte:"#f0d49c"},
  acento:"#ffb000",perigo:"#ff4d4d",destaque:"#ffd23f",texto:"#1a1a2e",luz:"dia",vinheta:.15,grao:0,camMao:.4,desfoqueFundo:false,
  leg:{cor:"#ffffff",contorno:"#1a1a2e"},hud:{ligado:false}},

 /* INFANTIL: muito claro, saturado, sem grão nem tremor */
 infantil:{fundo:"#fff4fa",
  c:{ceuDia:["#9ad8ff","#e9f8ff"],parede:"#fff0d6",parede2:"#ffe3b3",rodape:"#ffb86b",piso:"#9bd47a",piso2:"#86c266",porta:"#ff7ab6",porta2:"#e05f9a",folha:"#5cc85a",grama:"#8fe07a",corte:"#ffd9ec"},
  acento:"#ff7ab6",perigo:"#ff5a5a",destaque:"#ffcf33",texto:"#2a1a3a",luz:"dia",vinheta:.08,grao:0,camMao:0,desfoqueFundo:false,
  leg:{fonte:"Montserrat,Arial Rounded MT Bold,sans-serif",peso:900,cor:"#ffffff",contorno:"#5a2a7a"},hud:{ligado:false}},

 /* MOTIVAÇÃO / DESENVOLVIMENTO: amanhecer quente, laranja */
 motivacao:{fundo:"#1a0f0a",
  c:{ceuDia:["#ffb36b","#ffe7c2"],ceuTarde:["#ff8a4c","#5a3a6a"],parede:"#e8d2b8",parede2:"#d9bea0",piso:"#8a6448",predio:"#6a4a5a",predioLonge:"#a07a7a",corte:"#2a1a14"},
  acento:"#ff9a1f",destaque:"#ff9a1f",luz:"tarde",vinheta:.5,grao:.08,camMao:.7,poeira:24}
};
function _fundir(a,b){var o=JSON.parse(JSON.stringify(a));for(var k in b||{}){if(b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])&&o[k]&&typeof o[k]==="object")o[k]=_fundir(o[k],b[k]);else o[k]=b[k]}return o}
function usarTema(n){var t=_fundir(TEMAS.base,TEMAS[n]||{});t.nome=n||"base";return _fundir(t,window.TEMA_EXTRA||{})}
var TM=usarTema(window.TEMA_NOME||"base");
/* cores de palavra na legenda: [palavra, tempo, "r"|"y"|"o"|"g"|"b"] */
var COR={r:TM.perigo,y:TM.acento,o:"#ff9a1f",g:TM.ok,b:TM.info};

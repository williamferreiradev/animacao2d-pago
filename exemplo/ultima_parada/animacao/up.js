/* EXTRAS · série ÚLTIMA PARADA (Shorts 9:16, canal BR). Bíblia: series/ultima-parada/biblia.md
   Régua em cm (pessoa 176, porta 90×210). Visual FIXO — mudar aqui só com a bíblia atualizada.
   gente(cfg,vista,o) desenha com os acessórios do elenco; infectado(cfg,vista) = mesma roupa, pele cinza, olho claro.
   acab(c,lado,cor) = contorno de nanquim + luz de recorte (lado "d"|"e" de onde vem a luz).
   ladoDe(c,"esq"|"dir") = qual braço (1/-1) é o esquerdo/direito do PERSONAGEM nessa vista (ferimento nunca troca de lado). */

/* ---------- ELENCO ---------- */
var PELE_W=["#b07850","#8f5c3c"];
var WILL_UP={nome:"WILL",skin:PELE_W,top:["#4f5e3a","#3c482c"],pants:["#3d5576","#2e4260"],shoe:["#e8e6e0","#bdbab2"],hair:["#1e1612","#0e0a08"],
 cabelo:"cacheado",oculosQ:1,barba:"#4a2e1e",mochila:["#1c1d22","#121316"],capuz:1,fone:1};
var TONHO={nome:"SEU TONHO",skin:["#c99470","#a87754"],top:["#a9c6e2","#8aa9c8"],pants:["#3a3d45","#2b2d33"],shoe:["#141414","#050505"],hair:["#bdb8b0","#9a958e"],
 cabelo:"curto",bigode:"#cfcac2",cracha:1,larg:1.18,bordado:1};
var CIDA={nome:"DONA CIDA",skin:["#e2b48c","#c4966e"],top:["#3f6fa8","#2f5584"],saia:["#3f6fa8"],pants:["#e2b48c","#c4966e"],shoe:["#5a3a28","#3e281a"],
 hair:["#c9c4bc","#a9a49c"],cabelo:"coque",florido:"#f2e6c8",terco:1,sacola:1,mangaCurta:1,larg:1.15,cm:{tronco:44,coxa:38,canela:36,braco:25,antebraco:23,cab:13.5}};
var KAUA={nome:"KAUÃ",skin:["#8a5a3c","#6e4630"],top:["#d23b2f","#a82c22"],pants:["#2a2c33","#1f2026"],shoe:["#f0f0f0","#c8c8c8"],hair:["#1a120c","#0e0906"],
 cabelo:"curto",bone:["#1d2a3a","#121c28"],abaReta:1,mangaCurta:1,listra:"#f4f4f4",caixinha:1,cm:{tronco:46,coxa:41,canela:39,braco:26,antebraco:24,cab:13.5}};
var JESSICA={nome:"JÉSSICA",skin:["#c58c64","#a8724e"],top:["#3a3f4c","#2b2f3a"],miolo:"#5fb0bf",pants:["#5fb0bf","#4a919f"],shoe:["#f0f0f0","#c8c8c8"],
 hair:["#2a1a12","#170e08"],cabelo:"coque",mochila:["#7a2f4a","#5e2238"],alca:1,cm:{tronco:47,coxa:42,canela:40}};
var HOMEM40={nome:"POLTRONA 40",skin:["#d9a47c","#bd8862"],top:["#6a4a32","#52382a"],pants:["#3a3a40","#2a2a30"],shoe:["#2a1c14","#1a120c"],hair:["#2a1a14","#1a100c"],
 cabelo:"curto",bone:["#2a2c30","#1c1d20"],barba:"#3a2a1e",faixaEsq:1};
var ELENCO_UP=[WILL_UP,TONHO,CIDA,KAUA,JESSICA,HOMEM40];

/* ---------- lado do corpo ---------- */
function ladoDe(c,qual){var v=c.vista,esq=(v==="esq"||v==="frente")?1:-1;return qual==="esq"?esq:-esq}

/* ---------- personagem com acessórios ---------- */
function gente(cfg,vista,o){o=o||{};var c=pessoa(cfg,vista||"dir"),L=c.lado,C=c.cm,B=vista==="costas",F=vista==="frente";
 var tw=(L?17:25)*(cfg.larg||1)*(C.tronco/50);
 /* capuz do moletom (atrás do pescoço) */
 if(cfg.capuz){var cz=E("path",{d:L?"M-9,"+(-C.tronco-1)+"q-5,-4 -2,-10q6,-2 9,4z":(B?"M-11,"+(-C.tronco+2)+"q0,-9 11,-9q11,0 11,9q-11,7 -22,0z":"M-10,"+(-C.tronco)+"q10,7 20,0q0,5 -10,7q-10,-2 -10,-7z"),fill:_c(cfg.top,1)},null);c.to.insertBefore(cz,c.hd);
  if(F){E("path",{d:"M-3,"+(-C.tronco+4)+"v8M3,"+(-C.tronco+4)+"v7",stroke:"#e8e4d8","stroke-width":.9},c.to);
   E("path",{d:"M-8,"+(-C.tronco+20)+"q8,4 16,0v8q-8,3 -16,0z",fill:_c(cfg.top,1)},c.to)}}
 /* fone com fio no pescoço */
 if(cfg.fone&&!B){E("path",{d:L?"M2,"+(-C.tronco-3)+"q4,8 -1,12":"M-6,"+(-C.tronco-2)+"q6,10 12,0",stroke:"#f2f2f2","stroke-width":1,fill:"none"},c.to);
  if(F){E("circle",{cx:-6,cy:-C.tronco+5,r:1.6,fill:"#f2f2f2"},c.to);E("circle",{cx:6,cy:-C.tronco+5,r:1.6,fill:"#f2f2f2"},c.to)}}
 /* camisa social da viação: bolso + bordado; crachá */
 if(cfg.bordado&&!B){E("path",{d:L?"M2,"+(-C.tronco+10)+"h6v5h-6z":"M3,"+(-C.tronco+10)+"h8v6h-8z",fill:_c(cfg.top,1)},c.to);
  E("path",{d:L?"M-5,"+(-C.tronco)+"l4,6":"M-5,"+(-C.tronco)+"l5,6l5,-6",stroke:_c(cfg.top,1),"stroke-width":1.2,fill:"none"},c.to);
  if(F)txt(c.to,-6,-C.tronco+14,"★",5,"#d9a521","middle",700)}
 if(cfg.cracha&&!B){var cr=G(c.to,"");E("path",{d:L?"M5,"+(-C.tronco+2)+"L6,-24":"M-5,"+(-C.tronco+2)+"L-6,-24",stroke:"#2f6db5","stroke-width":1.2,fill:"none"},cr);
  Rr(cr,L?3:-10,-25,7,10,"#eef2f6",{rx:1});Rr(cr,L?3:-10,-25,7,2.6,"#d9a521",{rx:1})}
 /* bigode */
 if(cfg.bigode&&!B){E("path",{d:L?"M6,5q4,-2.4 8,.4q-4,2 -8,-.4z":"M-6,5.4q6,-4 12,0q-6,3 -12,0z",fill:cfg.bigode},c.cab)}
 /* vestido florido */
 if(cfg.florido){var fl=G(c.to,"");[[-6,-38],[4,-32],[-3,-22],[6,-14],[-7,-8],[2,-4],[-1,-30],[7,-40]].forEach(function(p){if(!L||p[0]>-4)E("circle",{cx:L?p[0]*.55:p[0],cy:p[1]*(C.tronco/44),r:1.3,fill:cfg.florido,opacity:.85},fl)});
  [[-8,6],[4,12],[-2,20],[8,22],[-10,24]].forEach(function(p){E("circle",{cx:L?p[0]*.7:p[0],cy:p[1],r:1.4,fill:cfg.florido,opacity:.85},c.pv)})}
 /* camisa de time genérica: listra branca no peito, número nas costas */
 if(cfg.listra){if(!B)Rr(c.to,L?-2:-tw/2,-C.tronco+12,L?9:tw,4,cfg.listra);else txt(c.to,0,-C.tronco+26,"10",14,cfg.listra,"middle",900)}
 /* aba reta do boné */
 if(cfg.abaReta&&!B&&!L){E("rect",{x:-16,y:-8,width:32,height:3,rx:1,fill:_c(cfg.bone,1)},c.hair)}
 /* alça única cruzada (mochila da Jéssica) */
 if(cfg.alca&&F)E("path",{d:"M-9,"+(-C.tronco+2)+"L9,-6",stroke:_c(cfg.mochila,0),"stroke-width":3.4,"stroke-linecap":"round"},c.to);
 /* terço no pulso ESQUERDO */
 if(cfg.terco){var s=ladoDe(c,"esq"),te=G(c["e"+s],"translate(0 "+(C.antebraco-2)+")");for(var i=-2;i<=2;i++)E("circle",{cx:i*1.7,cy:Math.abs(i)*.4,r:1,fill:"#6b3e22"},te);
  E("path",{d:"M0,2v5M-1.6,3.6h3.2",stroke:"#d9c27a","stroke-width":.9},te);c.terco=te}
 /* sacola de feira xadrez na mão DIREITA */
 if(cfg.sacola&&o.sacola!==false){var sd=ladoDe(c,"dir"),sg=G(c["m"+sd],"");E("path",{d:"M-5,1q0,-5 5,-5q5,0 5,5",stroke:"#2a2a2a","stroke-width":1,fill:"none"},sg);
  Rr(sg,-8,1,16,19,"#c23a3a",{rx:1.5});[3,9,15].forEach(function(y){Rr(sg,-8,1+y,16,2,"#f2f2f2",{opacity:.8})});[-3,3].forEach(function(x){Rr(sg,x,1,2,19,"#2f5fa8",{opacity:.7})});c.sacola=sg}
 /* caixinha de som na mão DIREITA (LED azul pisca: c.led) */
 if(cfg.caixinha&&o.caixinha!==false){var kd=ladoDe(c,"dir"),kg=G(c["m"+kd],"translate(0 4)");Rr(kg,-6,0,12,8,"#1b1d22",{rx:3});E("circle",{cx:-2,cy:4,r:2.4,fill:"#3a3e48"},kg);
  c.led=E("circle",{cx:4,cy:4,r:1.1,fill:"#3fa9ff"},kg);c.caixinha=kg}
 /* faixa encardida no antebraço ESQUERDO (poltrona 40) */
 if(cfg.faixaEsq){var fs=ladoDe(c,"esq"),fg=G(c["e"+fs],"");Rr(fg,-4.4,C.antebraco*.3,8.8,C.antebraco*.42,"#d9d0bc",{rx:2});
  E("path",{d:"M-4,"+(C.antebraco*.42)+"h8M-4,"+(C.antebraco*.56)+"h8",stroke:"#b5aa92","stroke-width":.8},fg);
  c.mancha=E("ellipse",{cx:.5,cy:C.antebraco*.5,rx:2,ry:2.6,fill:"#7a3a2a",opacity:.55},fg);c.faixa=fg}
 c.cfg=cfg;return c}

/* infectado: MESMA roupa da pessoa, pele cinza-esverdeada, olho esbranquiçado, corpo torto. Sem gore. */
function infectado(cfg,vista){var c=criatura({skin:["#9aa392","#7f8878"],top:cfg.top,pants:cfg.pants,shoe:cfg.shoe,alt:1,larg:cfg.larg||1,braco:1,inc:-6,olho:"#eef2e0"},vista);
 var L=c.lado,H=_c(cfg.hair,0),hh=c.hair;
 if(cfg.cabelo!=="careca"){if(L)E("path",{d:"M-14,4q-3,-21 14,-20q13,1 14,10q-10,-5 -17,0q-5,4 -8,12z",fill:H},hh);
  else if(vista==="costas")E("circle",{cy:-1,r:14.6,fill:H},hh);else E("path",{d:"M-14,-1q-1,-16 14,-16q15,0 14,16q-5,-9 -14,-9q-9,0 -14,9z",fill:H},hh)}
 if(cfg.bigode&&vista!=="costas")E("path",{d:L?"M6,5q4,-2.4 8,.4q-4,2 -8,-.4z":"M-6,5.4q6,-4 12,0q-6,3 -12,0z",fill:cfg.bigode},c.cab);
 if(cfg.bordado&&vista!=="costas")E("path",{d:L?"M2,-40h5v4h-5z":"M3,-40h7v5h-7z",fill:_c(cfg.top,1)},c.to);
 /* rosto de infectado: olheira funda, olho leitoso com brilho, boca torta entreaberta, metade do rosto no escuro */
 if(vista!=="costas"&&c.olhos.length){var o0=c.olhos[0];
  (vista==="frente"?[-5,5]:[8]).forEach(function(x){c.cab.insertBefore(E("ellipse",{cx:x,cy:-1,rx:3.6,ry:3.2,fill:"#3a4038",opacity:.85},null),o0)});
  c.olhos.forEach(function(o){o.setAttribute("r",2.3)});
  c.bocaZ=E("path",{d:vista==="frente"?"M-4,6q4,-1.6 8,1.2q-.6,4.4 -3.8,4.4q-3.4,0 -4.2,-5.6z":"M7,6.4q3,-.6 5,1.2q-.6,3.4 -2.4,3.4q-2,0 -2.6,-4.6z",fill:"#1a1512"},c.cab);
  c.sombraRosto=E("path",{d:vista==="frente"?"M0,-15a15,15 0 0,1 0,30z":"M-15,0a15,15 0 0,0 15,15v-30a15,15 0 0,0 -15,15z",fill:"#05070a",opacity:0},c.cab)}
 c.cfg=cfg;return c}

/* ---------- acabamento: contorno de nanquim + luz de recorte ---------- */
var _ACAB={};
function acab(c,lado,cor,esp){lado=lado||"d";cor=cor||"#ffd9a0";esp=esp||1.5;var id="ac_"+lado+"_"+cor.replace("#","")+"_"+String(esp).replace(".","");
 if(!_ACAB[id]){var d=document.querySelector("#sc defs"),f=E("filter",{id:id,x:"-20%",y:"-10%",width:"140%",height:"120%"},d);
  E("feMorphology",{"in":"SourceAlpha",operator:"dilate",radius:esp,result:"di"},f);
  E("feFlood",{"flood-color":"#0b0d12",result:"k"},f);E("feComposite",{"in":"k",in2:"di",operator:"in",result:"ct"},f);
  E("feOffset",{"in":"SourceAlpha",dx:lado==="d"?-2.2:2.2,dy:1,result:"of"},f);
  E("feComposite",{"in":"SourceAlpha",in2:"of",operator:"out",result:"ed"},f);
  E("feFlood",{"flood-color":cor,"flood-opacity":.95,result:"lc"},f);E("feComposite",{"in":"lc",in2:"ed",operator:"in",result:"rim"},f);
  var m=E("feMerge",{},f);["ct","SourceGraphic","rim"].forEach(function(n){E("feMergeNode",{"in":n},m)});_ACAB[id]=1}
 c.r.setAttribute("filter","url(#"+id+")");return c}

/* ---------- ação de contato (IK de verdade: a mão vai até o ponto do outro e acompanha) ---------- */
function alcancar(c,p,s,el,w,ex,dx,dy){if(w<=0){pose(c,p,ex||{});return p}pose(c,p,ex||{});var q=onde(el,c.to);p=braco(c,p,s,q.x+(dx||0),q.y+(dy||0),w);pose(c,p,ex||{});return p}
function virar(c,dir){R(c.fl,dir<0?"scale(-1 1)":"")}
/* infectado ainda sem mostrar o rosto (antes do p34): olho e boca apagados, cabeça na sombra */
function semRosto(c){c.olhos.forEach(function(o){o.setAttribute("opacity",0)});if(c.bocaZ)c.bocaZ.setAttribute("opacity",0);
 if(c.lado)E("circle",{r:15,fill:"#0b0d12",opacity:.55},c.cab);return c}

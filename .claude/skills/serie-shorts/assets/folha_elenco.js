/* FOLHA DE ELENCO · 5 vistas por personagem na mesma régua (porta 2,10 m), com contorno e luz de recorte.
   Antes desta cena, defina FOLHA (uma linha por personagem; 3 ou 4 linhas por folha):
   var FOLHA=[["NOME", CONFIG ou "inf", "linha 1 de notas|linha 2 de notas", "#corDaLuzDeFundo", CONFIG_SE_FOR_INFECTADO]];
   Monte em 16:9: python montar.py (FOLHA + esta cena) saida.html --extra kit_serie.js elenco.js --dur 4 */
var CENA={dur:DUR,cam:{z:[1,1]},camMao:0,semAtmos:1,vinheta:.35,grao:.12,luz:"dia"};
var PS=[];
function montar(L){var n=FOLHA.length,lh=VH/n;Rr(L.bg,0,0,VW,VH,"#141a26");
 FOLHA.forEach(function(f,i){var chao=lh*(i+1)-22,PX=(lh-34)/215,g=W(L.mid,0,chao,PX);
  E("ellipse",{cx:VW*.55,cy:chao-lh*.45,rx:VW*.42,ry:lh*.42,fill:f[3]||"#3a5a8a",opacity:.35,filter:"url(#bl)"},L.bg);
  Rr(L.mid,0,chao,VW,2,"#2c3446");txt(L.mid,18,chao-lh*.62,f[0],20,"#FF9A1F","start",800);
  (f[2]||"").split("|").forEach(function(s,k){txt(L.mid,18,chao-lh*.62+20+k*15,s,11.5,"#c9d2e0","start",600)});
  var px0=390/PX,st=(VW-390-230)/4/PX;porta(g,(VW-120)/PX,{});txt(g,(VW-120)/PX+45,-222,"2,10 m",14,"#8a96aa","middle",700);
  ["frente","dir","esq","costas","frente"].forEach(function(v,k){var inf=f[1]==="inf",c=inf?infectado(f[4],v):(typeof gente==="function"?gente(f[1],v):pessoa(f[1],v));
   g.appendChild(c.r);acab(c,"d",inf?"#b8f0c8":"#ffd9a0",1.4);PS.push([c,inf,k,px0+k*st])})})}
function quadro(t){PS.forEach(function(o,i){var c=o[0],p=o[1]&&c.vista!=="frente"&&c.vista!=="costas"?arrastar(.25):(o[1]?viva({to:11,hd:-12,a:[-60,-70],e:[-12,-6],h:[3,-3],k:[4,4]},t,i):parado(t,i));
  if(o[2]===4&&!o[1])p=mix(p,{a:[5,-35],e:[-6,-70]},1);pose(c,p,{blink:piscar(t,i)});colocar(c,o[3],0,1)})}

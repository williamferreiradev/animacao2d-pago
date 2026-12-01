/* FOLHA DE ELENCO · 5 vistas por personagem, ao lado de uma porta de 2,10 m (régua). Mostre para aprovar ANTES de animar.
   Troque a lista FOLHA pelos personagens do canal. Cada linha = [nome, config ou "criatura"]. */
var FOLHA=[["HERÓI",HEROI],["EXECUTIVO",EXECUTIVO],["CRIATURA","sombra"]];
var CENA={dur:DUR,cam:{z:[1,1]},camMao:0,semAtmos:1,vinheta:.2,grao:0,luz:"dia"};
function montar(L){var n=FOLHA.length,lh=VH/n;Rr(L.bg,0,0,VW,VH,TM.c.parede);
 FOLHA.forEach(function(f,i){var chao=lh*(i+1)-26,PX=(lh-60)/215,g=W(L.mid,0,chao,PX);
  Rr(L.mid,0,chao,VW,2,TM.c.detalhe);txt(L.mid,20,chao-lh/2,f[0],22,TM.acento,"start",700);
  var px0=170/PX;porta(g,(VW-130)/PX,{});
  ["frente","dir","esq","costas","frente"].forEach(function(v,k){var c=typeof f[1]==="string"?criatura(f[1],v):pessoa(f[1],v);g.appendChild(c.r);
   pose(c,typeof f[1]==="string"&&v!=="frente"&&v!=="costas"?arrastar(.25):parado(0,k));colocar(c,px0+k*(VW-330)/PX/5,0,1)})})}

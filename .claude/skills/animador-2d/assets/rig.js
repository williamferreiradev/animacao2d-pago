/* RIG DE PERSONAGEM · proporção real (~5,5 cabeças), cores chapadas sem contorno grosso, membros finos.
   1 unidade = 1 cm. Origem = quadril. Pessoa ≈ 176 cm. Use sempre a RÉGUA: colocar(c, x_cm, chao_cm, escala).
   pessoa(cfg, "dir"|"esq"|"frente"|"costas") · criatura("zumbi"|"sombra"|"magro"|cfg, vista) · pose(c, P, ex) · colocar(c,x,chao,PX)
   Ciclos: parado(t,seed) · andar(fase) · correr(fase) · arrastar(fase). fase = distância_cm / PASSADA (o pé planta, não desliza).
   CONFIG da pessoa (cada cor = [base, sombra]): skin, top, pants, shoe, hair, cabelo:"curto|cacheado|chanel|rabo|longo|coque|careca",
   miolo:"#camisa por baixo", gravata:"#", colete:[..], mochila:[..], saia:[..], mangaCurta:1, barba:"#", oculosQ:1, oculosR:1,
   chapeu:[copa,aba], bone:[..], larg:1 (largura), cm:{...} (mudar medidas: criança = {coxa:30,canela:28,tronco:36,braco:20,antebraco:19,quadril:62}) */
var CM={coxa:44,canela:42,tronco:50,pesc:7,cab:14,braco:29,antebraco:27,quadril:93};
var PASSADA=150,PASSADA_CORRIDA=230,PASSADA_ARRASTA=110,LINHA="#14171d";
function _seg(p,len,w,cor){return E("rect",{x:-w/2,y:-w/2,width:w,height:len+w,rx:w/2,fill:cor},p)}
function _c(par,i){return Array.isArray(par)?par[Math.min(i,par.length-1)]:par}

function pessoa(f,vista){vista=vista||"dir";var L=vista==="dir"||vista==="esq",C=Object.assign({},CM,f.cm||{});
 var c={r:G(null),lado:L,vista:vista,f:f,cm:C};c.fl=G(c.r,vista==="esq"?"scale(-1 1)":"");c.pv=G(c.fl);
 var tr=f.criatura?.82:1,esc=C.tronco/50;
 /* pernas */
 [-1,1].forEach(function(s){var i=L&&s<0?1:0,h=G(c.pv);c["h"+s]=h;_seg(h,C.coxa,10*tr*esc,_c(f.pants,i));var k=G(h);c["k"+s]=k;_seg(k,C.canela,8.5*tr*esc,_c(f.pants,i));
  var pe=G(k,"translate(0 "+C.canela+")");c["p"+s]=pe;
  if(f.criatura)E("ellipse",{cx:L?4:0,cy:3,rx:L?9:5,ry:3.5,fill:_c(f.shoe,i)},pe);
  else{E("path",{d:L?"M-6,-2h11q9,0 10,6v3h-21z":"M-6,-2h12v9h-12z",fill:_c(f.shoe,i)},pe);E("rect",{x:-6,y:5,width:L?21:12,height:2.2,fill:i?"#9a9a9a":"#e6e6e6"},pe)}});
 if(f.saia)E("path",{d:L?"M-10,-8h20l6,36h-32z":"M-14,-8h28l8,36h-44z",fill:_c(f.saia,0)},c.pv);
 c.to=G(c.pv);
 function braco(s){var i=L&&s<0?1:0,a=G(c.to);c["a"+s]=a;_seg(a,C.braco,8*tr*esc,_c(f.top,i));
  if(f.mangaCurta)E("rect",{x:-3.6*tr,y:C.braco*.45,width:7.2*tr,height:C.braco*.6,rx:3,fill:_c(f.skin,i)},a);
  var e=G(a,"translate(0 "+C.braco+")");c["e"+s]=e;_seg(e,C.antebraco,6.8*tr*esc,f.mangaCurta||f.criatura?_c(f.skin,i):_c(f.top,i));
  E("circle",{cy:C.antebraco+2,r:4.6*tr*esc,fill:_c(f.skin,i)},e);c["m"+s]=G(e,"translate(0 "+(C.antebraco+2)+")")}
 if(L)braco(-1);
 /* tronco */
 var tw=(L?17:25)*tr*(f.larg||1)*esc;
 E("rect",{x:-tw/2,y:-C.tronco-2,width:tw,height:C.tronco+8,rx:tw*.38,fill:_c(f.top,0)},c.to);
 if(f.criatura&&L)E("rect",{x:-tw/2,y:-C.tronco-2,width:tw*.45,height:C.tronco+8,rx:tw*.2,fill:_c(f.top,1),opacity:.6},c.to);
 if(f.miolo&&vista!=="costas")E("rect",{x:L?tw/2-5:-5,y:-C.tronco,width:L?5:10,height:C.tronco+4,fill:f.miolo},c.to);
 if(f.gravata&&vista!=="costas")E("path",{d:L?"M"+(tw/2-3.5)+","+(-C.tronco+1)+"h2.6l.8,24l-2.2,3l-1.6,-3z":"M-1.6,"+(-C.tronco+1)+"h3.2l1.6,26l-3.2,4l-3.2,-4z",fill:f.gravata},c.to);
 if(f.colete)E("rect",{x:-tw/2+.5,y:-C.tronco+1,width:tw-1,height:C.tronco+2,rx:tw*.35,fill:_c(f.colete,0)},c.to);
 if(f.mochila&&vista!=="frente")E("rect",{x:L?-tw/2-9:-11,y:-C.tronco+4,width:L?12:22,height:28,rx:4,fill:_c(f.mochila,0)},c.to);
 if(!L)braco(-1);braco(1);
 /* cabeça */
 c.hd=G(c.to);c.cab=G(c.hd,"translate(0 "+(-C.pesc-C.cab+3)+")");var hh=c.cab;
 E("rect",{x:-3.2,y:C.cab-4,width:6.4,height:C.pesc+5,fill:_c(f.skin,1)},hh);
 c.hairB=G(hh);E("circle",{r:C.cab,fill:_c(f.skin,0)},hh);
 c.olhos=[];
 if(f.criatura){var oc=f.olho||"#e9eedc";if(f.brilhoOlho)brilho(hh,L?8:0,-1,16,oc,.5);
  if(vista==="frente")[-5,5].forEach(function(x){c.olhos.push(E("circle",{cx:x,cy:-1,r:1.9,fill:oc},hh))});
  else if(L)c.olhos.push(E("circle",{cx:8,cy:-1,r:1.9,fill:oc},hh));c.hair=G(hh);return c}
 if(L){E("path",{d:"M12.5,-3q5,4 0,6.5",fill:_c(f.skin,0)},hh);E("circle",{cx:-2,cy:1,r:3.2,fill:_c(f.skin,1)},hh);
  if(f.barba)E("path",{d:"M-1,4q1,10 8,10q6,0 8,-8q-5,3 -10,2q-4,-1 -6,-4z",fill:f.barba,opacity:.75},hh);
  var g=G(hh,"translate(7 -2)");c.olhos.push(E("ellipse",{rx:1.7,ry:1.9,fill:LINHA},g));c.boca=E("path",{d:"M7,7.5h4",stroke:LINHA,"stroke-width":1.1,"stroke-linecap":"round",fill:"none"},hh)}
 else if(vista==="frente"){
  if(f.barba)E("path",{d:"M-12,3q0,11 12,11q12,0 12,-11q-5,5 -12,5q-7,0 -12,-5z",fill:f.barba,opacity:.75},hh);
  [-5.2,5.2].forEach(function(x){var g=G(hh,"translate("+x+" -1)");E("circle",{r:3,fill:"#f4f2ec"},g);c.olhos.push(E("circle",{cx:.4,r:1.6,fill:LINHA},g))});
  c.boca=E("path",{d:"M-2.5,7.5h5",stroke:LINHA,"stroke-width":1.1,"stroke-linecap":"round",fill:"none"},hh)}
 c.hair=G(hh);_cabelo(c,f,vista);
 if(vista!=="costas"){
  if(f.oculosQ){if(L){E("rect",{x:3,y:-6,width:9.5,height:7.5,rx:1.2,fill:"#cfe0ff","fill-opacity":.08,stroke:LINHA,"stroke-width":1.3},hh);E("path",{d:"M3,-3L-2,-1",stroke:LINHA,"stroke-width":1.2},hh)}
   else{[-1,1].forEach(function(s){E("rect",{x:s*5.2-4.6,y:-5,width:9.2,height:7.6,rx:1.2,fill:"#cfe0ff","fill-opacity":.08,stroke:LINHA,"stroke-width":1.3},hh)});E("path",{d:"M-.6,-2h1.2",stroke:LINHA,"stroke-width":1.2},hh)}}
  if(f.oculosR){if(L){E("circle",{cx:8,cy:-2,r:4.4,fill:"none",stroke:LINHA,"stroke-width":1.1},hh);E("path",{d:"M3.6,-2.6L-2,-1",stroke:LINHA,"stroke-width":1},hh)}
   else[-1,1].forEach(function(s){E("circle",{cx:s*5.2,cy:-1,r:4.3,fill:"none",stroke:LINHA,"stroke-width":1.1},hh)})}}
 return c}

function _cabelo(c,f,v){var H=_c(f.hair,0),H2=_c(f.hair,1),hh=c.hair,hb=c.hairB,s=f.cabelo||"curto",L=v==="dir"||v==="esq",B=v==="costas";
 function P(d,cor,g){return E("path",{d:d,fill:cor||H},g||hh)}function Ci(x,y,r,cor,g){return E("circle",{cx:x,cy:y,r:r,fill:cor||H},g||hh)}
 if(s!=="careca"){
 if(B){if(s==="chanel")P("M-16,9q-3,-25 16,-25q19,0 16,25z");else if(s==="longo")P("M-16,26q-4,-42 16,-42q20,0 16,42z");else Ci(0,-1,14.6);
  if(s==="cacheado")[[-9,-10],[-3,-14],[4,-14],[10,-9],[-12,-2],[12,-2]].forEach(function(p){Ci(p[0],p[1],6)});
  if(s==="coque")Ci(0,-14,7,H2);
  if(s==="rabo"){P("M-4,8q4,20 0,26q8,-6 4,-26z",H2);c.rabo=hh.lastChild}}
 else if(L){
  if(s==="chanel")P("M-15,10q-4,-26 15,-26q14,0 15,10q-8,-6 -14,-2q-2,10 -5,19z");
  else if(s==="longo"){P("M-15,26q-6,-40 13,-42q15,0 16,10q-9,-4 -15,0q-4,14 -6,32z",H2,hb);P("M-14,4q-3,-21 14,-20q13,1 14,10q-10,-5 -17,0q-5,4 -8,12z")}
  else if(s==="rabo"){var r=G(hb,"translate(-12 -6)");c.rabo=r;c.raboB="translate(-12 -6)";P("M0,0q-10,6 -7,20q4,-2 4,-8q1,-8 3,-12z",H2,r);P("M-14,4q-3,-21 14,-20q13,1 14,10q-10,-5 -17,0q-5,4 -8,12z")}
  else{P("M-14,4q-3,-21 14,-20q13,1 14,10q-10,-5 -17,0q-5,4 -8,12z");
   if(s==="cacheado")[[-10,-10],[-4,-15],[3,-15],[9,-11],[-14,-3]].forEach(function(p){Ci(p[0],p[1],5.6)});
   if(s==="coque")Ci(-11,-12,6.5,H2)}}
 else{
  if(s==="chanel"){P("M-17,9q-1,-14 2,-18l30,0q3,4 2,18z",H2,hb);P("M-15,2q-2,-19 15,-19q17,0 15,19q-4,-11 -15,-12q-11,1 -15,12z")}
  else if(s==="longo"){P("M-17,26q-3,-30 2,-36l30,0q5,6 2,36z",H2,hb);P("M-15,2q-2,-19 15,-19q17,0 15,19q-4,-11 -15,-12q-11,1 -15,12z")}
  else{if(s==="rabo"){var r2=G(hb,"translate(12 -4)");c.rabo=r2;c.raboB="translate(12 -4)";P("M0,0q9,6 6,20q-4,-2 -4,-8q-1,-8 -2,-12z",H2,r2)}
   if(s==="coque")Ci(0,-16,6.5,H2,hb);
   P("M-14,-1q-1,-16 14,-16q15,0 14,16q-5,-9 -14,-9q-9,0 -14,9z");
   if(s==="cacheado")[[-11,-8],[-5,-14],[1,-15.5],[7,-14],[12,-8]].forEach(function(p){Ci(p[0],p[1],5.4)})}}}
 if(f.chapeu){E("path",{d:"M-11,-11q0,-12 11,-12q11,0 11,12z",fill:_c(f.chapeu,0)},hh);E("ellipse",{cy:-11,rx:L?22:24,ry:L?2.6:3.4,fill:_c(f.chapeu,1)},hh)}
 if(f.bone){E("path",{d:"M-14,-6q0,-15 14,-15q14,0 14,15z",fill:_c(f.bone,0)},hh);if(L)E("path",{d:"M10,-7h14q2,2 0,3h-14z",fill:_c(f.bone,1)},hh);else if(v==="frente")E("ellipse",{cy:-6,rx:15,ry:2.6,fill:_c(f.bone,1)},hh)}}

/* CRIATURAS (sem gore: silhueta, olhos claros). Crie outras no mesmo formato. */
var CRIATURAS={
 zumbi:{skin:["#71866a","#5d7057"],top:["#64785e","#52634d"],pants:["#56684f","#475744"],shoe:["#3f4c3a","#343f30"],alt:1,larg:1,braco:1,inc:-6,olho:"#e9eedc"},
 sombra:{skin:["#07080b","#000"],top:["#07080b","#000"],pants:["#07080b","#000"],shoe:["#07080b","#000"],alt:1.12,larg:.85,braco:1.25,inc:-4,olho:"#f4f1e6",brilhoOlho:1},
 magro:{skin:["#2a2d33","#1a1c20"],top:["#2a2d33","#1a1c20"],pants:["#1f2126","#15161a"],shoe:["#111","#000"],alt:1.3,larg:.65,braco:1.45,inc:-14,olho:"#ff3b3b",brilhoOlho:1}};
function criatura(tipo,vista){var v=typeof tipo==="string"?CRIATURAS[tipo]:tipo;v=Object.assign({alt:1,larg:1,braco:1,inc:0},v);
 var f={criatura:1,skin:v.skin,top:v.top,pants:v.pants,shoe:v.shoe,larg:v.larg,olho:v.olho,brilhoOlho:v.brilhoOlho,cm:{braco:31*v.braco,antebraco:29*v.braco}};
 var c=pessoa(f,vista);c.alt=v.alt;c.inc=v.inc;return c}

/* POSE: to (tronco), hd (cabeça), a/e/h/k = [trás, frente] ombro/cotovelo/quadril/joelho (graus), dy (cm), pe [trás,frente], cab (balanço do rabo)
   ex: {blink:bool, open:0..1, px:-2..2 (olhar)} */
function pose(c,p,x){x=x||{};var C=c.cm,L=c.lado,ox=L?0:(c.f.criatura?11:12.5)*(C.tronco/50),hx=L?0:6;
 R(c.pv,"translate(0 "+(p.dy||0)+")");R(c.to,"rotate("+(p.to||0)+")");R(c.hd,"translate("+(L?1.5:0)+" "+(-C.tronco)+") rotate("+((p.hd||0)+(c.inc||0))+")");
 [-1,1].forEach(function(s,q){R(c["a"+s],"translate("+s*ox+" "+(-C.tronco+5)+") rotate("+p.a[q]+")");R(c["e"+s],"translate(0 "+C.braco+") rotate("+p.e[q]+")");
  R(c["h"+s],"translate("+s*hx+" 0) rotate("+p.h[q]+")");R(c["k"+s],"translate(0 "+C.coxa+") rotate("+p.k[q]+")");
  R(c["p"+s],"translate(0 "+C.canela+") rotate("+((p.pe||[0,0])[q])+")")});
 var bl=x.blink?.12:(x.open===undefined?1:x.open);c.olhos.forEach(function(o){var cx=+(o.getAttribute("cx")||0),cy=+(o.getAttribute("cy")||0);R(o,"translate("+(cx+(x.px||0)*.4)+" "+cy+") scale(1 "+bl+") translate("+(-cx)+" "+(-cy)+")")});
 if(c.rabo)R(c.rabo,(c.raboB||"translate(0 8)")+" rotate("+(p.cab||0)+")")}
function colocar(c,x,chao,PX,extra){PX=PX||1;R(c.r,"translate("+x+" "+(chao-c.cm.quadril*PX*(c.alt||1))+") scale("+PX*(c.alt||1)+")"+(extra||""))}
function boca(c,tipo){if(!c.boca)return;var d=c.lado?{reta:"M7,7.5h4",sorri:"M6.5,7q2.6,2.2 5,-.6",triste:"M6.5,8.5q2.5,-2 5,0",o:"M8,6.5a1.6,1.8 0 1,0 .1,0"}:{reta:"M-2.5,7.5h5",sorri:"M-3,6.5q3,3 6,0",triste:"M-3,8.5q3,-2.6 6,0",o:"M0,5.6a1.8,2.2 0 1,0 .1,0"};c.boca.setAttribute("d",d[tipo]||d.reta)}

/* CICLOS (fase em ciclos; 1 ciclo = 2 passos). Arcos: quadril sobe/desce, braço com atraso, joelho dobra no avanço. */
function _pernas(p,A,kb,ks){var o={h:[],k:[],pe:[]};[.5,0].forEach(function(off,q){var w=2*Math.PI*(p+off),fw=A*Math.cos(w),sw=Math.max(0,-Math.sin(w));
 o.h[q]=-fw;o.k[q]=ks+kb*Math.pow(sw,.8);o.pe[q]=fw*.35-(sw*kb*.25)});return o}
function andar(p){var g=_pernas(p,24,52,4),w=2*Math.PI*p;
 return{dy:-2.6*Math.abs(Math.sin(w))+1.2,to:3+Math.sin(2*w)*.8,hd:-2+Math.sin(2*w)*1.2,a:[-g.h[0]*.85+4,-g.h[1]*.85+4],e:[-8-6*Math.max(0,Math.cos(w)),-8-6*Math.max(0,-Math.cos(w))],h:g.h,k:g.k,pe:g.pe,cab:Math.sin(2*w-1)*4}}
function correr(p){var g=_pernas(p,38,95,14),w=2*Math.PI*p;
 return{dy:-6*Math.abs(Math.sin(w))+3,to:13,hd:-6,a:[-g.h[0]*1.1+6,-g.h[1]*1.1+6],e:[-75,-75],h:g.h,k:g.k,pe:g.pe,cab:Math.sin(2*w-1.2)*9}}
function arrastar(p){var g=_pernas(p,17,30,6),w=2*Math.PI*p;   /* criatura andando torta, braços à frente */
 return{dy:-1.6*Math.abs(Math.sin(w))+Math.max(0,Math.sin(w))*1.5,to:11+Math.sin(w)*3,hd:-12+Math.sin(w+1)*5,a:[-72+Math.sin(w)*5,-80-Math.sin(w)*4],e:[-12,-6],h:g.h,k:g.k,pe:g.pe}}
function parado(t,s){s=s||0;var b=Math.sin(t*1.7+s),w=Math.sin(t*.45+s*2);   /* respira, troca o peso, a cabeça olha */
 return{dy:b*.35,to:1.2+b*.7,hd:-1+Math.sin(t*.6+s)*2.2+w,a:[5+b*1.2+w,-4-b*1.2+w],e:[-6,-8],h:[2+w*1.5,-2+w*1.5],k:[1-w,1+w],pe:[0,0],cab:Math.sin(t*1.3+s)*1.5}}
/* pose fixa + respiração por cima (para não ficar estátua) */
function viva(nome,t,s){var p=copia(typeof nome==="string"?POSE[nome]:nome);s=s||0;var b=Math.sin(t*1.7+s);p.to=(p.to||0)+b*.7;p.hd=(p.hd||0)+Math.sin(t*.5+s)*1.5;p.pe=p.pe||[0,0];p.dy=(p.dy||0)+b*.3;return p}

/* BIBLIOTECA DE POSES (a = [trás, frente]: negativo levanta o braço para a frente) */
var POSE={
 sentado:{to:-2,hd:4,a:[-30,-40],e:[-50,-60],h:[-88,-88],k:[90,90],pe:[0,0]},
 sentadoChao:{to:-9,hd:12,a:[-38,-48],e:[-72,-80],h:[-118,-122],k:[126,130],pe:[-12,-12]},
 apontar:{to:2,hd:-4,a:[4,-100],e:[-6,-4],h:[3,-3],k:[1,1]},
 carregar:{to:6,hd:2,a:[-25,-25],e:[-80,-80],h:[3,-3],k:[3,3]},
 xicara:{to:1,hd:2,a:[4,-30],e:[-6,-115],h:[3,-3],k:[1,1]},
 medo:{to:-6,hd:-8,a:[-20,-30],e:[-110,-120],h:[4,-6],k:[4,8]},
 porta:{to:4,hd:-3,a:[5,-58],e:[-6,-2],h:[4,-4],k:[2,1]},
 puxar:{to:-7,hd:-6,a:[5,-48],e:[-6,-15],h:[10,-1],k:[2,6]},
 lanterna:{to:2,hd:-4,a:[5,-75],e:[-6,-4],h:[3,-3],k:[1,1]},
 dedo:{to:1,hd:-2,a:[5,-150],e:[-6,-40],h:[3,-3],k:[1,1]},
 maosCabeca:{to:-4,hd:10,a:[-150,-160],e:[-130,-130],h:[6,-4],k:[8,4]},
 abraco:{to:6,hd:6,a:[-80,-85],e:[-60,-60],h:[3,-3],k:[1,1]},
 entregar:{to:3,hd:4,a:[5,-60],e:[-6,-30],h:[3,-3],k:[1,1]},
 olharBaixo:{to:8,hd:22,a:[5,-5],e:[-6,-6],h:[3,-3],k:[2,2]},
 olharCima:{to:-4,hd:-24,a:[5,-5],e:[-6,-6],h:[3,-3],k:[1,1]},
 escalar:{to:-4,hd:-14,a:[-170,-150],e:[-10,-20],h:[-40,10],k:[60,10]},
 estender:{to:6,hd:0,a:[5,-85],e:[-6,-4],h:[3,-3],k:[1,1]},
 levantarLuz:{to:-2,hd:-16,a:[5,-170],e:[-6,-10],h:[3,-3],k:[1,1]},
 notebook:{to:6,hd:14,a:[-40,-45],e:[-70,-75],h:[-88,-88],k:[90,90],pe:[0,0]},
 encostado:{to:-8,hd:6,a:[10,-10],e:[-10,-10],h:[6,-6],k:[4,6]},
 explicar:{to:2,hd:-2,a:[-30,-55],e:[-60,-50],h:[3,-3],k:[1,1]},          /* falando com as mãos (apresentador) */
 comemorar:{to:-6,hd:-10,a:[-165,-170],e:[-20,-20],h:[4,-4],k:[2,2]},
 pensar:{to:2,hd:8,a:[5,-40],e:[-6,-140],h:[3,-3],k:[1,1]},
 bracosCruzados:{to:-2,hd:-2,a:[-35,-40],e:[-100,-95],h:[3,-3],k:[1,1]},
 agachado:{to:20,hd:-10,a:[-30,-40],e:[-30,-30],h:[-80,-60],k:[120,100],dy:30,pe:[-20,-20]}};

/* IK do braço: alvo (tx,ty) em cm no espaço do tronco (x para a frente, y para baixo; ombro em y=-tronco+5). Devolve [a,e]. */
function ikBraco(c,tx,ty){var C=c.cm,sy=-C.tronco+5,dx=tx,dy=ty-sy,L1=C.braco,L2=C.antebraco+2,d=Math.min(Math.hypot(dx,dy),L1+L2-.01);
 var th=Math.atan2(-dx,dy),al=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),be=Math.acos(clamp((L1*L1+L2*L2-d*d)/(2*L1*L2),-1,1));
 return[(th+al)*180/Math.PI,-(Math.PI-be)*180/Math.PI]}
/* aplica IK com peso w (0..1) no braço s (1 frente, -1 trás): a mão VAI até o objeto */
function braco(c,p,s,tx,ty,w){if(w<=0)return p;var A=ikBraco(c,tx,ty),q=s>0?1:0;p.a[q]=lerp(p.a[q],A[0],w);p.e[q]=lerp(p.e[q],A[1],w);return p}
/* caminhada de x0 a x1 (cm) entre t0 e t1, com arranque e freada; devolve {x,p,anda}. tipo: "andar"|"correr"|"arrastar" */
function caminho(t,t0,t1,x0,x1,s,tipo){var u=clamp((t-t0)/(t1-t0),0,1),k=u<.15?u*u/.3:(u>.85?1-(1-u)*(1-u)/.3:u-.075);k=clamp(k/.85,0,1);var x=lerp(x0,x1,k);
 var anda=t>t0&&t<t1,ps=tipo==="correr"?PASSADA_CORRIDA:tipo==="arrastar"?PASSADA_ARRASTA:PASSADA,f=Math.abs(x-x0)/ps;
 var p=anda?(tipo==="correr"?correr(f):tipo==="arrastar"?arrastar(f):andar(f)):parado(t,s||0);return{x:x,p:p,anda:anda}}
/* mãos e objetos (grupos presos na mão c.m1 = mão da frente, c.m_1 = de trás) */
function maoAberta(c,s){var cor=_c(c.f.skin,0),g=G(c["m"+s],"");
 [-2.6,-.9,.9,2.6].forEach(function(x,i){E("rect",{x:x-1.2,y:1.5,width:2.4,height:9.5-(i==3?1.5:0),rx:1.2,fill:cor,transform:"rotate("+(x*11)+")"},g)});
 E("rect",{x:-1,y:0,width:2.2,height:7,rx:1.1,fill:cor,transform:"rotate(-60)"},g);R(g,"scale(0)");return g}   /* R(g,"scale(1)") abre */
var OBJ={
 lanterna:function(c){var g=c.m1;Rr(g,-2.5,-2,5,11,"#3a3d44",{rx:1.5});Rr(g,-2.5,8,5,2,"#fff3c4");return g},
 caneca:function(c){var g=c.m1;Rr(g,-4,-6,8,9,"#e9e2d0",{rx:1.5});return g},
 celular:function(c){var g=c.m1;Rr(g,-3.5,-8,7,13,"#111318",{rx:1.2});Rr(g,-2.7,-7,5.4,10.5,"#4aa3ff",{rx:.8,opacity:.9});return g},
 papel:function(c){var g=c.m1;Rr(g,-6,-2,12,15,"#efe9dc");return g},
 chaves:function(c){var g=c.m1;E("circle",{cy:4,r:3,fill:"none",stroke:"#c9a43c","stroke-width":1.2},g);Rr(g,-1,6,2,7,"#c9a43c");return g},
 dinheiro:function(c){var g=c.m1;Rr(g,-8,-3,16,8,"#5fa860",{rx:1});Rr(g,-7,-2,14,6,"#7cc47a",{rx:1});E("circle",{cy:1,r:1.8,fill:"#4a8a4a"},g);return g},
 maleta:function(c){var g=c.m1;Rr(g,-14,6,28,20,"#3a2a20",{rx:2});Rr(g,-4,2,8,5,"none",{stroke:"#2a1f18","stroke-width":1.6});return g},
 vela:function(c){var g=c.m1;Rr(g,-1.8,-12,3.6,12,"#efe6d0");E("ellipse",{cy:-14,rx:1.6,ry:3,fill:"#ffd27a"},g);brilho(g,0,-14,26,"#ffb35a",.55);return g},
 livro:function(c){var g=c.m1;Rr(g,-7,-4,14,18,"#8a2a2a",{rx:1});Rr(g,-6,-3,2,16,"#5a1a1a");return g}};
/* coloca alguém parado (para storyboard e fundo) */
function ator(g,cfg,vista,x,p,chao,PX,ex){var cr=typeof cfg==="string"||cfg.criatura,c=cr?criatura(cfg,vista):pessoa(cfg,vista);g.appendChild(c.r);if(!p&&cr)p=arrastar(x/97);
 pose(c,p||parado(0,x/50),ex||{});colocar(c,x,chao||0,PX||1);return c}

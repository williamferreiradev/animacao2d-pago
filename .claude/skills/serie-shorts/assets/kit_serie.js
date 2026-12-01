/* KIT DA SÉRIE (Shorts 9:16) · extra do motor da skill animador-2d. Copie para animacao/<serie>/ e ponha no "extras" do seq.
   Tudo em cm (pessoa 176, porta 90×210). Feito para CONTINUIDADE: lado do corpo, ferimento por estágio, elenco fixo no lugar.

   ladoDe(c,"esq"|"dir")          → qual braço/perna (1 ou -1) é o esquerdo/direito do PERSONAGEM nesta vista
   ferimento(c,"antebraco"|"mao"|"rosto"|"perna","esq"|"dir",estagio)  estagio: "fresco" | "faixa" | "faixaSuja" | "cicatriz"
   noMao(c,"esq"|"dir",desenhar)   → desenha um objeto na mão certa (desenhar(g) recebe o grupo da mão)
   acab(c,lado,cor,esp)            → contorno de nanquim + luz de recorte do lado da luz ("d" ou "e")
   infectado(cfg,vista,o)          → criatura com a MESMA roupa da pessoa; semRosto(c) esconde o rosto até o susto
   alcancar(c,p,s,el,w,ex,dx,dy)   → IK: a mão s vai até o elemento el de outro personagem (pegar braço, ombro…)
   quadroUP(tipo,xFoco,xTela,yCorpo) / alvoUP(Q,x,y) → enquadramento vertical com o rosto acima da legenda
   elencoFixo(w,lista)             → TODOS no lugar em todo plano, no estado da hora (usa T0 = início do plano no áudio)
   cartaoEscolha(g,x,y,num,texto,cor) · hudSerie(dia,hora,lugar) · neblina(L,y,op) */

/* ---------- lado do corpo ---------- */
function ladoDe(c,qual){var v=c.vista,esq=(v==="esq"||v==="frente")?1:-1;return qual==="esq"?esq:-esq}

/* ---------- ferimento por estágio (siga a tabela de cura da bíblia) ---------- */
function ferimento(c,onde,lado,estagio){var s=ladoDe(c,lado),C=c.cm,g;
 if(onde==="antebraco"||onde==="mao"){g=G(c[(onde==="mao"?"m":"e")+s],"");var y0=onde==="mao"?-3:C.antebraco*.3,h=onde==="mao"?7:C.antebraco*.42;
  if(estagio==="fresco")E("path",{d:"M-3,"+(y0+2)+"l6,"+(h-3),stroke:"#a8322a","stroke-width":1.4},g);
  else if(estagio==="cicatriz")E("path",{d:"M-2.6,"+(y0+3)+"l5,"+(h-5),stroke:"#e7b8a0","stroke-width":1,opacity:.8},g);
  else{Rr(g,-4.4,y0,8.8,h,estagio==="faixaSuja"?"#c8b99a":"#eeeae0",{rx:2});E("path",{d:"M-4,"+(y0+h*.3)+"h8M-4,"+(y0+h*.65)+"h8",stroke:"#b5aa92","stroke-width":.8},g);
   if(estagio==="faixaSuja")E("ellipse",{cx:.5,cy:y0+h*.5,rx:2,ry:2.4,fill:"#7a3a2a",opacity:.5},g)}}
 else if(onde==="rosto"){g=G(c.cab,"");var x=c.lado?2:(lado==="esq"?6:-6);
  if(estagio==="fresco"||estagio==="faixa")E("ellipse",{cx:x,cy:3,rx:3.4,ry:2.4,fill:"#6a3a5a",opacity:.6},g);
  else if(estagio==="faixaSuja")E("ellipse",{cx:x,cy:3,rx:3.4,ry:2.4,fill:"#a8a040",opacity:.45},g)}
 else if(onde==="perna"){g=G(c["k"+s],"");Rr(g,-4.6,C.canela*.3,9.2,C.canela*.3,estagio==="faixaSuja"?"#c8b99a":"#eeeae0",{rx:2})}
 c.ferimentos=(c.ferimentos||[]).concat([g]);return g}

/* ---------- objeto na mão certa ---------- */
function noMao(c,lado,desenhar){var g=G(c["m"+ladoDe(c,lado)],"");desenhar(g);return g}

/* ---------- acabamento: contorno + luz de recorte ---------- */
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

/* ---------- criatura com a roupa da pessoa (sem gore) ---------- */
function infectado(cfg,vista,o){o=o||{};var c=criatura({skin:o.pele||["#9aa392","#7f8878"],top:cfg.top,pants:cfg.pants,shoe:cfg.shoe,alt:1,larg:cfg.larg||1,braco:1,inc:-6,olho:o.olho||"#eef2e0"},vista);
 var L=c.lado,H=_c(cfg.hair,0),hh=c.hair;
 if(cfg.cabelo!=="careca"){if(L)E("path",{d:"M-14,4q-3,-21 14,-20q13,1 14,10q-10,-5 -17,0q-5,4 -8,12z",fill:H},hh);
  else if(vista==="costas")E("circle",{cy:-1,r:14.6,fill:H},hh);else E("path",{d:"M-14,-1q-1,-16 14,-16q15,0 14,16q-5,-9 -14,-9q-9,0 -14,9z",fill:H},hh)}
 if(vista!=="costas"&&c.olhos.length){var o0=c.olhos[0];
  (vista==="frente"?[-5,5]:[8]).forEach(function(x){c.cab.insertBefore(E("ellipse",{cx:x,cy:-1,rx:3.6,ry:3.2,fill:"#3a4038",opacity:.85},null),o0)});
  c.olhos.forEach(function(e){e.setAttribute("r",2.3)});
  c.bocaZ=E("path",{d:vista==="frente"?"M-4,6q4,-1.6 8,1.2q-.6,4.4 -3.8,4.4q-3.4,0 -4.2,-5.6z":"M7,6.4q3,-.6 5,1.2q-.6,3.4 -2.4,3.4q-2,0 -2.6,-4.6z",fill:"#1a1512"},c.cab);
  c.sombraRosto=E("path",{d:vista==="frente"?"M0,-15a15,15 0 0,1 0,30z":"M-15,0a15,15 0 0,0 15,15v-30a15,15 0 0,0 -15,15z",fill:"#05070a",opacity:0},c.cab)}
 c.cfg=cfg;return c}
function semRosto(c){c.olhos.forEach(function(e){e.setAttribute("opacity",0)});if(c.bocaZ)c.bocaZ.setAttribute("opacity",0);
 if(c.lado)E("circle",{r:15,fill:"#0b0d12",opacity:.55},c.cab);return c}

/* ---------- contato e direção ---------- */
function alcancar(c,p,s,el,w,ex,dx,dy){if(w<=0){pose(c,p,ex||{});return p}pose(c,p,ex||{});var q=onde(el,c.to);p=braco(c,p,s,q.x+(dx||0),q.y+(dy||0),w);pose(c,p,ex||{});return p}
function virar(c,dir){R(c.fl,dir<0?"scale(-1 1)":"")}

/* ---------- enquadramento vertical ---------- */
var QUP={geral:{alt:.13,chao:.60},aberto:{alt:.30,chao:.60},medio:{alt:.58,topo:.17},close:{alt:1.15,topo:.17},detalhe:{alt:2.4,topo:.1}};
function quadroUP(tipo,xFoco,xTela,yCorpo){var q=QUP[tipo],PX=q.alt*VH/176,ch=q.topo!==undefined?q.topo*VH+176*PX:q.chao*VH;
 if(yCorpo)ch-=yCorpo*PX;return{ox:Math.round((xTela===undefined?VW/2:xTela)-(xFoco||0)*PX),chao:Math.round(ch),PX:+PX.toFixed(3)}}
function alvoUP(Q,x,y){var a=alvo(Q,x,y);a.y+=VH*.15;return a}

/* ---------- ELENCO FIXO (ninguém some, ninguém aparece do nada) ----------
   lista: [{nome:"KAUA", cfg:KAUA, x:1055, y:41 (sentado) ou 0, luz:"#ffb85a",
            estado:function(T){return "dorme"|"acordado"|"dePe"|"fora"}, dePe:{x:1200}, extra:function(c,t,T){} }]
   A cena tira quem ela mesma anima: elencoFixo(w,lista,{ex:["WILL"],x0:900,x1:1560}). */
function tAbs(t){return(typeof T0==="number"?T0:0)+t}
function elencoFixo(w,lista,o){o=o||{};var ex=o.ex||[],x0=o.x0===undefined?-1e9:o.x0,x1=o.x1===undefined?1e9:o.x1,P=[];
 lista.forEach(function(q,i){if(ex.indexOf(q.nome)>=0||q.x<x0-80||q.x>x1+120)return;var c=typeof gente==="function"?gente(q.cfg,"dir"):pessoa(q.cfg,"dir");w.ch.appendChild(c.r);acab(c,"d",q.luz||"#ffd9a0",1.1);
  if(q.frente)q.frente(w.ch,q.x);P.push({q:q,c:c,s:i+1})});
 ANIM.push(function(t){var T=tAbs(t);P.forEach(function(o){var q=o.q,c=o.c,e=q.estado?q.estado(T):"dorme",p,x=q.x-12,y=q.y===undefined?41:q.y,op={};
  if(e==="fora"){c.r.setAttribute("opacity",0);return}c.r.setAttribute("opacity",1);
  if(e==="dePe"){p=parado(t,o.s);x=(q.dePe&&q.dePe.x)||q.x;y=0;op={blink:piscar(t,o.s)}}
  else if(e==="acordado"){p=mix(viva(POSE.sentado,t,o.s),{hd:-2,a:[-6,-12],e:[-58,-62]},1);op={blink:piscar(t,o.s)}}
  else{p=mix(viva(POSE.sentado,t,o.s),{hd:24,to:-6,a:[-20,-10],e:[-70,-80]},1);op={open:0}}
  if(q.extra)p=q.extra(c,t,T,p)||p;pose(c,p,op);colocar(c,x,y,1)})});
 return P}

/* ---------- escolha, HUD, neblina ---------- */
function cartaoEscolha(g,x,y,num,texto,cor){var c=G(g,"translate("+x+" "+y+")"),w=560,h=150;
 Rr(c,-w/2,-h/2,w,h,"#0c0f15",{rx:22,opacity:.92,stroke:cor,"stroke-width":5});E("circle",{cx:-w/2+80,cy:0,r:48,fill:cor},c);
 txt(c,-w/2+80,17,num,52,"#0c0f15","middle",900);txt(c,40,14,texto,38,"#ffffff","middle",900);return c}
function hudSerie(dia,hora,lugar){return{l1:"DIA "+dia+" · "+hora,l2:lugar}}
function neblina(L,y,op){var ns=[];for(var i=0;i<5;i++)ns.push(E("ellipse",{cx:0,cy:y+i*40,rx:VW*.8,ry:50+i*18,fill:"#8a98b2",opacity:(op||.18)*(1-i*.12),filter:"url(#bl)"},L.fx));
 ANIM.push(function(t){ns.forEach(function(n,i){n.setAttribute("cx",VW/2+Math.sin(t*.2+i*1.9)*VW*.3+(i%2?1:-1)*t*14)})});return ns}

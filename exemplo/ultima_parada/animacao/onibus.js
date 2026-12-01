/* CENÁRIOS · ÚLTIMA PARADA EP01 — ônibus "Viação Estrela do Sertão" (fictícia) na serra, Dia 1, 03h10.
   Régua em cm (pessoa 176). Frente do ônibus = DIREITA do mundo (andar pra frente = vista "dir").
   Poltronas (4 por fileira): fileira r no x = 1150-(r-1)*95. Jéssica 2 (fil. 1) · Kauã 5 (fil. 2) · Will 9 (fil. 3) · Cida 13 (fil. 4) · Homem 40 (fil. 10).
   Cabine: degrau/porta x 1215..1320 · banco do motorista x ~1370 · painel x 1430 · para-brisa x 1480.
   Luz: interior âmbar (corredor) + azul da noite nas janelas + laranja do pisca-alerta pulsando. */

var AMBAR="#ffb85a",PISCA="#ff8a2a",FAROL="#ffe6a0",NOITE="#1b2a44",VERM_EMERG="#ff3b3b";
function fila(r){return 1150-(r-1)*95}
function pisca(t){return(t%1.0)<.5?1:0}                                   /* pisca-alerta: 1 Hz, meio segundo aceso */

/* ---------- ENQUADRAMENTO VERTICAL (personagem grande; legenda livre em y ≈ .63–.68 VH) ---------- */
var QUP={geral:{alt:.13,chao:.60},aberto:{alt:.30,chao:.60},medio:{alt:.58,topo:.17},close:{alt:1.15,topo:.17},detalhe:{alt:2.4,topo:.1}};
function quadroUP(tipo,xFoco,xTela,yCorpo){var q=QUP[tipo],PX=q.alt*VH/176,ch=q.topo!==undefined?q.topo*VH+176*PX:q.chao*VH;
 if(yCorpo)ch-=yCorpo*PX;return{ox:Math.round((xTela===undefined?VW/2:xTela)-(xFoco||0)*PX),chao:Math.round(ch),PX:+PX.toFixed(3)}}

/* ---------- POLTRONA de perfil (olhando pra direita) ---------- */
function poltrona(g,x,o){o=o||{};var p=G(g,"translate("+x+" 0)"),c=o.cor||"#5a2333",c2="#3f1823";
 Rr(p,-6,-44,10,44,"#2a2c33");Rr(p,-30,-12,50,6,"#2a2c33");                                    /* pé e trilho */
 Rr(p,-34,-56,58,14,c,{rx:6});                                                                  /* assento */
 E("path",{d:"M-36,-50L-48,-128q0,-8 8,-8h14q6,0 7,6l12,80z",fill:c},p);                          /* encosto reclinado */
 E("path",{d:"M-42,-122q0,-8 8,-8h9q6,0 7,6l2,16h-25z",fill:"#eeeae0"},p);                      /* capinha branca do encosto */
 txt(p,-30,-114,"★",7,"#c9a43c","middle",700);
 Rr(p,-14,-74,40,5,c2,{rx:2});                                                                   /* braço da poltrona */
 return p}

/* ---------- JANELA do ônibus (noite, neblina, reflexo do pisca) ---------- */
function janelaBus(g,fx,x,w,o){o=o||{};var j=G(g,"translate("+x+" 0)");
 Rr(j,-4,-186,w+8,92,"#15181e",{rx:8});var vid=Rr(j,0,-182,w,84,VG("#0b1222","#1d2c45"),{rx:6});
 E("ellipse",{cx:w*.5,cy:-110,rx:w*.7,ry:16,fill:"#6a7c9a",opacity:.28,filter:"url(#bl)"},j);        /* neblina lá fora */
 E("path",{d:"M"+(w*.15)+",-180l"+(w*.25)+",0l-"+(w*.3)+",80h-"+(w*.12)+"z",fill:"#fff",opacity:.05},j);
 var cort=G(j,"");for(var i=0;i<6;i++)Rr(cort,o.cortDir?w-6-i*5:i*5,-184,5,o.cortH||70,i%2?"#7a2a3a":"#8e3446",{rx:2});   /* cortininha */
 var pl=Rr(j,0,-182,w,84,PISCA,{opacity:0,rx:6,style:"mix-blend-mode:screen"});
 ANIM.push(function(t){pl.setAttribute("opacity",pisca(t+(o.fase||0))*.22)});return{g:j,cortina:cort}}

/* ---------- INTERIOR (corte lateral) ---------- */
function setOnibus(L,o){var w=mundo(L,o),b=w.bg,m=w.m,fx=w.fx,x0=o.x0===undefined?-200:o.x0,x1=o.x1===undefined?1560:o.x1;
 Rr(b,-4000,-3000,9000,6000,"#07090e");
 Rr(m,x0,-250,x1-x0,250,"#232733");Rr(m,x0,-250,x1-x0,40,"#191c24");                               /* parede + teto */
 Rr(m,x0,-212,x1-x0,16,"#2e323d");Rr(m,x0,-198,x1-x0,4,"#4a4f5c");                                /* bagageiro */
 for(var r=1;r<=11;r++){var xr=fila(r);if(xr<x0-80||xr>x1+80)continue;
  if(xr<1200)janelaBus(m,fx,xr-62,84,{fase:r*.0,cortH:r===2?40:70});
  Rr(m,xr-16,-208,22,9,"#1d2028",{rx:2});txt(m,xr-5,-201,String(r*4-3).padStart(2,"0")+"·"+String(r*4).padStart(2,"0"),5.5,AMBAR,"middle",700)}
 Rr(m,x0,-4,x1-x0,8,"#1a1c22");                                                                     /* piso */
 var led=Rr(m,x0,-3,x1-x0,2.4,AMBAR,{opacity:.9});brilho(fx,(x0+x1)/2,0,(x1-x0)*.6,AMBAR,.12);
 for(r=1;r<=11;r++){xr=fila(r);if(xr>x0-80&&xr<x1+80)brilho(fx,xr,-206,90,AMBAR,.18)}
 var cab=cabine(m,fx,1215);
 var ps={};for(r=1;r<=11;r++){xr=fila(r);if(xr>x0-80&&xr<x1+80)ps[r]=poltrona(w.ch,xr,{})}
 var pax=passageiros(w,x0,x1,o.ex||[]);
 return Object.assign(w,{poltronas:ps,cab:cab,led:led,pax:pax})}

/* ---------- PASSAGEIROS FIXOS (continuidade): TODO plano dentro do ônibus mostra cada um no lugar dele,
   no estado certo pela hora do episódio (T0 = início do plano no áudio, posto pelo seq). A cena só desenha
   quem ela anima de perto e passa o nome em o.ex (ex.: {ex:["WILL"]}).
   Fileiras: 1 Jéssica (poltrona 2) · 2 Kauã (5) · 3 Will (9) · 4 Dona Cida (13) · 10 Homem da poltrona 40. ---------- */
var ASSENTO={JESSICA:1,KAUA:2,WILL:3,CIDA:4,HOMEM40:10};
var EV={willLevanta:27.78,jessicaAcorda:58.14,jessicaDePe:62.6,tosse:53.4};      /* eventos do EP01 (s do áudio) */
function tAbs(t){return(typeof T0==="number"?T0:0)+t}
function passageiros(w,x0,x1,ex){var P=[],cfgs={JESSICA:JESSICA,KAUA:KAUA,WILL:WILL_UP,CIDA:CIDA,HOMEM40:HOMEM40};
 Object.keys(ASSENTO).forEach(function(n,i){if(ex.indexOf(n)>=0)return;var x=fila(ASSENTO[n]);if(x<x0-80||x>x1+120)return;
  var c=gente(cfgs[n],"dir");w.ch.appendChild(c.r);acab(c,"d",n==="HOMEM40"?VERM_EMERG:AMBAR,1.1);var pf=poltronaFrente(w.ch,x);P.push({n:n,c:c,x:x,pf:pf,s:i+1})});
 ANIM.push(function(t){var T=tAbs(t);P.forEach(function(q){var c=q.c,p,ex2={},x=q.x-12,y=41,vis=1,dorme={hd:24,to:-6,a:[-20,-10],e:[-70,-80]};
  if(q.n==="WILL"){if(T>=EV.willLevanta)vis=0;p=mix(viva(POSE.sentado,t,2),{hd:-2,a:[-6,-12],e:[-58,-62]},1);ex2={blink:piscar(t,2)}}
  else if(q.n==="JESSICA"){if(T<EV.jessicaAcorda){p=mix(viva(POSE.sentado,t,3),{hd:22,to:8,a:[-20,-10],e:[-70,-80]},1);ex2={open:0}}
   else{p=parado(t,3);p.to=6;p.hd=-6;x=1200;y=0;ex2={blink:piscar(t,3)}}}
  else if(q.n==="KAUA"){p=mix(viva(POSE.sentado,t,1),{hd:30,to:-6,a:[-20,-5],e:[-60,-90]},1);ex2={open:0};if(c.led)c.led.setAttribute("opacity",(t*2.3%1)<.45?1:.2)}
  else if(q.n==="CIDA"){p=mix(viva(POSE.sentado,t,4),dorme,1);ex2={open:0}}
  else{var tos=T>=EV.tosse?Math.max(0,Math.sin(t*9))*(.6+.4*Math.sin(t*2.1)):0;p=mix(viva(POSE.sentado,t,5),{to:12+tos*12,hd:16+tos*8},1);if(T>=EV.tosse)p=braco(c,p,1,20,-62,1);ex2={open:T>=EV.tosse?.3:0}}
  c.r.setAttribute("opacity",vis);pose(c,p,ex2);colocar(c,x,y,1);if(q.n==="KAUA")boca(c,"o")})});
 return P}

/* poltrona na frente do personagem sentado (para ele "entrar" nela): */
function poltronaFrente(g,x){var p=G(g,"translate("+x+" 0)"),c="#5a2333";Rr(p,-34,-56,58,14,c,{rx:6});Rr(p,-14,-74,40,5,"#3f1823",{rx:2});return p}

/* ---------- CABINE: degrau, porta sanfonada, banco do motorista, painel, para-brisa ---------- */
function cabine(m,fx,x){var c=G(m,"");
 Rr(c,x,-4,105,30,"#14161b");E("path",{d:"M"+x+",0h40v18h35v18h30",fill:"none",stroke:"#3a3e48","stroke-width":3},c);   /* degraus descendo */
 Rr(c,x+100,-238,4,238,"#5a606c");                                                                    /* corrimão */
 var porta=G(c,"translate("+(x+20)+" 0)");                                                             /* porta sanfonada (no corte, à frente do degrau) */
 /* vão da porta ABERTA: neblina lá fora iluminada pelo farol; as duas folhas dobradas no canto */
 Rr(porta,0,-230,76,226,VG("#26344c","#4a5568"));E("ellipse",{cx:38,cy:-40,rx:60,ry:40,fill:"#9aa8c0",opacity:.35,filter:"url(#bl)"},porta);
 brilho(fx,x+58,-120,110,"#9fb4d8",.25);
 var folhas=[];for(var i=0;i<2;i++)folhas.push(Rr(porta,i*7,-230,7,226,"#1d2430",{stroke:"#3a4250","stroke-width":2,rx:2}));
 /* banco do motorista vazio */
 var bm=G(c,"translate("+(x+165)+" 0)");Rr(bm,-6,-48,10,48,"#2a2c33");Rr(bm,-34,-60,60,16,"#4a5262",{rx:6});
 E("path",{d:"M-36,-54L-46,-140q0,-8 8,-8h14q6,0 7,6l10,88z",fill:"#454d5c",stroke:"#0b0d12","stroke-width":2.5},bm);E("path",{d:"M-30,-130l6,70",stroke:"#5a6374","stroke-width":3},bm);
 var cinto=E("path",{d:"M-30,-136q20,40 6,80",fill:"none",stroke:"#8a8f99","stroke-width":4},bm);
 /* painel + volante */
 var pn=G(c,"translate("+(x+215)+" 0)");E("path",{d:"M0,-110h55v110h-55z",fill:"#1a1d24"},pn);E("path",{d:"M-10,-118h70l8,10h-80z",fill:"#262a33"},pn);
 var vol=G(pn,"translate(-6 -112) rotate(-60)");E("ellipse",{rx:22,ry:6,fill:"none",stroke:"#3a3e48","stroke-width":5},vol);Rr(pn,-8,-112,4,40,"#2a2e36");
 var rad=Rr(pn,30,-102,22,8,"#0e1a12",{rx:1});var radL=Rr(pn,31,-100,6,4,"#7aff9a",{opacity:.6});
 var rel=txt(pn,12,-92,"03:10",6,"#ff5a3a","middle",700,"monospace",0);
 /* para-brisa com farol na neblina */
 var pb=G(c,"translate("+(x+265)+" 0)");E("path",{d:"M0,-236h30v236h-30z",fill:"#10151f"},pb);E("path",{d:"M2,-230l26,0l0,110l-26,0z",fill:VG("#0e1626","#3a3a2a")},pb);
 brilho(fx,x+300,-150,200,FAROL,.35);
 var pl=Rr(c,x,-238,300,238,PISCA,{opacity:0,style:"mix-blend-mode:screen"});ANIM.push(function(t){pl.setAttribute("opacity",pisca(t)*.08)});
 return{g:c,cinto:cinto,folhas:folhas,radioLuz:radL,relogio:rel,volante:vol,x:x}}

/* ---------- EXTERIOR: estrada da serra de madrugada ---------- */
function setEstrada(L,o){var w=mundo(L,o),b=w.bg,m=w.m,fx=w.fx,fg=w.fg;
 ceu(b,-3200,3200,["#04060c","#1a2236"]);
 E("path",{d:"M-3000,-260L-2200,-900L-1500,-520L-800,-1100L-100,-600L600,-1000L1400,-560L2200,-980L3200,-500V0H-3000z",fill:"#0c111c"},b);   /* serra */
 E("path",{d:"M-3000,-120L-2000,-520L-1200,-300L-400,-640L400,-340L1200,-600L2000,-280L3200,-560V0H-3000z",fill:"#111827"},b);
 for(var i=0;i<34;i++)pinheiro(b,-2600+i*170+rnd(i)*80,240+rnd(i+3)*200,"#0d1420");
 Rr(m,-4000,-30,9000,30,"#2a2d33");Rr(m,-4000,0,9000,400,"#1a1c21");                               /* asfalto (pista ao fundo) + chão */
 for(i=0;i<40;i++)Rr(m,-3000+i*220,-17,110,4,"#d9d2b0",{opacity:.55});                              /* faixa da pista */
 Rr(m,-4000,-2,9000,4,"#e9e4d0",{opacity:.6});                                                     /* linha do acostamento */
 var mato=G(fg,"");for(i=0;i<160;i++){var x=-2500+i*34+rnd(i)*20,h=40+rnd(i+7)*70;E("path",{d:"M"+x+",30q"+(rnd(i)*14-7)+","+(-h*.6)+" "+(rnd(i+2)*20-10)+","+(-h)+"q4,"+h*.5+" 8,"+h,fill:i%3?"#1a2a1c":"#22331f"},mato)}
 placaVerde(m,o.placaX===undefined?1900:o.placaX);
 var bus=o.semBus?null:onibusFora(m,fx,o.busX===undefined?0:o.busX,o);
 return Object.assign(w,{bus:bus})}

function placaVerde(g,x){var p=G(g,"translate("+x+" 0)");Rr(p,-3,-300,6,300,"#6a707a");Rr(p,-110,-410,220,110,"#1f6a3a",{rx:8,stroke:"#e9efe9","stroke-width":4});
 txt(p,0,-370,"SERRA",30,"#f2f2f2","middle",800);txt(p,0,-330,"CURVAS · 12 km",20,"#f2f2f2","middle",700);return p}

/* ônibus visto de fora (lado direito, frente pra direita): 1400 x 360 cm */
function onibusFora(g,fx,x,o){o=o||{};var b=G(g,"translate("+x+" 0)"),c="#e9e4d8";
 E("path",{d:"M0,-30h1400q30,0 30,-30v-290q0,-30 -40,-40h-1360q-30,0 -30,30z",fill:c},b);
 Rr(b,0,-150,1430,26,"#d2661e");Rr(b,0,-118,1430,8,"#2f5fa8");                                     /* faixas */
 txt(b,700,-80,"ESTRELA DO SERTÃO",44,"#2f5fa8","middle",900);
 for(var i=0;i<11;i++){var wx=60+i*112;Rr(b,wx,-330,100,120,"#0d1626",{rx:8});
  var al=Rr(b,wx+4,-326,92,112,AMBAR,{opacity:.12+rnd(i)*.08,rx:6})}
 Rr(b,1260,-330,140,280,"#101826",{rx:10});                                                        /* porta da frente (lado direito) */
 Rr(b,1270,-320,56,200,"#1b2a44",{rx:4});Rr(b,1332,-320,56,200,"#1b2a44",{rx:4});
 if(o.portaAberta!==false)Rr(b,1268,-322,124,272,"#2a1e10",{rx:6,opacity:.9}),brilho(fx,x+1330,-180,220,AMBAR,.25);
 Rr(b,1395,-360,35,300,"#141c2a",{rx:10});                                                         /* para-brisa (frente) */
 [[230,0],[1120,0]].forEach(function(r){E("circle",{cx:r[0],cy:-30,r:52,fill:"#121317"},b);E("circle",{cx:r[0],cy:-30,r:24,fill:"#5a5e66"},b)});
 /* faróis + cone na neblina, pisca-alerta nos cantos */
 E("ellipse",{cx:1425,cy:-75,rx:8,ry:14,fill:"#fff6d8"},b);
 var cn=E("polygon",{points:(x+1430)+",-90 "+(x+2600)+",-300 "+(x+2600)+",40",fill:FAROL,opacity:.16,style:"mix-blend-mode:screen",filter:"url(#bs)"},fx);
 brilho(fx,x+1430,-80,160,FAROL,.6);
 var pk=[[1420,-120],[10,-120],[1420,-370]].map(function(p){var e=E("rect",{x:p[0]-8,y:p[1]-10,width:16,height:20,rx:4,fill:"#7a3a10"},b),gl=brilho(fx,x+p[0],p[1],120,PISCA,.0);return[e,gl]});
 ANIM.push(function(t){var on=pisca(t);pk.forEach(function(q){q[0].setAttribute("fill",on?"#ffb04a":"#7a3a10");q[1].setAttribute("opacity",on?.85:0)})});
 return{g:b,cone:cn}}

/* neblina rolando (em px da tela, camada fx/tela) */
function neblinaUP(L,y,op){var ns=[];for(var i=0;i<5;i++)ns.push(E("ellipse",{cx:0,cy:y+i*40,rx:VW*.8,ry:50+i*18,fill:"#8a98b2",opacity:(op||.18)*(1-i*.12),filter:"url(#bl)"},L.fx));
 ANIM.push(function(t){ns.forEach(function(n,i){n.setAttribute("cx",VW/2+Math.sin(t*.2+i*1.9)*VW*.3+(i%2?1:-1)*t*14)})});return ns}

/* ---------- INSERTOS (px da tela) ---------- */
function insFundo(L,cor){Rr(L.bg,-200,-200,VW+400,VH+400,cor||"#0a0c11")}
function cartaoUP(g,x,y,num,texto,cor){var c=G(g,"translate("+x+" "+y+")"),w=560,h=150;
 Rr(c,-w/2,-h/2,w,h,"#0c0f15",{rx:22,opacity:.92,stroke:cor,"stroke-width":5});E("circle",{cx:-w/2+80,cy:0,r:48,fill:cor},c);
 txt(c,-w/2+80,17,num,52,"#0c0f15","middle",900);txt(c,40,14,texto,38,"#ffffff","middle",900);return c}
function hudUP(hora,lugar){return{l1:"DIA 1 · "+hora,l2:lugar||"SERRA"}}
/* câmera mirando um ponto que fica a ~35% da altura (rosto acima da faixa da legenda, que fica em .63–.68) */
function alvoUP(Q,x,y){var a=alvo(Q,x,y);a.y+=VH*.15;return a}

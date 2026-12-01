/* MINICENA · TERROR (7 s) · quarto à noite. Tema: terror. Precisa do elenco_exemplo.js (HEROI).
   Batidas: 0–2,6 entra andando com a lanterna (câmera acompanha devagar) · 2,6 para e aponta a luz pro armário
   3,2–4,1 a porta do armário abre sozinha (rangido) · 4,1 olhos aparecem + push rápido + tremor · 4,4 recua com medo. */
var Q=enquadrar("aberto",520,VW*.42),A=alvo(Q,820,-120),s,P,feixeL,olhosG;   /* A = ponto entre o herói e o armário */
var CENA={dur:DUR,luz:"lanterna",legenda:LEG,
 cam:CAM.keys([[0,1,-60,0],[2.6,1.03,10,0],[4.05,1.06,40,0],[4.4,1.3,A.x,A.y],[7,1.36,A.x+10,A.y]]),
 tremor:[[4.15,.5,9]]};
function montar(L){s=setQuarto(L,Object.assign({},Q,{hora:"noite"}));
 P=pessoa(HEROI,"dir");s.ch.appendChild(P.r);OBJ.lanterna(P);
 feixeL=E("polygon",{fill:"#ffe9a8",opacity:.16,style:"mix-blend-mode:screen"},s.fx);
 olhosG=G(s.w.m,"translate(957 -150)");brilho(olhosG,0,0,30,"#cfe9b0",.4);[-6,6].forEach(function(x){E("ellipse",{cx:x,cy:0,rx:3.4,ry:2.4,fill:"#f4f1e6"},olhosG)})}
function quadro(t){
 var c=caminho(t,.2,2.6,140,560,1),p=c.p;
 if(!c.anda){p=mix(parado(t,1),POSE.lanterna,k01(t,2.6,3.0));                 /* ergue a lanterna em fases, não de uma vez */
  p=mix(p,POSE.medo,k01(t,4.25,4.6));p.a[1]+=tremer(t,k01(t,4.3,4.6)*2)}
 var x=c.x-40*k01(t,4.3,4.9);                                                      /* meio passo para trás */
 pose(P,p,{blink:piscar(t,1),px:2});colocar(P,x,0,1);boca(P,t>4.3?"o":"reta");
 /* feixe sai da mão (onde) e mira o armário */
 var m=onde(P.m1,s.fx),ax=950,ay=-120+Math.sin(t*3)*6;feixeL.setAttribute("points",m.x+","+(m.y+6)+" "+ax+","+(ay-70)+" "+ax+","+(ay+70));feixeL.setAttribute("opacity",c.anda?.08:.16*piscaLuz(t,[3.6]));
 s.fresta.setAttribute("width",6+30*k01(t,3.2,4.1));                               /* a porta do armário abre */
 olhosG.setAttribute("opacity",t>4.05&&!piscar(t,.4)?1:0);
 s.abajur.setAttribute("opacity",.45*piscaLuz(t,[1.2,3.5,3.62,4.1]))}

/* MINICENA · FINANÇAS (7 s) · escritório claro. Tema: financas. Precisa do elenco_exemplo.js (EXECUTIVO).
   Batidas: 0–2,2 entra andando · 2,4 aponta o monitor (braço por IK, em fases) · 2,6–4,6 o gráfico sobe na tela
   3,3 câmera empurra até o monitor · 5,0 comemora e sorri. */
var Q=enquadrar("aberto",300,VW*.42),A=alvo(Q,370,-105),s,P,linha,ponto,len;   /* A = entre a pessoa e o monitor */
var CENA={dur:DUR,legenda:LEG,
 cam:CAM.keys([[0,1,-30,0],[2.4,1.02,0,0],[3.3,1.02,0,0],[4.4,1.7,A.x,A.y],[5.6,1.7,A.x,A.y],[7,1.25,A.x*.5,A.y*.5]])};
function montar(L){s=setEscritorio(L,Object.assign({},Q,{hora:"dia"}));
 P=pessoa(EXECUTIVO,"dir");s.ch.appendChild(P.r);
 var t=s.monitor,g=t.cont,w=t.w,h=t.h;for(var i=1;i<4;i++)Rr(g,3,h*i/4,w-6,.4,"#2a3a55");
 var pts=[[4,28],[12,24],[20,26],[28,18],[36,15],[44,9],[52,4]];linha=E("path",{d:"M"+pts.map(function(p){return p.join(",")}).join("L"),fill:"none",stroke:TM.ok,"stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"},g);
 len=linha.getTotalLength();linha.setAttribute("stroke-dasharray",len);ponto=E("circle",{r:1.6,fill:TM.ok},g);txt(g,4,7,"+38%",5,TM.ok,"start",800)}
function quadro(t){
 var c=caminho(t,.2,2.2,40,260,2),p=c.p;
 if(!c.anda){var aponta=k01(t,2.3,2.7)*(1-k01(t,4.7,5.0));p=parado(t,2);braco(P,p,1,46,-34,aponta);   /* a mão vai até a tela */
  p=mix(p,POSE.comemorar,k01(t,5.0,5.35));p.dy=(p.dy||0)-4*bp(t,5.2,.2,.15)}
 pose(P,p,{blink:piscar(t,2),px:t>2.3?2:0});colocar(P,c.x,0,1);boca(P,t>4.6?"sorri":"reta");
 var k=ease((t-2.6)/2);linha.setAttribute("stroke-dashoffset",len*(1-k));var q=linha.getPointAtLength(len*k);ponto.setAttribute("cx",q.x);ponto.setAttribute("cy",q.y)}

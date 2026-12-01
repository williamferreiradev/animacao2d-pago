/* p37 · os dois cartões lado a lado pulsando + COMENTA 1 OU 2; o Will no degrau ao fundo; pisca-alerta batendo */
var Q=quadroUP("medio",1240,VW*.5),A=alvoUP(Q,1260,-120),s,Wl,c1,c2,cm;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.respira(.5),hud:hudUP("03:12")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:900,x1:1560}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"d","#9fb4d8",1.3);
 Rr(L.tela,0,0,VW,VH,"#000",{opacity:.4});c1=cartaoUP(L.tela,VW/2,VH*.2,"1","DESCER E AJUDAR",PISCA);c2=cartaoUP(L.tela,VW/2,VH*.34,"2","FECHAR A PORTA","#3fa9ff");
 cm=txt(L.tela,VW/2,VH*.48,"COMENTA 1 OU 2",52,"#FFD23F","middle",900)}
function quadro(t){var p=parado(t,1);p.hd=-6;pose(Wl,p,{blink:piscar(t,1)});colocar(Wl,1240,0,1);var a=1+Math.sin(t*5)*.035,b=1+Math.sin(t*5+Math.PI)*.035;
 R(c1,"translate("+VW/2+" "+VH*.2+") scale("+a+")");R(c2,"translate("+VW/2+" "+VH*.34+") scale("+b+")");cm.setAttribute("opacity",.75+.25*Math.sin(t*6))}

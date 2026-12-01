/* p27 · medio: a Jéssica (poltrona 2, junto da escada) abre os olhos e se endireita; o Will de pé no degrau, à direita */
var Q=quadroUP("medio",1170,VW*.42,41),A=alvoUP(Q,1175,-110),s,J,Wl;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x-20,A.y],[DUR,1.08,A.x,A.y]]),hud:hudUP("03:12")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL","JESSICA"],x0:900,x1:1560}));J=gente(JESSICA,"dir");Wl=gente(WILL_UP,"dir");
 s.ch.appendChild(J.r);s.ch.appendChild(Wl.r);acab(J,"d",AMBAR,1.2);acab(Wl,"d",FAROL,1.2)}
function quadro(t){var k=k01(t,.9,1.6),k2=k01(t,1.5,2.4);
 var pj=mix(viva(POSE.sentado,t,2),{to:lerp(10,-2,k2),hd:lerp(22,-4,k)},1);pose(J,pj,{open:t<.9?0:lerp(.2,1,k01(t,.9,1.1)),blink:t>1.4&&piscar(t,2),px:lerp(0,1.5,k2)});colocar(J,fila(1)+8,41,1);
 var pw=parado(t,1);pw.hd=-4;pose(Wl,pw,{blink:piscar(t,1)});colocar(Wl,1240,0,1)}

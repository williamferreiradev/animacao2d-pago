/* p28 · medio: a mão da Jéssica vai até o antebraço do Will e aperta (IK); o Will leva um susto e olha */
var Q=quadroUP("medio",1205,VW*.5),A=alvoUP(Q,1215,-95),s,Wl,J;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[.55,1.04,A.x,A.y],[.65,1.1,A.x+8,A.y-6],[DUR,1.12,A.x+8,A.y-6]]),tremor:[[.6,.3,6]],hud:hudUP("03:12")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL","JESSICA"],x0:900,x1:1560}));J=gente(JESSICA,"dir");Wl=gente(WILL_UP,"dir");
 s.ch.appendChild(J.r);s.ch.appendChild(Wl.r);acab(J,"d",AMBAR,1.2);acab(Wl,"d",FAROL,1.2)}
function quadro(t){var k=k01(t,.05,.6),sus=k01(t,.6,.78);
 var pw=parado(t,1);pw.hd=lerp(-4,10,sus);pw.to=lerp(0,-4,sus);pw.dy=-2*bp(t,.6,.1,.08);pw.a=[pw.a[0],lerp(pw.a[1],-12,sus)];
 pose(Wl,pw,{blink:false,open:lerp(1,1.35,sus),px:lerp(0,-2,sus)});colocar(Wl,1240,0,1);boca(Wl,sus>.5?"o":"reta");
 var pj=mix(viva(POSE.sentado,t,2),{to:lerp(-2,14,k),hd:-6},1);colocar(J,fila(1)+8,41,1);alcancar(J,pj,1,Wl.e1,k,{blink:piscar(t,2),px:2},0,16)}

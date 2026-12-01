/* p29 · close: a Jéssica se ergue segurando o braço dele e cochicha perto do ouvido; olha pro fundo */
var Q=quadroUP("close",1215,VW*.5),A=alvoUP(Q,1222,-150),s,Wl,J;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[DUR,1.06,A.x+6,A.y]]),hud:hudUP("03:12")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL","JESSICA"],x0:900,x1:1560}));J=gente(JESSICA,"dir");Wl=gente(WILL_UP,"dir");
 s.ch.appendChild(J.r);s.ch.appendChild(Wl.r);acab(J,"d",AMBAR,1.4);acab(Wl,"d",FAROL,1.4)}
function quadro(t){var k=k01(t,0,.5);
 var pw=parado(t,1);pw.hd=12;pw.to=-3;pose(Wl,pw,{open:1.25,px:-2});colocar(Wl,1240,0,1);
 var pj=parado(t,2);pj.to=lerp(4,16,k);pj.hd=lerp(0,-14,k);pj.dy=lerp(10,0,k);colocar(J,1200,0,1);
 alcancar(J,pj,1,Wl.e1,1,{blink:piscar(t,2),px:-1},0,16);boca(J,(t>.4&&Math.sin(t*22)>0)?"o":"reta")}

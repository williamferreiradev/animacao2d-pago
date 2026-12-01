/* p19 · medio: o Will no alto da escada, mão no corrimão, a outra em concha perto da boca, sussurrando pra fora */
var Q=quadroUP("medio",1250,VW*.45),A=alvoUP(Q,1255,-120),s,Wl;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[DUR,1.06,A.x+10,A.y]]),hud:hudUP("03:11")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:950,x1:1560}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"d","#9fb4d8",1.3)}
function quadro(t){var k=k01(t,.1,.6),p=parado(t,1);p.to=lerp(0,8,k);p.hd=-4;
 p=braco(Wl,p,1,48,-20,k);p=braco(Wl,p,-1,14,-66,k);pose(Wl,p,{blink:piscar(t,1)});colocar(Wl,1240,0,1);boca(Wl,(t>.6&&Math.sin(t*14)>0)?"o":"reta")}

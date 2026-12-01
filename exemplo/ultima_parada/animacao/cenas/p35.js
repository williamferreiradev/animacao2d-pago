/* p35 · o Will no alto da escada olhando a neblina lá fora + cartão 1 DESCER E AJUDAR (entra pulando) */
var Q=quadroUP("medio",1240,VW*.42),A=alvoUP(Q,1260,-120),s,Wl,c1;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[DUR,1.08,A.x+20,A.y]]),hud:hudUP("03:12")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:900,x1:1560}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"d","#9fb4d8",1.3);
 Rr(L.tela,0,0,VW,VH,"#000",{opacity:.25});c1=cartaoUP(L.tela,VW/2,VH*.26,"1","DESCER E AJUDAR",PISCA)}
function quadro(t){var p=parado(t,1);p.hd=-6;p.to=4;p=braco(Wl,p,1,48,-20,1);pose(Wl,p,{blink:piscar(t,1)});colocar(Wl,1240,0,1);
 var k=easeBack(clamp((t-.05)/.35,0,1));R(c1,"translate("+VW/2+" "+VH*.26+") scale("+Math.max(.01,k)*(1+Math.sin(t*4)*.02)+")")}

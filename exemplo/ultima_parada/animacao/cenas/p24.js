/* p24 · medio: o Will (alto da escada) vira a cabeça e depois o corpo pra dentro do ônibus, pro fundo */
var Q=quadroUP("medio",1240,VW*.5),A=alvoUP(Q,1240,-120),s,Wl;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[DUR,1.05,A.x-10,A.y]]),hud:hudUP("03:11")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:950,x1:1560}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"d","#9fb4d8",1.3)}
function quadro(t){var vira=t>.6,p=parado(t,1);virar(Wl,vira?-1:1);p.hd=vira?lerp(-10,-2,k01(t,.6,1)):lerp(-4,14,k01(t,.05,.5));p.to=vira?-2:lerp(0,-6,k01(t,.05,.5));
 pose(Wl,p,{open:vira?1.2:1,blink:!vira&&piscar(t,1),px:vira?1:0});colocar(Wl,1240,0,1)}

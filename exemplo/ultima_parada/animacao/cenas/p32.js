/* p32 · medio: o Will olha pro fundo e depois pra porta (cabeça e corpo em fases); a Jéssica de pé atrás ainda segura o braço dele */
var Q=quadroUP("medio",1222,VW*.5),A=alvoUP(Q,1222,-120),s,Wl,J;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.02,A.x,A.y],[DUR,1.08,A.x+10,A.y]]),hud:hudUP("03:12")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL","JESSICA"],x0:900,x1:1560}));J=gente(JESSICA,"dir");Wl=gente(WILL_UP,"dir");
 s.ch.appendChild(J.r);s.ch.appendChild(Wl.r);acab(J,"d",AMBAR,1.3);acab(Wl,"d","#9fb4d8",1.3)}
function quadro(t){var fundo=t<1.3,p=parado(t,1);virar(Wl,fundo?-1:1);p.hd=fundo?lerp(4,-2,k01(t,0,.5)):lerp(6,-4,k01(t,1.3,1.8));
 pose(Wl,p,{open:1.15,blink:t>2&&piscar(t,1)});colocar(Wl,1240,0,1);
 var pj=parado(t,2);pj.to=10;pj.hd=fundo?-6:-10;colocar(J,1200,0,1);alcancar(J,pj,1,Wl.e1,1,{blink:piscar(t,2),px:fundo?-1:2},0,16)}

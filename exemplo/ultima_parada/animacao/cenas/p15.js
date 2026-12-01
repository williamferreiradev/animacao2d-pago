/* p15 · close: o Will se inclina sobre o painel, olhos apertados; o farol reflete nos óculos */
var Q=quadroUP("close",1335,VW*.4),A=alvoUP(Q,1350,-150),s,Wl,rf;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x-10,A.y],[DUR,1.1,A.x+10,A.y]]),hud:hudUP("03:11")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:1000,x1:1600}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"d",FAROL,1.4);
 brilho(s.fx,1430,-150,140,FAROL,.45);rf=E("rect",{x:3.5,y:-5.5,width:8.5,height:6.5,fill:FAROL,opacity:0},Wl.cab)}
function quadro(t){var k=k01(t,0,.9),p=parado(t,1);p.to=lerp(2,16,k);p.hd=lerp(0,-8,k);p=braco(Wl,p,1,34,-12,k);
 pose(Wl,p,{open:lerp(1,.55,k01(t,.8,1.4)),blink:t<.7&&piscar(t,1)});colocar(Wl,1335,0,1);rf.setAttribute("opacity",.25+.1*Math.sin(t*3))}

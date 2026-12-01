/* p09 · close: o Will franze a testa e inclina a cabeça pra ouvir o rádio; luz âmbar; reflexo nos óculos */
var Q=quadroUP("close",fila(3)-4,VW*.42,41),A=alvoUP(Q,fila(3)+6,-128),s,Wl,rf;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[DUR,1.12,A.x+10,A.y]]),hud:hudUP("03:10")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:fila(4)-60,x1:fila(2)+60}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"d",AMBAR,1.1);
 rf=E("rect",{x:4,y:-5,width:7,height:5,fill:"#7aff9a",opacity:0},Wl.cab);poltronaFrente(s.ch,fila(3))}
function quadro(t){var k=k01(t,.4,1.2),k2=k01(t,2.4,3.2);var p=viva(POSE.sentado,t,2);p.a=[-6,-12];p.e=[-58,-62];
 p.hd=lerp(-2,9,k)-lerp(0,6,k2);p.to=lerp(0,7,k);pose(Wl,p,{open:lerp(1,.62,k),px:lerp(0,2,k)});colocar(Wl,fila(3)-12,41,1);rf.setAttribute("opacity",.15+.1*Math.sin(t*20))}

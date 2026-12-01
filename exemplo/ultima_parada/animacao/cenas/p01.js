/* p01 · close: o olho do Will abre de repente; reflexo laranja do pisca-alerta na janela e no rosto */
var Q=quadroUP("close",fila(3)-4,VW*.42,41),A=alvoUP(Q,fila(3)+6,-128),s,Wl,pl;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x-10,A.y],[.5,1.0,A.x-10,A.y],[.62,1.06,A.x,A.y],[DUR,1.09,A.x+4,A.y]]),tremor:[[.55,.25,4]]};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:fila(4)-60,x1:fila(2)+60}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"e",AMBAR,1.1);
 poltronaFrente(s.ch,fila(3));pl=brilho(s.fx,fila(3)-20,-140,70,PISCA,0)}
function quadro(t){var p=viva(POSE.sentado,t,2);p.a=[-6,-12];p.e=[-58,-62];p.hd=lerp(16,-4,k01(t,.5,.7));p.to=lerp(-4,0,k01(t,.5,.8));
 var ab=t<.5?.12:lerp(.3,1.3,k01(t,.5,.62));pose(Wl,p,{open:ab,px:lerp(0,-1.5,k01(t,.7,1.1))});colocar(Wl,fila(3)-12,41,1);pl.setAttribute("opacity",pisca(t)*.55)}

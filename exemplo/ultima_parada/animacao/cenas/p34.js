/* p34 · close CORTE SECO: o rosto do Tonho vira devagar pra luz do farol (esquerda); olho leitoso; tremor + grave */
var Q=quadroUP("close",0,VW*.5),A=alvoUP(Q,0,-150),s,T1,T2,gl;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[.7,1.03,A.x,A.y],[DUR,1.14,A.x-6,A.y-8]]),tremor:[[.72,.45,9]],hud:hudUP("03:12")};
function montar(L){s=setEstrada(L,Object.assign({},Q,{semBus:true,placaX:-900}));brilho(s.fx,-260,-150,300,FAROL,.5);
 T1=infectado(TONHO,"dir");T2=infectado(TONHO,"frente");s.ch.appendChild(T1.r);s.ch.appendChild(T2.r);acab(T1,"e",FAROL,1.6);acab(T2,"e",FAROL,1.6);
 gl=[];T2.olhos.forEach(function(o){gl.push(brilho(T2.cab,+o.getAttribute("cx"),-1,7,"#eef2e0",0))});neblinaUP(L,VH*.3,.12)}
function quadro(t){var v=t>.7,p=parado(t,4);p.to=5;p.a=[6,-6];p.e=[-4,-4];
 T1.r.setAttribute("opacity",v?0:1);T2.r.setAttribute("opacity",v?1:0);
 p.hd=v?lerp(-10,-16,k01(t,.7,1.4))+Math.sin(t*6)*1.2:14;pose(v?T2:T1,p,{});colocar(T1,0,0,1);colocar(T2,0,0,1);
 T2.sombraRosto.setAttribute("opacity",.55);gl.forEach(function(g){g.setAttribute("opacity",v?.5+.2*Math.sin(t*9):0)})}

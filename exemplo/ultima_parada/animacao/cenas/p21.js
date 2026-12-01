/* p21 · medio: o Tonho (de costas) balança o corpo de um lado pro outro, braços moles */
var Q=quadroUP("medio",0,VW*.5),s,T;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.04,0,0],[DUR,1.1,0,-10]]),hud:hudUP("03:11")};
function montar(L){s=setEstrada(L,Object.assign({},Q,{semBus:true,placaX:-700}));brilho(s.fx,0,-120,260,FAROL,.4);
 T=infectado(TONHO,"costas");s.ch.appendChild(T.r);acab(T,"d",FAROL,1.6);neblinaUP(L,VH*.45,.16)}
function quadro(t){var b=Math.sin(t*2.6),p={to:b*7,hd:14-b*6,a:[b*10+3,b*10-3],e:[-4,-4],h:[3,-3],k:[2,2]};pose(T,p,{});colocar(T,b*4,0,1)}

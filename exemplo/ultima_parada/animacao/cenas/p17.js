/* p17 · medio: o Tonho de costas, ombros caídos, camisa azul da viação; neblina passando (visto da porta do ônibus) */
var Q=quadroUP("medio",0,VW*.5),s,T;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.35),hud:hudUP("03:11")};
function montar(L){s=setEstrada(L,Object.assign({},Q,{semBus:true,placaX:-700}));brilho(s.fx,0,-120,260,FAROL,.4);
 T=infectado(TONHO,"costas");s.ch.appendChild(T.r);acab(T,"d",FAROL,1.6);neblinaUP(L,VH*.4,.16);neblinaUP(L,VH*.62,.2)}
function quadro(t){var p=viva({to:6,hd:16,a:[3,-3],e:[-4,-4],h:[2,-2],k:[2,2]},t,3);p.to+=Math.sin(t*1.2)*2;pose(T,p,{});colocar(T,0,0,1)}

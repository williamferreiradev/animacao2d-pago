/* p20 · aberto: SILÊNCIO — o Tonho imóvel no farol; só a neblina mexe */
var Q={ox:0,chao:Math.round(VH*.6),PX:+(VH*.22/176).toFixed(3)};Q.ox=Math.round(VW*.6-1760*Q.PX);
var s,T;var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.respira(.3),hud:hudUP("03:11")};
function montar(L){s=setEstrada(L,Object.assign({},Q,{busX:0,placaX:2300}));T=semRosto(infectado(TONHO,"dir"));s.ch.appendChild(T.r);acab(T,"e",FAROL,1.3);neblinaUP(L,VH*.5,.22);neblinaUP(L,VH*.7,.16)}
function quadro(t){pose(T,{to:8,hd:16,a:[4,-2],e:[-4,-4],h:[3,-3],k:[3,3]},{});colocar(T,1760,0,1)}

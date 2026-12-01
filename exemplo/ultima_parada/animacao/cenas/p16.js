/* p16 · aberto exterior lateral: a frente do ônibus à esquerda; o Tonho no acostamento na luz do farol (rosto escondido) */
var Q={ox:0,chao:Math.round(VH*.6),PX:+(VH*.2/176).toFixed(3)};Q.ox=Math.round(VW*.7-1760*Q.PX);
var s,T;var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.4),hud:hudUP("03:11")};
function montar(L){s=setEstrada(L,Object.assign({},Q,{busX:0,placaX:2250}));T=semRosto(infectado(TONHO,"dir"));s.ch.appendChild(T.r);acab(T,"e",FAROL,1.3);neblinaUP(L,VH*.52,.18);neblinaUP(L,VH*.72,.14)}
function quadro(t){var p=viva({to:8,hd:14,a:[5,-3],e:[-4,-4],h:[3,-3],k:[3,3]},t,3);p.to+=Math.sin(t*1.4)*3;pose(T,p,{});colocar(T,1760,0,1)}

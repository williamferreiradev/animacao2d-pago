/* p33 · aberto exterior: o Tonho de costas na neblina do farol, balançando; SILÊNCIO; câmera aproxima devagar */
var Q={ox:0,chao:Math.round(VH*.6),PX:+(VH*.2/176).toFixed(3)};Q.ox=Math.round(VW*.62-1760*Q.PX);var A=alvoUP(Q,1760,-100),s,T;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,0,0],[DUR,1.22,A.x*.6,A.y*.6]]),hud:hudUP("03:12")};
function montar(L){s=setEstrada(L,Object.assign({},Q,{busX:0,placaX:2250}));T=semRosto(infectado(TONHO,"dir"));s.ch.appendChild(T.r);acab(T,"e",FAROL,1.3);neblinaUP(L,VH*.52,.2);neblinaUP(L,VH*.7,.16)}
function quadro(t){var p=viva({to:9,hd:14,a:[6,-2],e:[-4,-4],h:[3,-3],k:[3,3]},t,3);p.to+=Math.sin(t*1.5)*4;pose(T,p,{});colocar(T,1760,0,1)}

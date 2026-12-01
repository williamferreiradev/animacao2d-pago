/* p23 · aberto: o Tonho arrasta o pé pela beira da estrada, BEM devagar, ainda de costas pro ônibus */
var Q={ox:0,chao:Math.round(VH*.6),PX:+(VH*.2/176).toFixed(3)};Q.ox=Math.round(VW*.62-1790*Q.PX);
var s,T;var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,0,0],[DUR,1.04,10,0]]),hud:hudUP("03:11")};
function montar(L){s=setEstrada(L,Object.assign({},Q,{busX:0,placaX:2300}));T=semRosto(infectado(TONHO,"dir"));s.ch.appendChild(T.r);acab(T,"e",FAROL,1.3);neblinaUP(L,VH*.52,.18);neblinaUP(L,VH*.72,.14)}
function quadro(t){var x=1790+14*t;pose(T,arrastar((x-1760)/PASSADA_ARRASTA),{});colocar(T,x,0,1)}

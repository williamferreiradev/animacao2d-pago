/* p02 · geral exterior: o ônibus parado no acostamento; pisca-alerta; neblina; câmera recua (pull) */
var Q=quadroUP("geral",1150,VW*.42),s;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.28,40,-10],[DUR,1.0,0,0]])};
function montar(L){s=setEstrada(L,Object.assign({},Q,{busX:0,placaX:2100}));neblinaUP(L,VH*.5,.22);neblinaUP(L,VH*.72,.16)}
function quadro(t){}

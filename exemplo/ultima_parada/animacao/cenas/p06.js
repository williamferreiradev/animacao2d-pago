/* p06 · aberto interior: pan pelo corredor — TODO MUNDO dormindo nos lugares fixos: Cida (13), Will (9, acordado), Kauã (5), Jéssica (2) */
var Q=quadroUP("aberto",1005,VW*.5,20),s;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.04,-80,0],[DUR,1.08,70,0]]),hud:hudUP("03:10")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:[],x0:500,x1:1560}))}
function quadro(t){}

/* p11 · medio: o Kauã (poltrona 5) dormindo de boca aberta, caixinha na mão direita; o Will (9) atrás; a Jéssica (2) dormindo na frente */
var Q=quadroUP("medio",fila(2)-30,VW*.5,41),A=alvoUP(Q,fila(2)-20,-120),s;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x-30,A.y],[DUR,1.06,A.x+10,A.y]]),hud:hudUP("03:10")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:[],x0:700,x1:1560}))}
function quadro(t){}

/* p04 · medio: travelling lento pelo corredor até a cabine; banco do motorista VAZIO; cinto balançando; volante parado */
var Q=quadroUP("medio",1380,VW*.5),A0=alvoUP(Q,1250,-110),A1=alvoUP(Q,1385,-100),s;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A0.x,A0.y],[DUR,1.12,A1.x,A1.y]])};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:[],x0:1000,x1:1560}));brilho(s.fx,1440,-160,120,FAROL,.3);brilho(s.fx,1380,-110,90,AMBAR,.55);feixe(s.fx,1380,-236,1330,-40,1440,-40,AMBAR,.12);
}
function quadro(t){R(s.cab.cinto,"rotate("+Math.sin(t*2.2)*4+" -30 -136)")}

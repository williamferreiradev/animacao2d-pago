/* p26 · close: o homem da poltrona 40 na sombra, tossindo, a mão direita na boca; ombros sacudindo */
var Q=quadroUP("close",fila(10)-6,VW*.46,41),A=alvoUP(Q,fila(10)+4,-128),s,H;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A.x,A.y],[DUR,1.1,A.x+8,A.y]]),hud:hudUP("03:11")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["HOMEM40"],x0:100,x1:600}));Rr(s.m,0,-260,700,270,"#000",{opacity:.5});brilho(s.fx,fila(10)-80,-220,200,VERM_EMERG,.35);
 H=gente(HOMEM40,"dir");s.ch.appendChild(H.r);acab(H,"e",VERM_EMERG,1.3)}
function quadro(t){var tos=Math.max(0,Math.sin(t*10))*(.7+.3*Math.sin(t*2.3)),p=mix(viva(POSE.sentado,t,5),{to:12+tos*10,hd:8+tos*10},1);
 p=braco(H,p,1,20,-62,1);pose(H,p,{open:tos>.5?.2:.5});colocar(H,fila(10)-12+tremer(t,tos*1.2),41,1)}

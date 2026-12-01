/* p25 · aberto: o fundo do ônibus escuro, luz vermelha da saída de emergência; a silhueta curvada da poltrona 40 se sacudindo */
var Q=quadroUP("aberto",300,VW*.5,20),s,H;
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,0,0],[DUR,1.12,0,-10]]),hud:hudUP("03:11")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["HOMEM40"],x0:-150,x1:800}));Rr(s.m,-200,-260,1100,270,"#000",{opacity:.55});
 Rr(s.m,140,-232,70,18,"#3a0c0c",{rx:3});txt(s.m,175,-218,"SAÍDA",11,"#ff5a5a","middle",800);brilho(s.fx,175,-220,260,VERM_EMERG,.35);
 H=gente(HOMEM40,"dir");s.ch.appendChild(H.r);acab(H,"d",VERM_EMERG,1.3);H.r.setAttribute("opacity",.92)}
function quadro(t){var tos=Math.max(0,Math.sin(t*9))*(.6+.4*Math.sin(t*2.1)),p=mix(viva(POSE.sentado,t,5),{to:14+tos*12,hd:10+tos*8},1);
 p=braco(H,p,1,20,-62,1);pose(H,p,{open:.3});colocar(H,fila(10)-12,41,1)}

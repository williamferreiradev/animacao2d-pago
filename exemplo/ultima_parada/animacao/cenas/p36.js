/* p36 · inserto: a mão do Will chega perto do botão da porta no painel + cartão 2 FECHAR A PORTA */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.4),hud:hudUP("03:12")};var mao,c2,bt;
function montar(L){insFundo(L,"#07090d");var g=L.mid,y=VH*.46;Rr(g,-40,y-120,VW+80,520,VG("#22262e","#121419"),{rx:24});
 bt=G(g,"translate("+VW*.62+" "+y+")");E("circle",{r:62,fill:"#1a1d24",stroke:"#3a3e48","stroke-width":6},bt);E("circle",{r:44,fill:"#2f5fa8"},bt);
 E("path",{d:"M-18,-14h14v28h-14zM4,-14h14v28h-14z",fill:"#e9eef5"},bt);txt(g,VW*.62,y+100,"PORTA",30,"#c9d2e0","middle",800);
 var sk=WILL_UP.skin;mao=G(g,"");Rr(mao,-520,-34,420,70,WILL_UP.top[0],{rx:30});E("ellipse",{cx:-60,cy:0,rx:62,ry:44,fill:sk[0]},mao);Rr(mao,-20,-14,90,26,sk[0],{rx:13});Rr(mao,-40,14,60,20,sk[1],{rx:10});
 Rr(L.tela,0,0,VW,VH,"#000",{opacity:.2});c2=cartaoUP(L.tela,VW/2,VH*.2,"2","FECHAR A PORTA","#3fa9ff")}
function quadro(t){var k=k01(t,.2,1.6);R(mao,"translate("+lerp(VW*.1,VW*.42,k)+" "+(VH*.46+8+tremer(t,1.5))+")");
 var kc=easeBack(clamp((t-.05)/.35,0,1));R(c2,"translate("+VW/2+" "+VH*.2+") scale("+Math.max(.01,kc)*(1+Math.sin(t*4)*.02)+")")}

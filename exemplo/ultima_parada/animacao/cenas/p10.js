/* p10 · inserto: a caixinha de som na mão direita do Kauã; LED azul piscando na batida; notinhas subindo */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.5),hud:hudUP("03:10")};var led,cx,nt=[],gl;
function montar(L){insFundo(L,"#0b0c12");var g=L.mid,x=VW*.5,y=VH*.38;Rr(g,-40,y+60,VW+80,600,"#2a2c33");
 E("ellipse",{cx:x,cy:y+150,rx:260,ry:90,fill:KAUA.skin[0]},g);E("ellipse",{cx:x+120,cy:y+110,rx:70,ry:40,fill:KAUA.skin[1]},g);   /* mão */
 cx=G(g,"translate("+x+" "+y+")");Rr(cx,-170,-60,340,160,"#1b1d22",{rx:60,stroke:"#0b0d12","stroke-width":6});E("circle",{cx:-60,cy:20,r:58,fill:"#2e323c"},cx);E("circle",{cx:-60,cy:20,r:30,fill:"#3a3f4a"},cx);
 led=E("circle",{cx:90,cy:-10,r:12,fill:"#3fa9ff"},cx);gl=brilho(L.fx,x+90,y-10,90,"#3fa9ff",.6);Rr(cx,60,30,70,14,"#2a2e36",{rx:7});
 [0,1,2,3].forEach(function(i){nt.push(txt(L.fx,0,0,i%2?"♪":"♫",54,"#9fd2ff","middle",700))});
 E("ellipse",{cx:x-120,cy:y+40,rx:60,ry:34,fill:KAUA.skin[0]},g)}
function quadro(t){var on=(t*2.3%1)<.45;led.setAttribute("opacity",on?1:.25);gl.setAttribute("opacity",on?.6:.1);R(cx,"translate("+VW*.5+" "+(VH*.38+(on?-2:0))+")");
 nt.forEach(function(n,i){var p=(t*.45+i/4)%1;n.setAttribute("x",VW*.5-80+i*55+Math.sin(p*6+i)*20);n.setAttribute("y",VH*.33-p*260);n.setAttribute("opacity",Math.sin(p*Math.PI)*.8)})}

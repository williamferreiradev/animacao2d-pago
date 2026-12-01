/* p18 · inserto: a lanterna do Tonho caída no capim, ACESA; o feixe deitado iluminando a neblina */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,-30,0],[DUR,1.12,30,-10]]),hud:hudUP("03:11")};var fx1;
function montar(L){insFundo(L,"#06080d");var g=L.mid,y=VH*.42;Rr(g,-100,y,VW+200,VH,"#121a14");
 fx1=E("polygon",{points:(VW*.42)+","+(y-20)+" "+(VW*1.6)+","+(y-220)+" "+(VW*1.6)+","+(y+140),fill:"#fff2c8",opacity:.22,filter:"url(#bs)",style:"mix-blend-mode:screen"},L.fx);
 brilho(L.fx,VW*.44,y-20,120,"#fff2c8",.7);
 var l=G(g,"translate("+VW*.3+" "+(y-20)+") rotate(-8)");Rr(l,-120,-26,130,52,"#2a2e36",{rx:12});Rr(l,0,-38,40,76,"#3a3f4a",{rx:10});E("ellipse",{cx:40,cy:0,rx:9,ry:36,fill:"#fff6d8"},l);Rr(l,-80,-30,24,8,"#d9a521",{rx:3});
 for(var i=0;i<70;i++){var x=-40+i*12+rnd(i)*10,h=60+rnd(i+5)*120;E("path",{d:"M"+x+","+(y+60)+"q"+(rnd(i)*20-10)+","+(-h*.6)+" "+(rnd(i+2)*24-12)+","+(-h)+"q5,"+(h*.5)+" 10,"+h,fill:i%3?"#1c2c1e":"#26381f"},L.fgl)}
 neblinaUP(L,VH*.36,.2)}
function quadro(t){fx1.setAttribute("opacity",.2+.03*Math.sin(t*9))}

/* p30 · inserto: a plaquinha 37·40 no bagageiro, o 40 aceso na luz vermelha */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.5),hud:hudUP("03:12")};var n40,gl;
function montar(L){insFundo(L,"#0a0607");var g=L.mid,y=VH*.36;Rr(g,-40,y-160,VW+80,90,"#1d2028");Rr(g,-40,y-70,VW+80,12,"#4a4f5c");
 Rr(g,VW*.18,y-40,VW*.64,150,"#14161c",{rx:16,stroke:"#2a2e36","stroke-width":6});txt(g,VW*.34,y+70,"37·38·39",40,"#6a4a3a","middle",800);
 n40=txt(g,VW*.68,y+82,"40",110,"#ff5a5a","middle",900);gl=brilho(L.fx,VW*.68,y+40,200,VERM_EMERG,.4);Rr(g,-40,y+150,VW+80,VH,"#0b0b0f")}
function quadro(t){var f=piscaLuz(t,[.6,.75]);n40.setAttribute("opacity",.6+.4*f);gl.setAttribute("opacity",.25+.2*f)}

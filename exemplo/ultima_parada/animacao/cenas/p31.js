/* p31 · inserto: o antebraço ESQUERDO do homem da poltrona 40 com a faixa encardida e a mancha; a mão tremendo */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.5),hud:hudUP("03:12")};var br,mc
function montar(L){insFundo(L,"#0b0809");var y=VH*.4;Rr(L.bg,-40,y+80,VW+80,VH,"#1a1416");brilho(L.fx,VW*.3,y-200,300,VERM_EMERG,.25)
 br=G(L.mid,"translate(0 "+y+")");var sk=HOMEM40.skin
 Rr(br,-60,-60,260,120,HOMEM40.top[0],{rx:40});Rr(br,-60,-60,260,30,HOMEM40.top[1],{rx:20});                /* manga da jaqueta */
 Rr(br,180,-44,420,88,sk[0],{rx:44});Rr(br,180,10,420,34,sk[1],{rx:17,opacity:.6});                          /* antebraço */
 E("ellipse",{cx:620,cy:0,rx:70,ry:56,fill:sk[0]},br);[[-28,0],[-10,0],[8,0],[26,0]].forEach(function(f,i){Rr(br,660,-40+i*24,70,20,sk[i%2],{rx:10})})
 Rr(br,260,-52,230,104,"#d9d0bc",{rx:18});[300,350,400,450].forEach(function(x){E("path",{d:"M"+x+",-52q12,52 0,104",stroke:"#b5aa92","stroke-width":4,fill:"none"},br)})
 mc=E("ellipse",{cx:380,cy:4,rx:40,ry:30,fill:"#7a3a2a",opacity:.6},br);E("ellipse",{cx:368,cy:-8,rx:18,ry:12,fill:"#5a2418",opacity:.5},br)
}
function quadro(t){R(br,"translate("+tremer(t,2.2)+" "+(VH*.4+tremer(t+2,1.6))+")");mc.setAttribute("rx",40+t*3);mc.setAttribute("ry",30+t*2)}

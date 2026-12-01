/* p07 · medio: o vão da porta da frente ABERTO; neblina entrando pelo degrau e rolando no chão */
var Q=quadroUP("medio",1260,VW*.5),A0=alvoUP(Q,1230,-110),A1=alvoUP(Q,1262,-80),s,nb=[];
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.keys([[0,1.0,A0.x,A0.y],[DUR,1.1,A1.x,A1.y]]),hud:hudUP("03:10")};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:[],x0:1000,x1:1560}));
 Rr(s.m,1233,-232,80,230,"none",{stroke:"#0b0d12","stroke-width":5});brilho(s.fx,1275,-110,140,"#cfdcf0",.4);feixe(s.fx,1240,-200,1150,0,1300,0,"#cfdcf0",.1);
 for(var i=0;i<9;i++)nb.push(E("ellipse",{rx:40+rnd(i)*40,ry:12+rnd(i+3)*10,fill:"#a8b6cc",opacity:0,filter:"url(#bl)"},s.fx))}
function quadro(t){nb.forEach(function(n,i){var p=((t*.22+i/9)%1);n.setAttribute("cx",1290-p*260);n.setAttribute("cy",-6-p*14-rnd(i)*20+Math.sin(t+i)*4);n.setAttribute("opacity",Math.sin(p*Math.PI)*.45)})}

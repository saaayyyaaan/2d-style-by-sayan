import {E,V,registerShot,layer,ease,clamp,lerp,seg,rr,circle,S,alpha} from '/engine/core.js';
import {drawFigure,bigFace,POSES,breathe,posesAt} from '/engine/rig2d.js';
import {room,sofa,fridge,punch} from '/engine/sayan.js';
const HERO={top:'hoodie',color:'#238f9e',hairColor:'#79523b',face:'glasses'};
for(let i=1;i<=5;i++)registerShot('s'+String(i).padStart(3,'0'),{draw(g,t,info){
 const mode=info.shot.params.mode,cam={z:1.02+.035*t/info.dur,x:12*Math.sin(t*.5)};
 const {Y,P}=room(g,t,cam,{kind:mode==='kitchen'?'kitchen':'living',hideFridge:mode==='kitchen'});
 if(mode==='face'){
 // Face close-up with filled head and dark features; no luminous silhouette.
 layer(g,{z:punch(t,.3,.08)},1,g=>{g.fillStyle=P.teal;rr(g,E.W/2-220,E.H*.47,440,620,150);g.fill();bigFace(g,E.W/2,E.H*.38,285,{outfit:HERO,expr:'shocked',tilt:.03*Math.sin(t*2)})});
 }else if(mode==='overhead'){
 g.fillStyle=P.wood;g.fillRect(0,0,E.W,E.H);g.save();g.translate(E.W/2,E.H*.45);g.rotate(-.12+t*.05);g.scale(.92,.92);g.fillStyle=P.paper;g.fillRect(-430,-400,860,1000);sofa(g,-360,-20,720,290);rr(g,-200,180,400,230,35);g.fillStyle=P.yellow;g.fill();g.lineWidth=5;g.strokeStyle=S().ink;g.stroke();circle(g,0,290,45,P.teal);g.restore();
 }else{
 layer(g,cam,1,g=>{drawFigure(g,{x:mode==='kitchen'?E.W*.32:E.W*.37,y:Y,s:2.2,pose:breathe(posesAt(t,[[0,'stand'],[.4,mode==='reaction'?'handsOnHead':'think']]),t),outfit:HERO,expr:mode==='reaction'?'shocked':'thinking',prop:mode==='room'?'cup':null,blink:t%3.7>3.6});if(mode==='kitchen'){let dx=-80*ease.inOut(clamp((t-.25)/.9));fridge(g,E.W*.7+dx,Y,230,450)}});
 }
}});

// Sayan cartoon toolkit. Original code; no reference-video assets are embedded.
import { E,V,S,clamp,lerp,ease,rng,shade,alpha,rr,poly,circle,seg,text,FONTS,layer,linGrad } from './core.js';
export const palette=()=>S().palette;
function outlined(g,fill,w=4){g.fillStyle=fill;g.fill();g.strokeStyle=S().ink;g.lineWidth=w;g.lineJoin='round';g.stroke()}
export function sayanHead(g,x,y,r,o={}){
 const ink=S().ink,of=o.outfit||{},face=S().faceFill||'#fffaf5';g.save();g.translate(x,y);g.rotate(o.tilt||0);
 if(of.head==='ponytail'){g.beginPath();g.ellipse(-r*.95,r*.02,r*.35,r*.9,-.2,0,Math.PI*2);outlined(g,of.hairColor||ink,r*.05)}
 g.beginPath();g.arc(0,0,r,0,Math.PI*2);outlined(g,face,r*.055);
 // A restrained edge shadow keeps the face white and readable in daylight.
 g.save();g.beginPath();g.arc(0,0,r*.97,0,Math.PI*2);g.clip();g.strokeStyle=alpha(ink,.08);g.lineWidth=r*.18;g.beginPath();g.arc(r*.03,-r*.03,r,Math.PI*.35,Math.PI*1.45);g.stroke();g.restore();
 const e=o.expr||'neutral',sleep=['sleepy','neutral','smirk','thinking'].includes(e),sad=['sad','cry','worried','scared'].includes(e),angry=['angry','determined'].includes(e),shock=['shocked','surprised','awe'].includes(e),happy=['happy','joy','smile'].includes(e);
 const look=o.look||[0,0];g.lineCap='round';
 for(let k of [-1,1]){let ex=k*r*.31,ey=-r*.08;
 if(o.blink||e==='sleepy'){seg(g,[[ex-r*.13,ey],[ex+r*.13,ey]],r*.045,ink)}
 else if(shock||of.face==='glasses'){g.beginPath();g.ellipse(ex,ey,r*.2,r*.23,0,0,Math.PI*2);outlined(g,face,r*.035);circle(g,ex+look[0]*r*.06,ey+look[1]*r*.06,r*.075,ink)}
 else{circle(g,ex,ey+r*.025,r*.095,ink);if(sleep){g.fillStyle=face;g.fillRect(ex-r*.14,ey-r*.14,r*.28,r*.12);seg(g,[[ex-r*.14,ey-r*.02],[ex+r*.14,ey-r*.02]],r*.035,ink)}}
 let by=ey-r*.32,slope=angry?k*r*.08:sad?-k*r*.07:0;seg(g,[[ex-r*.13,by+slope],[ex+r*.13,by-slope]],r*.045,ink)
 }
 if(of.face==='glasses')seg(g,[[-r*.1,-r*.08],[r*.1,-r*.08]],r*.035,ink);
 g.strokeStyle=ink;g.lineWidth=r*.045;g.beginPath();
 if(o.talk>.08||shock){g.ellipse(0,r*.38,r*.13,r*(shock?.16:.04+.13*o.talk),0,0,Math.PI*2);g.fillStyle=ink;g.fill()}
 else if(happy||e==='smirk'){g.moveTo(-r*.18,r*.3);g.quadraticCurveTo(0,r*(e==='smirk'?.45:.58),r*.19,r*.28);g.stroke()}
 else if(sad){g.moveTo(-r*.15,r*.44);g.quadraticCurveTo(0,r*.28,r*.15,r*.44);g.stroke()}
 else{g.ellipse(0,r*.36,r*.13,r*.035,0,0,Math.PI*2);g.fillStyle=ink;g.fill()}
 // Distinct locks, hat or beanie. Outfit stays fixed across shots.
 if(of.head==='beanie'){g.beginPath();g.ellipse(0,-r*.45,r*1.02,r*.72,0,Math.PI,Math.PI*2);outlined(g,of.headColor||'#77778c',r*.05);rr(g,-r*1.02,-r*.5,r*2.04,r*.28,r*.08);outlined(g,shade(of.headColor||'#77778c',.2),r*.04);for(let i=-4;i<5;i++)seg(g,[[i*r*.2,-r*.43],[i*r*.2,-r*.23]],r*.018,alpha(ink,.4))}
 else if(of.head==='cap'){g.beginPath();g.ellipse(0,-r*.5,r*1.02,r*.65,0,Math.PI,Math.PI*2);outlined(g,of.headColor||palette().blue,r*.05);seg(g,[[-r*1.12,-r*.5],[r*1.25,-r*.5]],r*.12,ink)}
 else if(of.head!=='none'){g.fillStyle=of.hairColor||'#79523b';g.beginPath();g.moveTo(-r*.78,-r*.6);g.quadraticCurveTo(-r*.6,-r*1.1,r*.7,-r*.72);g.lineTo(r*.3,-r*.6);g.lineTo(r*.06,-r*1.02);g.lineTo(-r*.05,-r*.65);g.closePath();outlined(g,of.hairColor||'#79523b',r*.04)}
 g.restore();
}
export function sayanFigure(g,o){
 const ink=S().ink,of=o.outfit||{},p=o.pose||{head:[0,-208],sh:[0,-174],hip:[0,-100],eF:[25,-140],hF:[22,-108],eB:[-25,-140],hB:[-22,-108],kF:[12,-50],fF:[12,0],kB:[-12,-50],fB:[-12,0]},s=(o.s||1)*(of.kid?.72:1);
 g.save();g.globalAlpha*=o.alpha??1;g.translate(o.x,o.y);
 if(o.shadow!==false){g.save();g.scale(1,.19);circle(g,0,8,42*s,alpha(ink,.12));g.restore()}
 g.rotate(o.rot||0);g.scale(s*(o.facing||1),s);const squash=o.squash??1;g.scale(1/Math.sqrt(squash),squash);
 for(let side of ['B','F'])seg(g,[p.hip,p['k'+side],p['f'+side]],5.5,ink);
 // Rounded bean torso, deliberately wider than stick-figure limbs.
 const sy=p.sh[1]+4,hy=p.hip[1]+12,c=of.color||palette().teal;
 rr(g,p.hip[0]-30,sy,60,hy-sy,22);outlined(g,c,4);
 g.save();g.beginPath();g.rect(p.hip[0]+15,sy,15,hy-sy);g.clip();rr(g,p.hip[0]-30,sy,60,hy-sy,22);g.fillStyle=alpha(ink,.12);g.fill();g.restore();
 for(let side of ['B','F']){let sh=[p.sh[0]+(side==='B'?-24:24),p.sh[1]+20];const dx=side==='F'?22:-22,el=[p['e'+side][0]+dx,p['e'+side][1]],hand=[p['h'+side][0]+dx,p['h'+side][1]];seg(g,[sh,el,hand],5.5,ink);circle(g,...hand,4.2,ink)}
 if(of.top==='hoodie'){seg(g,[[p.sh[0]-8,sy+12],[p.sh[0]-8,sy+30]],2.2,shade(c,.6));seg(g,[[p.sh[0]+8,sy+12],[p.sh[0]+8,sy+30]],2.2,shade(c,.6))}
 if(of.top==='suit'){seg(g,[[0,sy],[0,hy]],2,shade(c,-.3));circle(g,0,hy-18,2,palette().yellow)}
 const hx=p.head[0],hy2=p.head[1]+13;
 // Face must not mirror its reading direction or text props.
 g.save();g.translate(hx,hy2);g.scale(o.facing||1,1);sayanHead(g,0,0,48,{...o,outfit:of});g.restore();
 if(o.prop==='cup'){rr(g,p.hF[0]+14,p.hF[1]-15,17,20,3);outlined(g,palette().paper,2);g.beginPath();g.arc(p.hF[0]+33,p.hF[1]-5,5,-Math.PI/2,Math.PI/2);g.lineWidth=2;g.strokeStyle=ink;g.stroke()}
 g.restore();
}
export function sayanCaptions(g,t,o={}){
 const words=E.words;let i=words.findIndex(w=>t>=w.start&&t<=w.end+.05);if(i<0)return;
 const count=o.mode==='phrase'?Math.min(3,o.max||2):1,start=Math.floor(i/count)*count,str=words.slice(start,start+count).map(w=>w.word).join(' ');
 const size=Math.min(o.size||V(54,64),E.W*.8/Math.max(1,str.length*.56)),y=o.y==null?E.H*.67:o.y<=1?E.H*o.y:o.y;
 const pop=1+.07*Math.sin(Math.PI*clamp((t-words[i].start)/.12));g.save();g.translate(E.W/2,y);g.scale(pop,pop);
 text(g,str,0,0,{size,font:FONTS.ui,weight:900,color:'#ffffff',stroke:size*.12,strokeColor:'#272333'});g.restore();
}
export function punch(t,dur=.22,amount=.12){return 1+amount*ease.out(clamp(t/dur))}
export function sofa(g,x,y,w=450,h=220){const P=palette();rr(g,x,y-h*.85,w,h,25);outlined(g,P.redDark,4);for(let i=0;i<2;i++){rr(g,x+24+i*(w-48)/2,y-h*.82,(w-48)/2-5,h*.52,16);outlined(g,P.coral,3)}rr(g,x+18,y-h*.26,w-36,h*.34,12);outlined(g,P.coral,3);for(let xx of [x-10,x+w-40]){rr(g,xx,y-h*.6,52,h*.76,14);outlined(g,P.redDark,4)}for(let xx of [x+35,x+w-55]){rr(g,xx,y+h*.15,20,28,3);outlined(g,P.wood,3)}}
export function fridge(g,x,y,w=250,h=430){const P=palette();rr(g,x,y-h,w,h,35);outlined(g,P.mint,5);g.fillStyle=alpha(P.teal,.15);g.fillRect(x+w*.8,y-h+30,w*.16,h-55);seg(g,[[x+8,y-h*.61],[x+w-8,y-h*.61]],3,S().ink);for(let yy of [y-h*.76,y-h*.42]){rr(g,x+w*.12,yy,10,60,4);outlined(g,P.teal,2)}rr(g,x+w*.35,y-h*.44,w*.45,h*.19,2);outlined(g,P.paper,2);text(g,'DO NOT',x+w*.57,y-h*.37,{size:17,color:P.coral,font:FONTS.ui,weight:900});text(g,'MOVE',x+w*.57,y-h*.32,{size:19,color:P.coral,font:FONTS.ui,weight:900})}
export function room(g,t,cam={},o={}){
 const P=palette(),ink=S().ink,kitchen=o.kind==='kitchen',night=o.night||false,Y=E.H*V(.78,.74),vp=[E.W*.52,E.H*.43];
 layer(g,cam,.15,g=>{g.fillStyle=night?'#4257b7':kitchen?P.yellow:P.cream;g.fillRect(-E.W,-E.H,E.W*3,E.H*3);
 g.fillStyle=night?'#263b87':P.paper;poly(g,[[0,0],[E.W,0],[E.W,E.H*.19],[0,E.H*.12]],g.fillStyle);
 // Sketched wallpaper strokes: deterministic, sparse, not film noise.
 const r=rng(105);g.strokeStyle=alpha(ink,.06);g.lineWidth=1.5;for(let i=0;i<180;i++){let x=r()*E.W,y=r()*Y;seg(g,[[x,y],[x+2,y+7+r()*10]],1.2,alpha(ink,.06))}
 });
 layer(g,cam,.5,g=>{
 const wx=E.W*.48,wy=E.H*.21,ww=E.W*.43,wh=E.H*.25;
 rr(g,wx-9,wy-9,ww+18,wh+18,3);outlined(g,P.paper,3);g.fillStyle=night?'#1b2990':'#9bc9e6';g.fillRect(wx,wy,ww,wh);
 if(night){circle(g,wx+ww*.7,wy+wh*.27,38,'#fff3bd');seg(g,[[wx+35,wy+20],[wx+ww*.4,wy+wh]],8,alpha('#fffaf5',.15))}
 else{poly(g,[[wx,wy+wh*.65],[wx+ww*.4,wy+wh*.4],[wx+ww,wy+wh*.62],[wx+ww,wy+wh],[wx,wy+wh]],P.coral);g.fillStyle=P.green;g.fillRect(wx,wy+wh*.82,ww,wh*.18)}
 for(let k of [0,.5,1])seg(g,[[wx+ww*k,wy],[wx+ww*k,wy+wh]],8,P.paper);seg(g,[[wx,wy+wh*.5],[wx+ww,wy+wh*.5]],8,P.paper);
 for(let sx of [-1,1]){const xx=sx<0?wx-35:wx+ww-16;poly(g,[[xx,wy-25],[xx+50,wy-25],[xx+32,wy+wh+25],[xx-10,wy+wh+25]],night?P.navy:P.yellow);for(let j=0;j<3;j++)seg(g,[[xx+j*12,wy],[xx+j*9-4,wy+wh]],2,alpha(ink,.18))}
 // Picture frames and a plant ground the room in a lived-in story.
 for(let i=0;i<3;i++){let x=E.W*.06+i*E.W*.11;rr(g,x,E.H*.25+(i%2)*55,70,90,2);outlined(g,P.paper,3);circle(g,x+35,E.H*.285+(i%2)*55,18,[P.yellow,P.coral,P.teal][i])}
 });
 layer(g,cam,.85,g=>{
 poly(g,[[-E.W,Y],[E.W*2,Y],[E.W*2,E.H*2],[-E.W,E.H*2]],night?'#8270a2':P.wood);
 if(kitchen){g.save();g.beginPath();g.rect(-E.W,Y,E.W*3,E.H*2);g.clip();for(let row=0;row<10;row++)for(let col=-6;col<17;col++){let yy=Y+row*65,xx=col*110-row*45;poly(g,[[xx,yy],[xx+110,yy],[xx+65,yy+65],[xx-45,yy+65]],(row+col)%2?P.paper:P.teal)}g.restore()}
 else{for(let i=-12;i<18;i++){let xb=i*180;seg(g,[[vp[0]+(xb-vp[0])*.28,Y],[xb,E.H+400]],2,alpha(ink,.2))}for(let yy=Y+90;yy<E.H+100;yy+=130)seg(g,[[-100,yy],[E.W+100,yy]],2,alpha(ink,.13));poly(g,[[80,Y+60],[E.W-80,Y+60],[E.W-15,E.H],[15,E.H]],P.paper);g.strokeStyle=P.yellow;g.lineWidth=10;g.stroke()}
 });
 layer(g,cam,.95,g=>{
 if(kitchen){const yy=Y+4;for(let i=0;i<3;i++){let xx=E.W*.05+i*125;rr(g,xx,yy-220,122,220,3);outlined(g,P.mint,3);seg(g,[[xx+15,yy-170],[xx+105,yy-170]],3,P.teal)}if(!o.hideFridge)fridge(g,E.W*.7,yy,230,450)}
 else sofa(g,E.W*.5,Y-5,E.W*.44,210);
 });return {Y,P};
}

const $=id=>document.getElementById(id),field=$('field'),ctx=field.getContext('2d'),bg=document.createElement('canvas')
bg.width=640;bg.height=258
let c=bg.getContext('2d'),seed=45,R=()=>((seed=seed*16807%2147483647)/2147483647)
function box(x,y,w,h,k){c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)}
function disk(x,y,r,k){for(let i=-r;i<=r;i++){let a=Math.round(Math.sqrt(r*r-i*i));box(x-a,y+i,a*2+1,1,k)}}
function grad(stops){let a=c.createLinearGradient(0,0,0,258);stops.forEach(([y,k])=>a.addColorStop(y,k));return a}
const ink='#19152f'
function landscape(){
seed=93
box(0,0,640,258,grad([[0,'#39315f'],[.18,'#93528b'],[.35,'#fa867b'],[.51,'#ffcd87'],[1,'#ff995c']]))
for(let i=0;i<110;i++)box(R()*640,R()*78,1,1,'#ffe4d28c')
for(let r=80;r>31;r-=8)disk(320,102,r,'#ffbb6810')
disk(320,102,32,'#fff1b0')
for(let i=0;i<37;i++){
let x=R()*680-30,y=36+R()*78
for(let j=0;j<7;j++){let a=x+R()*61,w=5+Math.floor(R()*30),h=1+Math.floor(R()*6)
box(a,y-h,w,h,y>87?'#ffab81':'#d36b89');box(a-4,y,w+7,1,'#ffc28f')}
}
for(let j=0;j<3;j++){
let y=119+j*19
for(let x=0;x<640;x+=2){
y+=(R()-.5)*4
let z=Math.round(112+19*j+14*Math.cos((x-320)*.022)+6*Math.sin(x/12+j)+Math.sin(x/27)*8+(y-119-j*19)*.26)
box(x,z,2,194-z,['#bb617a','#814875','#4d3866'][j])
if(j===1&&R()<.14){let h=R()*19+6;box(x,z-h,5,Math.ceil(h)+6,'#814875');box(x+1,z-h-3,3,5,'#814875');box(x+2,z-h+3,1,2,'#ffbe79')}
}}
function pine(x,y,h,k){box(x,y-h,2,h,k);for(let i=0;i<h*.88;i+=2){let w=Math.floor(i*.24*(1-(i%12)*.028));box(x-w,y-h+i,2*w+2,2,k)}}
for(let j=0;j<2;j++)for(let x=0;x<640;x+=3+Math.floor(R()*6))pine(x,185,Math.floor((9+R()*41)*(1.5-Math.sin(x/204))*(1-j*.25)),j?'#282442':'#3a2b55')
box(0,181,640,77,grad([[0,'#483048'],[.72,'#964f54'],[.79,'#623548'],[.89,'#261d39'],[1,'#17162c']]))
for(let x=0;x<640;x+=2){let h=Math.floor(R()*5);box(x,182-h,2,h+3,'#b45751');box(x,181-h,2,2,'#ffad5d')}
for(let i=0;i<1200;i++)box(R()*640,185+R()*24,1+Math.floor(R()*9),R()<.6?1:2,R()<.5?'#ffb36561':'#321f4159')
for(let x=0;x<640;x+=2){
let y=216-Math.floor(R()*9);box(x,y,2,10,'#291c36');box(x,y,2,1,'#cc6247')
if(R()<.25)pine(x,264,Math.floor(R()*45+7),'#151429')}
for(let i=0;i<90;i++)box(R()*640,222+R()*34,Math.floor(R()*7+1),2,'#31233f')
}
function tower(s,t){
c.save();c.translate(s>0?44:596,188);c.scale(s,1)
let light=s>0?'#66e1ff':'#ffad53',mid=s>0?'#2885d8':'#ed4545',dark=s>0?'#36468b':'#852844'
box(-1,-135,2,44,ink);disk(0,-136,2,'#ffe78d')
for(let i=0;i<30;i++){let y=-133+Math.round(2*Math.sin(i*.23-t*3));box(i+1,y,1,14-Math.max(0,i-21),mid);box(i+1,y,1,2,light);if(i>8&&i<17)box(i,y+7-Math.floor((4-Math.abs(i-12))),1,Math.max(1,8-2*Math.abs(i-12)),'#fff0b5')}
function turret(x,y,w){
box(x-w-2,y,2*w+4,-y+2,ink);box(x-w,y+2,2*w,-y-2,'#73617a')
for(let k=y+3;k<-5;k+=6)for(let a=-w;a<w-2;a+=9)box(x+a,k,Math.min(8,w-a),5,a<-w*.35?'#443953':a>w*.38?'#e29b85':(k+a)%3?'#a77987':'#896980')
box(x-w-4,y,2*w+8,6,ink);box(x-w-3,y,2*w+6,3,'#f6bc88')
for(let j=0;j<=w+4;j++){box(x-j,y-(w+5-j)*2,2*j+1,3,ink);if(j>1){box(x-j+2,y-(w+5-j)*2,2*j-3,2,dark);box(x,y-(w+5-j)*2,j-1,2,mid);box(x+j-2,y-(w+5-j)*2,2,2,light)}}
box(x-3,y+10,7,13,ink);box(x-1,y+12,3,9,'#ffbd51');box(x-1,y+14,2,6,'#ffef91')
}
turret(0,-82,15);turret(-21,-53,9);turret(21,-53,9)
box(-34,-35,68,37,ink);box(-32,-31,64,30,'#786079')
for(let j=-32;j<32;j+=8){box(j,-39,6,8,ink);box(j+1,-38,4,5,'#ecab8a');box(j,-29,7,26,j<0?'#53445f':'#a57980')}
box(-33,-32,66,3,'#fcc18b');disk(0,-15,12,ink);box(-12,-15,25,16,ink)
for(let a of [-22,22]){box(a-5,-30,11,23,dark);box(a-4,-30,9,21,mid);box(a-1,-26,3,12,light);box(a-3,-23,7,3,light)}
for(let i=0;i<5;i++)box(-9+4*i,-22,2,4+Math.abs(i-2)*2,'#bb9690')
box(-37,-3,23,5,ink);box(14,-3,23,5,ink)
c.restore()}
function sprite(i,s,x,y,t,walk,attack,boss=false,flash=false){
c.save();c.translate(Math.round(x),Math.round(y))
let scale=boss?1.65:i===2?1.22:1;c.scale(s*scale,scale)
let a=s<0?'#ef4651':['#348dea','#49cd93','#4285e4','#aa63f3','#27bfc8'][i],b=s<0?'#81203e':'#344078',l=s<0?'#ff995e':'#89ddff',m=s<0?'#9b7384':'#aec4df',w='#fff3d9',q=walk?Math.round(3*Math.sin(t*13)):0
box(-6-q,-5,5,5,ink);box(2+q,-5,5,5,ink)
c.translate(attack?2:0,walk?-Math.abs(q)*.5:Math.round(Math.sin(t*3)*.55))
box(-8,-14,15,11,ink);box(-7,-12,12,7,b);box(-6,-12,9,4,a);box(-11,-11,5,6,a);box(-14,-10,5,3,b);box(-6,-7,11,2,'#562d40');box(0,-7,3,2,'#ffc660')
box(-9,-24,17,13,ink);box(-7,-26,13,16,ink);box(-8,-23,15,11,i%2?a:m);box(-6,-25,11,4,i%2?a:w);box(-4,-20,13,8,ink);box(-1,-18,3,3,l);box(6,-18,2,3,l)
if(i===1||i===3){for(let j=0;j<8;j++)box(-9-j,-23-j,16-2*j,2,a);box(-10,-23,18,2,i===3?'#ffbc45':l)}
else {box(-9,-22,18,3,m);box(-9,-20,18,1,w);box(3,-20,2,8,m);box(-6,-28,7,3,a);box(-11,-29,7,3,l);box(-13,-28,5,5,a)}
if(s<0)for(let k of [-8,6]){box(k,-27,4,5,'#ffbc75');box(k-1,-30,2,5,w)}
if(i===1){for(let j=-9;j<=9;j++)box(14-Math.floor(j*j/16),-11+j,2,1,'#ffbd61');box(9,-20,1,19,w);box(5,-11,14,1,w)}
else if(i===2){box(4,-16,12,16,ink);box(5,-15,10,13,m);box(6,-14,8,11,a);box(9,-12,2,8,w);box(7,-10,6,2,w)}
else if(i===3){box(10,-19,2,18,'#fbc462');disk(11,-21,4,'#ff7043');disk(11,-22,2,'#fffbc2')}
else{c.save();c.translate(9,-9);c.rotate(attack?1.5:i===4?1.25:.45);box(-1,-(i===4?24:13),3,i===4?24:13,i===4?'#ea9753':m);box(0,i===4?-25:-14,2,10,w);box(-4,-3,9,2,'#ffc252');c.restore()}
box(6,-11,5,5,m);if(flash)box(-8,-23,16,19,'#ffffff99')
c.restore()}
landscape()
function paint(t){
c=ctx;c.drawImage(bg,0,0);if(g.n%3===0)box(0,0,640,258,'#4c156848');else if(g.n%3===2)box(0,0,640,258,'#15379050')
for(let i=0;i<24;i++)box((i*87+t*7)%640,172-(i*51+t*6)%108,1,1,'#ffdc86')
for(let i=0;i<5;i++){let x=Math.round(182+i*10+Math.sin(t*.4)*17),y=Math.round(83+i%3*5+Math.sin(t+i)*3);box(x,y,2,1,ink);box(x-2,y-1,2,1,ink);box(x+2,y-1,2,1,ink)}
tower(1,t);tower(-1,t)
if(mode==='ready')for(let s of [1,-1])for(let j=0;j<3;j++)sprite([1,2,0][j],s,s>0?91+j*23:549-j*23,192-j%2*6,t+j,false,false)
for(let u of [...g.units].sort((a,b)=>a.y-b.y)){
let y=190+u.y;box(u.x-9,y-1,19,3,'#27183182')
sprite(u.i,u.s,u.x,y,t+u.x*.01,u.walk,u.cd>u.a-.2,u.boss,u.hit>0)
if(u.h<u.max||u.boss){let h=y-(u.boss?55:u.i===2?42:35);box(u.x-9,h,19,4,ink);box(u.x-8,h+1,Math.ceil(17*u.h/u.max),2,u.s===1?'#6cdfff':'#ff6061')}
}
for(let e of effects){
let {kind,x,y,a,i,s}=e,h=(t-e.t)/e.life
if(kind==='coin'){c.font='bold 9px monospace';c.fillStyle='#ffee80';c.fillText('+'+a,x-6,y-25*h)}
else if(kind==='shot'){let X=x+(a-x)*h,Y=y+(179-y)*h-14*Math.sin(h*3.14);box(X-4,Y,9,2,s>0?'#94fcff':'#ff7d50');disk(X,Y,i===3?4:1,'#fff5b1')}
else{c.globalAlpha=1-h;for(let j=0;j<12;j++){let r=h*(kind==='blast'?55:15);disk(x+Math.cos(j*2.6)*r,y+Math.sin(j*2.6)*r-h*8,kind==='blast'?8:1,j%2?'#ffb031':'#ffffbf')}c.globalAlpha=1}
}effects=effects.filter(e=>t-e.t<e.life)
}
function portrait(el,i){el.width=42;el.height=40;c=el.getContext('2d');if(i<5)sprite(i,1,19,39,0,false,false);else for(let j=0;j<3;j++){let x=10+j*11,y=24-j%2*9;for(let k=0;k<14;k++)box(x+k,y-k,Math.max(1,8-Math.floor(k*.55)),2,'#ff702c');disk(x,y,6,'#ff9e36');disk(x-1,y+1,4,'#fff69c')}}
c=$('logo').getContext('2d')
let chars=['1e11111111111e','1111111111110e','0f10100e01011e','11121418141211','0f10101711110f','1111111111110e','0e11111f111111','1e11111e141211','1e11111111111e']
for(let j=0;j<9;j++)for(let y=0;y<7;y++)for(let x=0;x<5;x++)if(parseInt(chars[j].slice(y*2,y*2+2),16)&(16>>x))box(12*j+2*x,2*y,2,2,j<4?'#fff1ce':'#ffbf50')

const names=['Vanguard','Archer','Guardian','Pyromancer','Lancer','Westkeep','Mana well'],unlock=[1,1,1,3,5,1,1],
// hp, damage, delay, reach, speed, mana, cooldown
stats=[[100,18,1,14,32,15,1.65],[49,15,1.25,100,24,21,2.6],[280,12,1.45,15,18,33,4.3],[56,28,2,89,22,38,5],[110,32,1,21,53,30,3.7]],
cost=i=>Math.round((i>=5?75:45)*1.36**p.lv[i]),factor=i=>1+.16*p.lv[i],
initial=()=>({version:1,stage:1,gold:0,lv:Array(7).fill(0),kills:0,loss:0}),
income=()=>6+.48*p.lv[6], clamp=x=>Math.max(0,Math.min(1,x))
let p=initial(),g,fx=()=>{}
function reset(){
let n=p.stage,h=600*factor(5),e=360+60*n
g={n,t:0,m:65,cd:[0,0,0,0,0,0],units:[],bases:[{x:62,h,max:h,s:1,cd:0},{x:578,h:e,max:e,s:-1,cd:0}],wave:0,next:0,k:0,gold:0,end:0}
}
function spawn(i,s,boss=false){
let [h,d,a,r,v]=stats[i],f=s>0?factor(i):(0.84+.081*Math.min(9,g.n-1)+.45*Math.log1p(Math.max(0,g.n-10)/7))*Math.max(.77,1-p.loss*.055)
h*=f*(boss?2.4:1);d*=f*(boss?1.55:1)
g.units.push({x:s>0?62:578,s,i,h,max:h,d,a,r,v,cd:.18,boss,y:Math.random()*10-5,hit:0})
}
function deploy(i){
if(g.cd[i]>0||g.end)return
if(i===5){let z=g.units.filter(u=>u.s<0&&u.h>0).sort((a,b)=>a.x-b.x)
if(!z.length)return
let x=z[0].x+22;g.cd[5]=19;fx('blast',x,185)
for(let u of z)if(Math.abs(u.x-x)<52)hurt(u,105*factor(5))
}else if(p.stage>=unlock[i]&&g.m>=stats[i][5]){
g.m-=stats[i][5];g.cd[i]=stats[i][6];spawn(i,1);fx('spawn',69,183)
}}
function hurt(u,d){
if(u.h<=0)return
u.h-=d;u.hit=.1
if(u.h<=0&&u.i!=null){
if(u.s<0){let b=[5,6,10,11,8][u.i]*(u.boss?3:1);p.gold+=b;p.kills++;g.gold+=b;g.k++;fx('coin',u.x,162,b)}
fx('death',u.x,181)
}}
function step(dt){
if(g.end)return
g.t+=dt;g.m=Math.min(100,g.m+income()*dt);g.cd=g.cd.map(c=>Math.max(0,c-dt))
if(g.t>=g.next){
let w=g.wave++,n=g.n
let lineup=[[0,0],[0,1],[2],[0,0],[1,0],[2,1],[0,1,0],[2,0]][w%8].slice()
if(n>=2&&w%3===1)lineup.push(4)
if(n>=3&&w%4===3)lineup.push(3)
if(n>=5&&w%3===2)lineup.push(0)
if(n%3===0&&w===2){spawn(2,-1,true);fx('boss')}
for(let i of lineup)spawn(i,-1)
g.next+=Math.max(4.25,6.4-.15*n-g.t*.008)
}
for(let u of [...g.bases,...g.units]){
if(u.h<=0)continue
u.cd-=dt;u.hit=Math.max(0,(u.hit||0)-dt)
let base=u.i==null,t=g.bases[u.s>0?1:0],dist=Math.abs(t.x-u.x)
for(let v of g.units)if(v.s!==u.s&&v.h>0&&Math.abs(v.x-u.x)<=dist){t=v;dist=Math.abs(v.x-u.x)}
u.walk=false
if(dist>(base?120:u.r)){
if(!base){u.walk=true;let dx=u.v*dt
for(let v of g.units)if(v.s===u.s&&v.h>0&&v!==u&&v.r<=u.r&&Math.abs(v.y-u.y)<3&&(v.x-u.x)*u.s>0&&(v.x-u.x)*u.s<8)dx=Math.min(dx,v.walk?v.v*dt:0)
u.x+=u.s*dx}
}else if(u.cd<=0){
let d=base?(u.s>0?22*factor(5):10+g.n):u.d
u.cd=base?1:u.a
fx(base||u.r>30?'shot':'hit',u.x,base?128:178+u.y,t.x,u.i,u.s)
hurt(t,d)
if(u.i===3)for(let v of g.units)if(v!==t&&v.s!==u.s&&Math.abs(v.x-t.x)<27)hurt(v,d*.65)
}}
g.units=g.units.filter(u=>u.h>0)
if(g.bases.some(b=>b.h<=0)||g.t>=150){
g.end=g.bases[0].h>0&&g.bases[1].h<=0?1:-1
if(g.end>0){p.stage++;p.loss=0;let b=50+5*g.n;p.gold+=b;g.gold+=b}
else p.loss++
}}

const key='duskguard.profile.stage25',modal=$('modal'),cards=[],desc=['Fast, cheap frontline','Long-range support','Heavy shield bearer','Fireballs hit groups','Fast melee damage','Health, arrows and fire rain','Faster mana recovery']
let mode='ready',clock=0,effects=[],speed=1,muted=false,ac,last=0,acc=0
const icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
$('full').innerHTML=icon('M2 2h8v3H5v5H2zm12 0h8v8h-3V5h-5zM2 14h3v5h5v3H2zm17 0h3v8h-8v-3h5z')
$('save').innerHTML=icon('M3 2h14l4 4v16H3zm4 2v6h9V4zm0 10v6h10v-6z')+'Save'
$('forge').innerHTML=icon('M4 2h12l5 5-5 5-4-4L3 19l-3-3L10 6 7 4 4 5z')+'Upgrades'
function audioIcon(){$('sound').innerHTML=icon('M2 9h4l6-5v16l-6-5H2z'+(muted?'M15 9l2-2 2 3 2-3 2 2-2 3 2 3-2 2-2-3-2 3-2-2 2-3z':'M15 7q6 5 0 10l-1-2q4-3 0-6zm3-4q10 9 0 18l-1-2q8-7 0-14z'))}
function tone(f,d=.1,type='triangle'){
if(muted)return
try{ac??=new AudioContext();let o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(ac.destination);o.start();o.stop(t+d)}catch{}
}
$('sound').onclick=()=>{muted=!muted;audioIcon();tone(700)}
audioIcon()
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Use your browser’s fullscreen command.')}}
function valid(q){return q&&q.version===1&&[q.stage,q.gold,q.kills,q.loss,...q.lv].every(n=>Number.isSafeInteger(n)&&n>=0)&&q.stage>0&&Array.isArray(q.lv)&&q.lv.length===7&&q.lv.every(n=>n<200)}
function save(){try{localStorage.setItem(key,JSON.stringify(p))}catch{$('saveWarn').textContent='Storage unavailable. Use Save to copy your progress.'}}
// Use the snapshot only until this branch has its own autosave.
p=JSON.parse(atob('DG1-eyJ2ZXJzaW9uIjoxLCJzdGFnZSI6MjUsImdvbGQiOjYwMCwibHYiOlsxMCwxMCw5LDgsMTAsNywxMF0sImtpbGxzIjoyMjA1LCJsb3NzIjowfQ=='.slice(4)))
try{let q=JSON.parse(localStorage.getItem(key));if(valid(q))p=q}catch{}
function message(m){$('msg').textContent=m;clearTimeout(message.timer);message.timer=setTimeout(()=>$('msg').textContent='',2400)}
fx=(kind,x,y,a,i,s)=>{
if(kind==='boss')return message('BOSS  •  The Iron Warden approaches')
if(kind==='coin'){save();tone(980)}
if(kind==='hit')tone(110,.075,'sawtooth')
if(kind==='blast')tone(65,.65,'sawtooth')
if(kind==='spawn')tone(390)
effects.push({kind,x,y,a,i,s,t:clock,life:kind==='coin'?.75:kind==='blast'?.48:.16})
}
function ready(){mode='ready';reset();effects=[];speed=1;$('msg').textContent='';$('action').innerHTML='<button class=yellow id=start>START BATTLE</button>';$('start').onclick=start;render()}
function start(){mode='play';if(g.n%3===0)message('Iron Warden arrives in wave 3');tone(300);$('action').innerHTML='<div class=row><button id=pause>Ⅱ Pause</button><button id=speed>1×</button><button id=time disabled></button></div>';$('pause').onclick=pause;$('speed').onclick=()=>{$('speed').textContent=(speed=speed===1?2:1)+'×'};render()}
function play(i){
if(modal.open||g.end)return
if(i<5&&p.stage<unlock[i])return message('Unlocks at stage '+unlock[i])
if(i===5&&!g.units.some(u=>u.s<0))return message('Wait for enemies to enter the field')
if(mode==='ready')start()
if(g.m<stats[i]?.[5])return message('Collect more mana')
deploy(i);render()
}
for(let i=0;i<6;i++){
let b=document.createElement('button');b.className='unit';b.innerHTML='<canvas></canvas><i>'+(i===5?'F':i+1)+'</i>'+(names[i]&&i<5?names[i]:'Fire rain')+'<small></small><span></span>';portrait(b.firstChild,i);b.onclick=()=>play(i);document.querySelector('footer').append(b);cards.push(b)
}
function set(id,v){let e=$(id);if(e.textContent!==String(v))e.textContent=v}
function render(){
set('gold',p.gold);set('mana',Math.floor(g.m));set('rate','+'+income().toFixed(1)+' / sec')
$('fill').style.width=g.m+'%'
let label='STAGE '+String(g.n).padStart(2,'0')+(g.n%3?'':' · BOSS')+'<strong>'+['Ember Vale','Hollow Pines','Warden’s Pass','Ashen Ridge','Cinder Keep','Iron Summit'][(g.n-1)%6]+'</strong>'
if($('stage').innerHTML!==label)$('stage').innerHTML=label
g.bases.forEach((b,i)=>{set(i?'theirHp':'ourHp',Math.max(0,Math.ceil(b.h))+' HP');$(i?'foe':'home').style.width=clamp(b.h/b.max)*100+'%'})
if($('time'))set('time',Math.max(0,Math.ceil(150-g.t))+'s')
cards.forEach((b,i)=>{
let locked=p.stage<unlock[i],poor=g.m<stats[i]?.[5],cd=g.cd[i],s=b.querySelector('small'),v=locked?'Stage '+unlock[i]:cd>0?cd.toFixed(1)+'s':i===5?'Ready':'◆ '+stats[i][5]
if(v!==s.textContent)s.textContent=v
b.className='unit'+(i===5?' spell':'')+(locked||poor?' dim':'')
b.lastChild.style.height=100*cd/(i===5?19:stats[i][6])+'%'
b.title=i===5?'Burn the leading enemy cluster · 19s cooldown':desc[i]+' · Lv '+(1+p.lv[i])+' · '+Math.round(stats[i][0]*factor(i))+' HP · '+(stats[i][1]*factor(i)/stats[i][2]).toFixed(1)+' DPS'
})
}
function popup(title,html,close=true){
modal.innerHTML='<div class=row><h2>'+title+'</h2>'+(close?'<button id=close aria-label="Close">✕</button>':'')+'</div>'+html
if(close)$('close').onclick=()=>modal.close()
if(!modal.open)modal.showModal()
}
modal.oncancel=e=>{if(g.end){e.preventDefault();finish()}}
function pause(){if(mode!=='play'||g.end||modal.open)return
popup('Battle paused','<p>Destroy Nightfall before time runs out. Gold from kills is yours to keep.</p><div class=row><button id=retreat>Retreat</button><button class=yellow id=resume>Resume</button></div>')
$('resume').onclick=()=>modal.close();$('retreat').onclick=()=>{modal.close();ready()}}
$('help').onclick=()=>popup('How to play','<p>Break the red tower within 150 seconds. Pick a unit to start or use keys 1–5. Blue mana refills as you fight. Both towers fire at nearby enemies.</p><p>Send a Guardian first, then archers behind it. Keep replacing your frontline. Press F for fire rain over the leading enemies. Save it for groups.</p><p>Every third stage has a boss. Gold from kills and victories buys permanent upgrades between battles. After a defeat the enemy gets a little weaker until you win.</p><p>Space pauses. Save includes a backup code and a way to share ideas.</p>')
function forge(){
let live=mode==='play'&&!g.end
popup('Upgrades <span class=coin>'+p.gold+'</span>',(live?'<p>Finish or retreat to spend gold.</p>':'')+names.map((name,i)=>{
let locked=p.stage<unlock[i],v=factor(i),stat=f=>i<5?Math.round(stats[i][0]*f)+' HP · '+(stats[i][1]*f/stats[i][2]).toFixed(1)+' DPS':i===5?Math.round(600*f)+' HP · '+Math.round(22*f)+' DPS':(6+3*(f-1)).toFixed(2)+' mana/s'
return '<div class=row>'+(i<5?'<canvas id=u'+i+'></canvas>':'')+'<div class=grow>'+name+' · Lv '+(p.lv[i]+1)+'<br><small>'+desc[i]+'<br>'+stat(v)+'</small></div>'+(locked?'Stage '+unlock[i]:'<button id=buy'+i+' class="coin '+(p.gold>=cost(i)&&!live?'':'dim')+'" '+(live||p.gold<cost(i)?'disabled':'')+'>'+cost(i)+'</button>')+'</div>'
}).join('')+'<p>Each level adds 16% of base stats or 0.48 mana per second.</p>')
names.forEach((_,i)=>{if(i<5)portrait($('u'+i),i);let b=$('buy'+i);if(b)b.onclick=()=>{if(live||p.gold<cost(i))return;p.gold-=cost(i);p.lv[i]++;save();tone(720,.4);if(!g.end)ready();else render();forge();$('buy'+i).parentNode.animate([{background:'#ffb73288'},{background:'transparent'}],550)}})
if(g.end)$('close').onclick=finish
}
$('forge').onclick=forge
function finish(){
let win=g.end===1
popup(win?'Victory!':g.t>=150?'Time ran out':'Westkeep fell','<p>Stage '+g.n+' · '+g.k+' enemies defeated · <span class=coin>'+g.gold+' gold earned</span></p><p>'+(win?([3,5].includes(p.stage)?names[p.stage===3?3:4]+' unlocked! ':'')+(p.stage%3===0?'The Iron Warden joins the third wave.':'Your next battle is ready.'):'Your gold is safe. Try upgrading your frontline or saving fire rain for groups.')+'</p><div class=row><button id=upgrade>Upgrades</button><button class=yellow id=next>'+(win?'Stage '+p.stage:'Retry')+'</button></div>',false)
$('upgrade').onclick=forge;$('next').onclick=()=>{modal.close();ready()}
}
$('save').onclick=()=>{
save()
popup('Save & feedback','<p>Progress autosaves in this browser. Reloading restarts the battle. Keep a copy of this code to switch browsers or restore after an update.</p><textarea id=code rows=3 aria-label="Save code"></textarea><div class=row><button id=copy>Copy save</button><button id=restore>Restore code</button></div><p id=result></p><h3>Suggest an update</h3><textarea id=idea rows=3 placeholder="What would you change?"></textarea><p>Copy your idea with your stage and levels, then paste it into our ChatGPT conversation.</p><button id=feedback>Copy feedback</button>')
$('code').value='DG1-'+btoa(JSON.stringify(p))
async function copy(el,b){el.select();try{await navigator.clipboard.writeText(el.value);b.textContent='Copied!'}catch{b.textContent=document.execCommand('copy')?'Copied!':'Select & copy manually'}}
$('copy').onclick=()=>copy($('code'),$('copy'))
$('restore').onclick=()=>{try{let v=$('code').value.trim(),q=JSON.parse(atob(v.slice(4)));if(!v.startsWith('DG1-')||!valid(q))throw Error()
if(confirm('Replace your current progress with stage '+q.stage+' and '+q.gold+' gold?')){p=q;save();modal.close();ready()}}catch{$('result').textContent='Invalid code. Your save is unchanged.'}}
$('feedback').onclick=()=>{let el=$('idea');if(!el.value.startsWith('Duskguard v1.0'))el.value='Duskguard v1.0 · Stage '+p.stage+' · '+p.gold+' gold · '+p.kills+' kills · '+p.loss+' losses this stage · '+names.map((n,i)=>n+' '+(p.lv[i]+1)).join(', ')+'\n'+el.value;copy(el,$('feedback'))}
}
document.addEventListener('keydown',e=>{
if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||modal.open)return
if(e.code==='Space'){e.preventDefault();mode==='ready'?start():pause()}
if(/^[1-5]$/.test(e.key))play(+e.key-1)
if(e.key.toLowerCase()==='f')play(5)
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function frame(ms){
let dt=Math.min(.1,(ms-last)/1000);last=ms
if(!modal.open){
clock+=dt*speed
if(mode==='play'){
acc+=dt*speed
while(acc>=1/60){step(1/60);acc-=1/60}
render()
if(g.end){save();tone(g.end>0?620:120,.75);finish()}
}
paint(clock)}
requestAnimationFrame(frame)}
ready();requestAnimationFrame(frame)

const c=document.getElementById("c"),x=c.getContext("2d"),W=480;let ship,shots=[],bombs=[],al=[],dir,sc,lives,wave,cool,keys={},state="title",touch=false,inv=0;
function newWave(){al=[];for(let r=0;r<5;r++)for(let k=0;k<9;k++)al.push({x:40+k*44,y:50+r*34,r});dir=1}
function start(){ship={x:W/2};shots=[];bombs=[];sc=0;lives=3;wave=1;cool=0;newWave();state="play";hud()}
function hud(){s.textContent=sc;l.textContent=lives;v.textContent=wave}
addEventListener("keydown",e=>{keys[e.key]=1;if([" ","ArrowLeft","ArrowRight"].includes(e.key))e.preventDefault();if(e.key==" "&&state!="play")start()});addEventListener("keyup",e=>keys[e.key]=0);
c.addEventListener("touchstart",e=>{touch=true;if(state!="play")start()});c.addEventListener("touchmove",e=>{e.preventDefault();const r=c.getBoundingClientRect();ship.x=(e.touches[0].clientX-r.left)*W/r.width});c.addEventListener("click",()=>{if(state!="play")start()});
function alien(a){const px=a.x,py=a.y;x.fillStyle=`hsl(${120+a.r*40},80%,60%)`;x.fillRect(px-12,py-6,24,12);x.fillRect(px-16,py+2,6,8);x.fillRect(px+10,py+2,6,8);x.fillStyle="#030604";x.fillRect(px-7,py-2,4,4);x.fillRect(px+3,py-2,4,4)}
function loop(){x.fillStyle="#020503";x.fillRect(0,0,W,W);for(let i=0;i<40;i++){x.fillStyle="#ffffff22";x.fillRect((i*97)%W,(i*53+performance.now()/40)%W,2,2)}
if(state=="play"){if(keys.ArrowLeft)ship.x-=5;if(keys.ArrowRight)ship.x+=5;ship.x=Math.max(16,Math.min(W-16,ship.x));cool--;
if((keys[" "]||touch)&&cool<=0){shots.push({x:ship.x,y:W-40});cool=touch?18:14}
shots.forEach(b=>b.y-=8);shots=shots.filter(b=>b.y>0);const sp=.4+wave*.15+(45-al.length)*.04;let edge=false;al.forEach(a=>{a.x+=dir*sp;if(a.x<16||a.x>W-16)edge=true});if(edge){dir*=-1;al.forEach(a=>a.y+=14)}
for(const b of shots)for(const a of al)if(Math.abs(b.x-a.x)<14&&Math.abs(b.y-a.y)<10){a.dead=b.dead=1;sc+=(5-a.r)*10;hud()}
al=al.filter(a=>!a.dead);shots=shots.filter(b=>!b.dead);if(al.length&&Math.random()<.015+wave*.005){const a=al[Math.random()*al.length|0];bombs.push({x:a.x,y:a.y})}
bombs.forEach(b=>b.y+=3+wave*.3);bombs=bombs.filter(b=>{if(b.y>W-36&&b.y<W-16&&Math.abs(b.x-ship.x)<16){if(inv<=0){lives--;inv=60;hud()}return false}return b.y<W});inv--;
if(!lives||al.some(a=>a.y>W-60))state="over";if(!al.length){wave++;newWave();hud()}}
al.forEach(alien);x.fillStyle="#4ade80";shots.forEach(b=>x.fillRect(b.x-1.5,b.y-8,3,10));x.fillStyle="#ff4d6d";bombs.forEach(b=>x.fillRect(b.x-2,b.y,4,10));
if(ship&&(inv<=0||inv%10<5)){x.fillStyle="#16a34a";x.beginPath();x.moveTo(ship.x,W-40);x.lineTo(ship.x-16,W-18);x.lineTo(ship.x+16,W-18);x.fill()}
if(state!="play"){x.fillStyle="#000a";x.fillRect(0,0,W,W);x.fillStyle="#fff";x.textAlign="center";x.font="bold 30px system-ui";x.fillText(state=="over"?"Game over":"Space Defenders",W/2,W/2-10);x.font="16px system-ui";x.fillText("Press Space, click or tap to start",W/2,W/2+22)}
requestAnimationFrame(loop)}loop();

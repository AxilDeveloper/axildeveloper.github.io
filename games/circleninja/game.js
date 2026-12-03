const c=document.getElementById("c"),x=c.getContext("2d"),W=480;let me,foes=[],t0,alive=false,spawnT,best=+localStorage.cnBest||0,last;b.textContent=best.toFixed(1);
function start(){me={x:W/2,y:W/2};foes=[];t0=last=performance.now();spawnT=0;alive=true}
function aim(e){const r=c.getBoundingClientRect(),p=e.touches?e.touches[0]:e;me.x=(p.clientX-r.left)*W/r.width;me.y=(p.clientY-r.top)*W/r.height}
c.addEventListener("mousemove",e=>alive&&aim(e));c.addEventListener("touchmove",e=>{e.preventDefault();alive&&aim(e)});c.addEventListener("click",()=>{if(!alive)start()});c.addEventListener("touchstart",e=>{if(!alive){start();aim(e)}});
function spawn(el){const side=Math.random()*4|0,r=8+Math.random()*18,sp=1.5+Math.random()*1.5+el/12;let px,py;[px,py]=[[Math.random()*W,-r],[W+r,Math.random()*W],[Math.random()*W,W+r],[-r,Math.random()*W]][side];
const a=Math.atan2(me.y-py+(Math.random()-.5)*160,me.x-px+(Math.random()-.5)*160);foes.push({x:px,y:py,r,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,h:90+Math.random()*90})}
function loop(t){const dt=t-last;last=t;x.fillStyle="#0a140d";x.fillRect(0,0,W,W);
if(alive){const el=(t-t0)/1000;s.textContent=el.toFixed(1);spawnT-=dt;if(spawnT<=0){spawn(el);spawnT=Math.max(120,700-el*18)}
foes.forEach(f=>{f.x+=f.vx;f.y+=f.vy});foes=foes.filter(f=>f.x>-60&&f.x<W+60&&f.y>-60&&f.y<W+60);
if(foes.some(f=>Math.hypot(f.x-me.x,f.y-me.y)<f.r+9)){alive=false;if(el>best){best=el;localStorage.cnBest=el;b.textContent=el.toFixed(1)}}}
foes.forEach(f=>{x.fillStyle=`hsl(${f.h},80%,60%)`;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()});
if(me){x.fillStyle="#fff";x.beginPath();x.arc(me.x,me.y,9,0,7);x.fill();x.fillStyle="#16a34a";x.fillRect(me.x-9,me.y-3,18,4)}
if(!alive){x.fillStyle="#000a";x.fillRect(0,0,W,W);x.fillStyle="#fff";x.textAlign="center";x.font="bold 28px system-ui";x.fillText(me?"Hit! Game over":"CircleNinja",W/2,W/2-10);x.font="16px system-ui";x.fillText("Click or tap to start",W/2,W/2+22)}
requestAnimationFrame(loop)}requestAnimationFrame(loop);

const c=document.getElementById("c"),x=c.getContext("2d"),Wd=10,Ht=20,Z=24;
const P=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]]];
const COL=["#4ade80","#facc15","#a855f7","#3b82f6","#f97316","#ef4444","#22c55e"];
let g,cur,sc,ln,lv,over,paused,acc=0,last=0;
function reset(){g=[...Array(Ht)].map(()=>Array(Wd).fill(0));sc=ln=0;lv=1;over=paused=false;spawn();hud()}
function spawn(){const i=Math.random()*7|0;cur={m:P[i].map(r=>[...r]),c:i+1,x:3,y:0};if(hit(cur.m,cur.x,cur.y))over=true}
function hit(m,px,py){return m.some((r,y)=>r.some((v,x)=>v&&(px+x<0||px+x>=Wd||py+y>=Ht||(py+y>=0&&g[py+y][px+x]))))}
function rot(m){return m[0].map((_,i)=>m.map(r=>r[i]).reverse())}
function lock(){cur.m.forEach((r,y)=>r.forEach((v,x)=>{if(v&&cur.y+y>=0)g[cur.y+y][cur.x+x]=cur.c}));let n=0;
for(let y=Ht-1;y>=0;y--)if(g[y].every(v=>v)){g.splice(y,1);g.unshift(Array(Wd).fill(0));n++;y++}
sc+=[0,100,300,500,800][n]*lv;ln+=n;lv=1+(ln/10|0);hud();spawn()}
function drop(){if(!hit(cur.m,cur.x,cur.y+1))cur.y++;else lock()}
function hud(){s.textContent=sc;l.textContent=ln;v.textContent=lv}
addEventListener("keydown",e=>{if(over){if(e.key==" "||e.key=="Enter")reset();return}
if(e.key=="p"||e.key=="P")paused=!paused;if(paused)return;
if(e.key=="ArrowLeft"&&!hit(cur.m,cur.x-1,cur.y))cur.x--;if(e.key=="ArrowRight"&&!hit(cur.m,cur.x+1,cur.y))cur.x++;
if(e.key=="ArrowDown")drop();if(e.key=="ArrowUp"){const r=rot(cur.m);for(const k of[0,-1,1,-2,2])if(!hit(r,cur.x+k,cur.y)){cur.m=r;cur.x+=k;break}}
if(e.key==" "){while(!hit(cur.m,cur.x,cur.y+1))cur.y++;lock()}if(e.key.startsWith("Arrow")||e.key==" ")e.preventDefault()});
function cell(px,py,ci){x.fillStyle=COL[ci-1];x.fillRect(px*Z+1,py*Z+1,Z-2,Z-2)}
function loop(t){const dt=t-last;last=t;if(!over&&!paused){acc+=dt;if(acc>Math.max(80,800-lv*70)){acc=0;drop()}}
x.fillStyle="#0a140d";x.fillRect(0,0,240,480);g.forEach((r,y)=>r.forEach((v,X)=>v&&cell(X,y,v)));
if(!over){let gy=cur.y;while(!hit(cur.m,cur.x,gy+1))gy++;x.globalAlpha=.2;cur.m.forEach((r,y)=>r.forEach((v,X)=>v&&cell(cur.x+X,gy+y,cur.c)));x.globalAlpha=1;cur.m.forEach((r,y)=>r.forEach((v,X)=>v&&cell(cur.x+X,cur.y+y,cur.c)))}
if(over||paused){x.fillStyle="#000b";x.fillRect(0,0,240,480);x.fillStyle="#fff";x.textAlign="center";x.font="bold 26px system-ui";x.fillText(over?"Game over":"Paused",120,230);x.font="14px system-ui";x.fillText(over?"Press Space to restart":"Press P to resume",120,258)}
requestAnimationFrame(loop)}
const s=document.getElementById("s"),l=document.getElementById("l"),v=document.getElementById("v");reset();requestAnimationFrame(loop);

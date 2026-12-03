const c=document.getElementById("c"),x=c.getContext("2d"),N=20,S=20;let sn,d,nd,f,sc,dead,best=+localStorage.snakeBest||0,t;
document.getElementById("b").textContent=best;
function reset(){sn=[{x:10,y:10},{x:9,y:10},{x:8,y:10}];d=nd={x:1,y:0};sc=0;dead=false;food();upd();clearInterval(t);t=setInterval(step,110)}
function food(){do f={x:Math.random()*N|0,y:Math.random()*N|0};while(sn.some(p=>p.x==f.x&&p.y==f.y))}
function upd(){document.getElementById("s").textContent=sc}
function step(){if(dead)return;if(nd.x!=-d.x||nd.y!=-d.y)d=nd;const h={x:sn[0].x+d.x,y:sn[0].y+d.y};
if(h.x<0||h.y<0||h.x>=N||h.y>=N||sn.some(p=>p.x==h.x&&p.y==h.y)){dead=true;if(sc>best){best=sc;localStorage.snakeBest=best;document.getElementById("b").textContent=best}draw();return}
sn.unshift(h);if(h.x==f.x&&h.y==f.y){sc++;upd();food()}else sn.pop();draw()}
function draw(){x.fillStyle="#0a140d";x.fillRect(0,0,400,400);x.fillStyle="#ff4d6d";x.beginPath();x.arc(f.x*S+10,f.y*S+10,8,0,7);x.fill();
sn.forEach((p,i)=>{x.fillStyle=i?"#4ade80":"#16a34a";x.fillRect(p.x*S+1,p.y*S+1,S-2,S-2)});
if(dead){x.fillStyle="#000a";x.fillRect(0,0,400,400);x.fillStyle="#fff";x.font="bold 28px system-ui";x.textAlign="center";x.fillText("Game over",200,190);x.font="16px system-ui";x.fillText("Press Space or tap to play again",200,220)}}
const K={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};
addEventListener("keydown",e=>{const k=K[e.key];if(k){e.preventDefault();nd={x:k[0],y:k[1]}}if(e.key==" "){e.preventDefault();if(dead)reset()}});
let ts;c.addEventListener("touchstart",e=>{ts=e.touches[0];if(dead)reset()});c.addEventListener("touchend",e=>{const t=e.changedTouches[0],dx=t.clientX-ts.clientX,dy=t.clientY-ts.clientY;if(Math.abs(dx)+Math.abs(dy)<20)return;nd=Math.abs(dx)>Math.abs(dy)?{x:Math.sign(dx),y:0}:{x:0,y:Math.sign(dy)}});
c.addEventListener("click",()=>{if(dead)reset()});reset();

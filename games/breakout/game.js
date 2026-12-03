const c=document.getElementById("c"),x=c.getContext("2d"),W=480,H=360,R=6,C=8,BW=56,BH=16;
let pad,ball,bricks,sc,lives,stuck,keys={},msg="";
function init(){sc=0;lives=3;bricks=[];for(let r=0;r<R;r++)for(let i=0;i<C;i++)bricks.push({x:8+i*(BW+2),y:40+r*(BH+4),r,on:1});newBall();hud()}
function newBall(){pad={x:W/2-40,w:80};ball={x:W/2,y:H-40,vx:3,vy:-4};stuck=true}
function hud(){s.textContent=sc;l.textContent=lives}
function launch(){if(msg){msg="";init();return}stuck=false}
addEventListener("keydown",e=>{keys[e.key]=1;if(e.key==" "){e.preventDefault();launch()}});addEventListener("keyup",e=>keys[e.key]=0);
function mv(cx){const r=c.getBoundingClientRect();pad.x=Math.max(0,Math.min(W-pad.w,(cx-r.left)*W/r.width-pad.w/2))}
c.addEventListener("mousemove",e=>mv(e.clientX));c.addEventListener("touchmove",e=>{e.preventDefault();mv(e.touches[0].clientX)});c.addEventListener("click",launch);c.addEventListener("touchstart",launch);
function loop(){if(keys.ArrowLeft)pad.x=Math.max(0,pad.x-7);if(keys.ArrowRight)pad.x=Math.min(W-pad.w,pad.x+7);
if(!msg){if(stuck){ball.x=pad.x+pad.w/2;ball.y=H-30}else{ball.x+=ball.vx;ball.y+=ball.vy;
if(ball.x<6||ball.x>W-6)ball.vx*=-1;if(ball.y<6)ball.vy*=-1;
if(ball.y>H-26&&ball.y<H-14&&ball.x>pad.x&&ball.x<pad.x+pad.w&&ball.vy>0){const h=(ball.x-pad.x)/pad.w-.5,sp=Math.hypot(ball.vx,ball.vy);ball.vx=sp*Math.sin(h*2.2);ball.vy=-Math.abs(sp*Math.cos(h*2.2))}
for(const b of bricks)if(b.on&&ball.x>b.x&&ball.x<b.x+BW&&ball.y>b.y-5&&ball.y<b.y+BH+5){b.on=0;ball.vy*=-1;sc+=10*(R-b.r);ball.vx*=1.01;ball.vy*=1.01;hud();break}
if(ball.y>H){lives--;hud();if(!lives)msg="Game over";else newBall()}if(bricks.every(b=>!b.on))msg="You win!"}}
x.fillStyle="#0a140d";x.fillRect(0,0,W,H);bricks.forEach(b=>{if(b.on){x.fillStyle=`hsl(${120+b.r*8},${55+b.r*5}%,${30+b.r*7}%)`;x.fillRect(b.x,b.y,BW,BH)}});
x.fillStyle="#4ade80";x.fillRect(pad.x,H-20,pad.w,8);x.fillStyle="#fff";x.beginPath();x.arc(ball.x,ball.y,6,0,7);x.fill();
if(msg){x.fillStyle="#000a";x.fillRect(0,0,W,H);x.fillStyle="#fff";x.textAlign="center";x.font="bold 30px system-ui";x.fillText(msg,W/2,H/2);x.font="16px system-ui";x.fillText("Click or Space to play again",W/2,H/2+30)}
requestAnimationFrame(loop)}
const s=document.getElementById("s"),l=document.getElementById("l");init();loop();

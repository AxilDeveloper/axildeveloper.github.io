// # wall, . target, $ box, * box on target, @ player, + player on target
const LV=[
["#####","#@$.#","#####"],
["  #####","###   #","#.@$  #","### $.#","#.##$ #","# # . ##","#$ *$$.#","#   .  #","########"],
["#######","#     #","# $.$ #","#.@ . #","#  $  #","#     #","#######"],
["  ####","###  ####","#     $ #","# #  #$ #","# . .#@ #","#########"],
["########","#      #","# .**$@#","#      #","#####  #","    ####"],
[" #######"," #     #"," # .$. #","## $@$ #","#  .$. #","#      #","########"]];
const c=document.getElementById("c"),x=c.getContext("2d");let L=0,m,w,h,p,hist,moves;
function load(){const s=LV[L];h=s.length;w=Math.max(...s.map(r=>r.length));m=[...Array(h)].map((_,y)=>[...s[y].padEnd(w)]);
m.forEach((r,y)=>r.forEach((v,X)=>{if(v=="@"||v=="+"){p={x:X,y};r[X]=v=="+"?".":" "}}));hist=[];moves=0;lv.textContent=L+1;mv.textContent=0;msg.textContent="Push every box onto a target. Arrow keys / WASD / swipe.";draw()}
const box=v=>v=="$"||v=="*",tg=v=>v=="."||v=="*";
function move(dx,dy){const a=m[p.y+dy]?.[p.x+dx];if(a===undefined||a=="#")return;
if(box(a)){const b=m[p.y+2*dy]?.[p.x+2*dx];if(b===undefined||b=="#"||box(b))return;hist.push([m.map(r=>[...r]),{...p}]);m[p.y+2*dy][p.x+2*dx]=tg(b)?"*":"$";m[p.y+dy][p.x+dx]=tg(a)?".":" "}else hist.push([m.map(r=>[...r]),{...p}]);
p.x+=dx;p.y+=dy;mv.textContent=++moves;draw();if(!m.some(r=>r.includes("$"))){msg.textContent=L<LV.length-1?"Solved! Next level…":"You solved every level! 🎉";if(L<LV.length-1)setTimeout(()=>{L++;load()},900)}}
function undo(){const s=hist.pop();if(s){[m,p]=[s[0],s[1]];mv.textContent=--moves;draw()}}
function draw(){const S=Math.floor(Math.min(400/w,400/h));x.fillStyle="#030604";x.fillRect(0,0,400,400);const ox=(400-S*w)/2,oy=(400-S*h)/2;
m.forEach((r,y)=>r.forEach((v,X)=>{const px=ox+X*S,py=oy+y*S;if(v=="#"){x.fillStyle="#1e3a2a";x.fillRect(px,py,S,S)}else if(v!=" "||1){x.fillStyle="#0a140d";x.fillRect(px,py,S,S)}
if(tg(v)){x.strokeStyle="#4ade80";x.lineWidth=3;x.beginPath();x.arc(px+S/2,py+S/2,S/5,0,7);x.stroke()}if(box(v)){x.fillStyle=v=="*"?"#22c55e":"#f59e0b";x.fillRect(px+4,py+4,S-8,S-8)}}));
x.fillStyle="#16a34a";x.beginPath();x.arc(ox+p.x*S+S/2,oy+p.y*S+S/2,S/2.6,0,7);x.fill()}
const K={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};
addEventListener("keydown",e=>{const k=K[e.key];if(k){e.preventDefault();move(...k)}if(e.key=="z")undo();if(e.key=="r")load()});
let ts;c.addEventListener("touchstart",e=>ts=e.touches[0]);c.addEventListener("touchend",e=>{const t=e.changedTouches[0],dx=t.clientX-ts.clientX,dy=t.clientY-ts.clientY;if(Math.abs(dx)+Math.abs(dy)<20)return;Math.abs(dx)>Math.abs(dy)?move(Math.sign(dx),0):move(0,Math.sign(dy))});
u.onclick=undo;rs.onclick=load;load();

const B=document.getElementById("b"),NUM=["","#4ade80","#22c55e","#f97316","#a855f7","#ef4444","#14b8a6","#fff","#aaa"];
let R,C,M,cells,first,done,flags,timer,secs;
function start(){[R,C,M]=lvl.value.split(",").map(Number);B.style.gridTemplateColumns=`repeat(${C},28px)`;B.innerHTML="";cells=[];first=true;done=false;flags=0;secs=0;clearInterval(timer);t.textContent=0;msg.textContent="Click to reveal, right-click (or long-press) to flag.";
for(let i=0;i<R*C;i++){const d=document.createElement("div");d.onclick=()=>open(i);d.oncontextmenu=e=>{e.preventDefault();flag(i)};let lp;d.ontouchstart=()=>lp=setTimeout(()=>{flag(i);lp=-1},450);d.ontouchend=e=>{if(lp==-1)e.preventDefault();clearTimeout(lp)};B.appendChild(d);cells.push({d,mine:0,open:0,flag:0,n:0})}m.textContent=M}
const nb=i=>{const r=i/C|0,c=i%C,o=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const y=r+a,x=c+b;if((a||b)&&y>=0&&x>=0&&y<R&&x<C)o.push(y*C+x)}return o};
function plant(safe){const ban=new Set([safe,...nb(safe)]);let k=0;while(k<M){const i=Math.random()*R*C|0;if(!cells[i].mine&&!ban.has(i)){cells[i].mine=1;k++}}cells.forEach((c,i)=>c.n=nb(i).filter(j=>cells[j].mine).length);timer=setInterval(()=>t.textContent=++secs,1000)}
function open(i){const c=cells[i];if(done||c.flag||c.open)return;if(first){first=false;plant(i)}
if(c.mine){c.d.classList.add("x");end(false);return}const st=[i];while(st.length){const j=st.pop(),e=cells[j];if(e.open||e.flag)continue;e.open=1;e.d.classList.add("o");if(e.n){e.d.textContent=e.n;e.d.style.color=NUM[e.n]}else st.push(...nb(j))}
if(cells.every(c=>c.open||c.mine))end(true)}
function flag(i){const c=cells[i];if(done||c.open)return;c.flag^=1;flags+=c.flag?1:-1;c.d.textContent=c.flag?"🚩":"";m.textContent=M-flags}
function end(w){done=true;clearInterval(timer);cells.forEach(c=>{if(c.mine&&!c.flag)c.d.textContent="💣"});msg.textContent=w?`You win in ${secs}s! 🎉`:"Boom! Try again."}
n.onclick=start;lvl.onchange=start;start();

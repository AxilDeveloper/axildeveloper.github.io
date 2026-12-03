const CL={RED:"#ef4444",BLUE:"#3b82f6",GREEN:"#22c55e",YELLOW:"#facc15",PURPLE:"#a855f7",ORANGE:"#f97316"},N=Object.keys(CL);
let match,sc=0,live=false,tl,t0,best=+localStorage.cmBest||0;b.textContent=best;
const pick=()=>N[Math.random()*N.length|0];
function next(){const w=pick();match=Math.random()<.5;const col=match?w:N.filter(n=>n!=w)[Math.random()*5|0];word.textContent=w;word.style.color=CL[col];tl=Math.max(900,2500-sc*60);t0=performance.now()}
function answer(a){if(!live)return;if(a===match){s.textContent=++sc;next()}else end()}
function end(){live=false;if(sc>best){best=sc;localStorage.cmBest=sc;b.textContent=sc}word.textContent="GAME OVER";word.style.color="#fff";go.hidden=false;go.textContent="Play again"}
function tick(t){if(live){const r=1-(t-t0)/tl;fill.style.width=Math.max(0,r*100)+"%";if(r<=0)end()}requestAnimationFrame(tick)}
yes.onclick=()=>answer(true);no.onclick=()=>answer(false);
addEventListener("keydown",e=>{if(e.key=="ArrowRight")answer(true);if(e.key=="ArrowLeft")answer(false)});
go.onclick=()=>{sc=0;s.textContent=0;live=true;go.hidden=true;next()};requestAnimationFrame(tick);

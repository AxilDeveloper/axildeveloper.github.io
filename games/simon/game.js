const pads=[...document.querySelectorAll("#pad div")],F=[330,262,392,196];let seq=[],pos=0,busy=true,ac,best=+localStorage.simonBest||0;b.textContent=best;
function tone(i,ms){try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=F[i];g.gain.value=.15;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+ms/1000)}catch(e){}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function flash(i,ms=350){pads[i].classList.add("lit");tone(i,ms);await wait(ms);pads[i].classList.remove("lit")}
async function next(){busy=true;seq.push(Math.random()*4|0);r.textContent=seq.length;msg.textContent="Watch…";await wait(600);const sp=Math.max(180,420-seq.length*15);for(const i of seq){await flash(i,sp);await wait(120)}pos=0;busy=false;msg.textContent="Your turn!"}
pads.forEach((p,i)=>p.onclick=async()=>{if(busy)return;flash(i,200);if(i!==seq[pos]){busy=true;const s=seq.length-1;if(s>best){best=s;localStorage.simonBest=s;b.textContent=s}msg.textContent=`Wrong! You reached round ${seq.length}.`;go.textContent="Play again";go.hidden=false;return}
if(++pos===seq.length){busy=true;await wait(500);next()}});
go.onclick=()=>{seq=[];go.hidden=true;next()};

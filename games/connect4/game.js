const c=document.getElementById("c"),x=c.getContext("2d"),R=6,C=7,S=70;let g,over,hover=-1,busy;
function reset(){g=[...Array(R)].map(()=>Array(C).fill(0));over=busy=false;msg.textContent="You are red. Click a column to drop a disc.";draw()}
const row=(b,col)=>{for(let r=R-1;r>=0;r--)if(!b[r][col])return r;return -1};
function win(b,p){for(let r=0;r<R;r++)for(let k=0;k<C;k++)for(const[dr,dk]of[[0,1],[1,0],[1,1],[1,-1]]){let n=0;for(let i=0;i<4;i++){const y=r+dr*i,z=k+dk*i;if(y<0||y>=R||z<0||z>=C||b[y][z]!==p)break;n++}if(n==4)return true}return false}
function score(b){let s=0;const L=(a)=>{const ai=a.filter(v=>v==2).length,hu=a.filter(v=>v==1).length,e=a.filter(v=>!v).length;if(ai==4)s+=1000;else if(ai==3&&e==1)s+=6;else if(ai==2&&e==2)s+=2;if(hu==3&&e==1)s-=8;};
for(let r=0;r<R;r++)s+=b[r][3]==2?3:0;for(let r=0;r<R;r++)for(let k=0;k<C;k++)for(const[dr,dk]of[[0,1],[1,0],[1,1],[1,-1]]){const a=[];for(let i=0;i<4;i++){const y=r+dr*i,z=k+dk*i;if(y<0||y>=R||z<0||z>=C)break;a.push(b[y][z])}if(a.length==4)L(a)}return s}
function mm(b,d,al,be,max){if(win(b,2))return 100000+d;if(win(b,1))return -100000-d;const cols=[3,2,4,1,5,0,6].filter(k=>row(b,k)>=0);if(!d||!cols.length)return score(b);
let best=max?-1e9:1e9;for(const k of cols){const r=row(b,k);b[r][k]=max?2:1;const v=mm(b,d-1,al,be,!max);b[r][k]=0;if(max){best=Math.max(best,v);al=Math.max(al,v)}else{best=Math.min(best,v);be=Math.min(be,v)}if(al>=be)break}return best}
function ai(){let bk=3,bv=-1e9;for(const k of[3,2,4,1,5,0,6]){const r=row(g,k);if(r<0)continue;g[r][k]=2;const v=mm(g,5,-1e9,1e9,false);g[r][k]=0;if(v>bv){bv=v;bk=k}}return bk}
function play(k,p){const r=row(g,k);if(r<0)return false;g[r][k]=p;if(win(g,p)){over=true;msg.textContent=p==1?"You win! 🎉":"Computer wins!"}else if(g[0].every(v=>v)){over=true;msg.textContent="Draw!"}draw();return true}
function draw(){x.fillStyle="#14532d";x.fillRect(0,0,490,420);for(let r=0;r<R;r++)for(let k=0;k<C;k++){x.fillStyle=["#030604","#ef4444","#facc15"][g[r][k]];if(!g[r][k]&&k==hover&&!over)x.fillStyle="#0f2a1a";x.beginPath();x.arc(k*S+35,r*S+35,28,0,7);x.fill()}}
const colAt=e=>{const b=c.getBoundingClientRect();return Math.floor((e.clientX-b.left)/b.width*C)};
c.onmousemove=e=>{hover=colAt(e);draw()};c.onmouseleave=()=>{hover=-1;draw()};
c.onclick=e=>{if(over||busy)return;if(!play(colAt(e),1)||over)return;busy=true;msg.textContent="Computer is thinking…";setTimeout(()=>{play(ai(),2);busy=false;if(!over)msg.textContent="Your turn."},250)};
n.onclick=reset;reset();

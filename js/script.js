const canvas=document.querySelector("#matrix");
const ctx=canvas.getContext("2d");
const speed=document.querySelector("#speed");
const density=document.querySelector("#density");
const glow=document.querySelector("#glow");
const toggle=document.querySelector("#toggle");
const restart=document.querySelector("#restart");
const glyphs="アカサタナハマヤラワガザダバパ012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ:・.=*+-<>|";
let fontSize=16,columns=0,drops=[],running=true,raf=0,last=0;

function resetDrops(){
  columns=Math.ceil(innerWidth/fontSize);
  drops=Array.from({length:columns},()=>Math.random()*-innerHeight/fontSize*1.5);
}
function resize(){
  const dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.floor(innerWidth*dpr);canvas.height=Math.floor(innerHeight*dpr);
  canvas.style.width=innerWidth+"px";canvas.style.height=innerHeight+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  fontSize=innerWidth<600?14:16;resetDrops();
  document.querySelector("#resolution").textContent=`${innerWidth} × ${innerHeight} DISPLAY`;
}
function draw(time=0){
  if(!running)return;
  const delay=Math.max(16,115-Number(speed.value)*9);
  if(time-last>=delay){
    ctx.fillStyle="rgba(0,5,2,.075)";ctx.fillRect(0,0,innerWidth,innerHeight);
    ctx.font=`${fontSize}px monospace`;
    const level=Number(glow.value);ctx.shadowBlur=level*2.2;ctx.shadowColor=`rgba(57,255,136,${level/10})`;
    for(let i=0;i<drops.length;i++){
      if(Math.random()>Number(density.value)/10)continue;
      const x=i*fontSize,y=drops[i]*fontSize;
      ctx.fillStyle=Math.random()>.975?"#eafff1":`rgba(57,255,136,${.45+Math.random()*.55})`;
      ctx.fillText(glyphs[Math.floor(Math.random()*glyphs.length)],x,y);
      if(y>innerHeight&&Math.random()>.975)drops[i]=0;
      drops[i]+=.45+Number(speed.value)*.09;
    }
    ctx.shadowBlur=0;last=time;
  }
  raf=requestAnimationFrame(draw);
}
function pause(){running=false;cancelAnimationFrame(raf);toggle.textContent="▶ Resume rain"}
function play(){if(running)return;running=true;toggle.textContent="Ⅱ Pause rain";raf=requestAnimationFrame(draw)}
toggle.addEventListener("click",()=>running?pause():play());
restart.addEventListener("click",()=>{ctx.clearRect(0,0,innerWidth,innerHeight);resetDrops();if(!running)play()});
density.addEventListener("input",()=>{document.querySelector("#density-out").value=density.value;resetDrops()});
speed.addEventListener("input",()=>document.querySelector("#speed-out").value=speed.value);
glow.addEventListener("input",()=>document.querySelector("#glow-out").value=glow.value);
document.querySelector("#show-title").addEventListener("change",e=>document.querySelector(".hero").hidden=!e.target.checked);
addEventListener("resize",resize);
resize();raf=requestAnimationFrame(draw);

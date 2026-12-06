const screens=[...document.querySelectorAll(".screen")];
let current=0;
const labels=["INTRODUCTION","THE PERSON","THINGS I'VE NOTICED","OUR STORY","THE SOUNDTRACK","FRENCH LESSONS","STILL TO COME","THE LETTER"];
const progress=document.getElementById("progress");
const count=document.getElementById("chapterCount");
const prev=document.getElementById("prev"),next=document.getElementById("next");
function showScreen(index){
  current=Math.max(0,Math.min(screens.length-1,index));
  screens.forEach((s,i)=>{s.classList.toggle("active",i===current);});
  count.textContent=`${labels[current]} · ${String(current).padStart(2,"0")} / 07`;
  progress.style.width=(current/7*100)+"%";
  prev.disabled=current===0;next.disabled=current===screens.length-1;
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>showScreen(Number(b.dataset.next))));
prev.addEventListener("click",()=>showScreen(current-1));
next.addEventListener("click",()=>showScreen(current+1));
document.querySelectorAll("[data-reveal]").forEach(b=>b.addEventListener("click",()=>{
  const el=document.getElementById(b.dataset.reveal);el.classList.toggle("show");
  b.querySelector("span").textContent=el.classList.contains("show")?"−":"＋";
}));
const starThoughts={
 star1:"I like that you come across as genuine. It makes being around you feel easy, because I don't feel like I'm trying to work out which version of you I'm getting.",
 star2:"I admire that you want to create, explore and make things happen. I hope you never lose that curious part of yourself.",
 star3:"You're expressive and articulate, and you have a way with words. Even when we disagree or go deep into a conversation, I appreciate that you actually engage.",
 star4:"I notice the way you seem to reserve your affection for people who genuinely matter to you. I respect that more than you probably realise."
};
document.querySelectorAll("[data-star]").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".star-card").forEach(x=>x.classList.remove("selected"));
  b.classList.add("selected");document.getElementById("starReveal").textContent=starThoughts[b.dataset.star];
}));
document.getElementById("translationOne").addEventListener("click",()=>{
  const t=document.getElementById("translationText");t.classList.toggle("show");
  document.getElementById("translationOne").innerHTML=t.classList.contains("show")?"Hide translation <span>↟</span>":"Reveal translation <span>✦</span>";
});
document.getElementById("openLetter").addEventListener("click",()=>{
  document.getElementById("openLetter").classList.add("open");
  document.getElementById("letterPaper").classList.add("show");
  document.querySelector(".envelope-hint").textContent="A little something I wanted you to read.";
  setTimeout(()=>document.getElementById("finale").classList.add("show"),900);
  document.getElementById("openLetter").scrollIntoView({behavior:"smooth",block:"center"});
});
document.getElementById("restart").addEventListener("click",()=>{document.getElementById("letterPaper").classList.remove("show");document.getElementById("finale").classList.remove("show");document.getElementById("openLetter").classList.remove("open");showScreen(0);});
let audioContext=null, ambienceNodes=null;
document.getElementById("soundToggle").addEventListener("click",async()=>{
  const b=document.getElementById("soundToggle"),label=document.getElementById("soundLabel");
  const on=b.getAttribute("aria-pressed")==="true";
  if(on){
    if(ambienceNodes){ambienceNodes.master.gain.setTargetAtTime(0,audioContext.currentTime,.5);setTimeout(()=>{ambienceNodes?.oscillators.forEach(o=>o.stop());ambienceNodes=null;},1800);}
    b.setAttribute("aria-pressed","false");label.textContent="Sound off";return;
  }
  try{
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx){label.textContent="Audio unavailable";return;}
    audioContext=audioContext||new AudioCtx();await audioContext.resume();
    const master=audioContext.createGain();master.gain.setValueAtTime(0,audioContext.currentTime);master.gain.setTargetAtTime(.025,audioContext.currentTime,.9);master.connect(audioContext.destination);
    const filter=audioContext.createBiquadFilter();filter.type="lowpass";filter.frequency.value=420;filter.connect(master);
    const oscillators=[110,164.81,220].map((hz,i)=>{const o=audioContext.createOscillator(),g=audioContext.createGain();o.type="sine";o.frequency.value=hz;o.detune.value=i===1?3:-2;g.gain.value=i===0?.42:.16;o.connect(g);g.connect(filter);o.start();return o;});
    ambienceNodes={master,oscillators};b.setAttribute("aria-pressed","true");label.textContent="Atmosphere on";
  }catch(e){label.textContent="Audio unavailable";}
});
// Tiny decorative stars, generated locally.
const stars=document.getElementById("stars");
for(let i=0;i<65;i++){const s=document.createElement("i");s.className="star-dot";s.style.left=(Math.random()*100)+"%";s.style.top=(Math.random()*100)+"%";s.style.animationDelay=(Math.random()*4)+"s";s.style.opacity=(.15+Math.random()*.5).toFixed(2);stars.appendChild(s);}
showScreen(0);

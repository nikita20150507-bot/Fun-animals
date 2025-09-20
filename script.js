"use strict";

/* --- SETTINGS --- */
const RECENT_MEMORY = 3; // анти-повтор

/* LINKS */
const TPT_URL = "https://www.teacherspayteachers.com/Store/Alma-English";
document.getElementById("moreBtn").href = TPT_URL;

/* ANIMALS (14 images) */
const animals = [
  {src:"https://assets.codepen.io/15152117/IMG_5458.jpeg"}, // Froguppy
  {src:"https://assets.codepen.io/15152117/IMG_5457.jpeg"}, // Bearmacaw
  {src:"https://assets.codepen.io/15152117/IMG_5456.jpeg"}, // Ele-lizardbird
  {src:"https://assets.codepen.io/15152117/IMG_5455.jpeg"}, // Catfish
  {src:"https://assets.codepen.io/15152117/B0114899-052C-49D8-8AC1-87228A4CEACF.png"}, // Deerfly
  {src:"https://assets.codepen.io/15152117/11A20E97-2E7E-49B7-9E7E-42E8B31422CA.png"}, // Chamape
  {src:"https://assets.codepen.io/15152117/260B97ED-EA84-44CD-AC2D-39B68587B38A.png"}, // Walrion
  {src:"https://assets.codepen.io/15152117/632D3190-3666-4BC9-BCD3-343ED5B0D65A.png"}, // Wolfparrot
  {src:"https://assets.codepen.io/15152117/2D07B188-D60E-4A6F-869B-90D54ADF4BB3.png"}, // Dragomimi
  {src:"https://assets.codepen.io/15152117/6B85194C-2211-49C2-B2CF-846AF74E256B.png"}, // Pengurtle
  {src:"https://assets.codepen.io/15152117/5A7B93A5-D588-481C-9BC1-2002EF962F21.png"}, // Crocosheep
  {src:"https://assets.codepen.io/15152117/339CFA97-F13C-4B17-A7B6-84C81EE6CFB2.png"}, // Zebrowlbat
  {src:"https://assets.codepen.io/15152117/66ADCAA6-A3F5-4487-B6B5-CA77D898E2AB.png"}, // Sharklionbat
  {src:"https://assets.codepen.io/15152117/3A0B9BC8-14F4-47EB-8DD6-D3A78B89CD13.png"}  // Foxgirapea
];

/* QUESTIONS — FULL LISTS (35 + 35 + 35) */
/* Speaking (35) */
const QUESTIONS_SPEAKING = [
  "What is this animal’s favorite food?",
  "Where does this animal sleep?",
  "What sound does this animal make?",
  "What is this animal afraid of?",
  "What is this animal’s favorite color?",
  "Can this animal swim?",
  "Can this animal fly?",
  "What toy does this animal like?",
  "Does this animal have a best friend? Who?",
  "What is this animal’s name?",
  "Can this animal dance? How?",
  "What is this animal’s favorite song?",
  "Does this animal like the sun or the rain?",
  "Can this animal play football?",
  "What does this animal eat for breakfast?",
  "What is this animal’s favorite drink?",
  "Can this animal ride a bicycle?",
  "Does this animal like ice cream? What flavor?",
  "Where does this animal go on holiday?",
  "What is this animal’s favorite game?",
  "Can this animal sing? What song?",
  "What is this animal’s favorite fruit?",
  "Is this animal big or small?",
  "Can this animal jump high?",
  "What makes this animal laugh?",
  "What is this animal’s favorite sport?",
  "Can this animal draw? What picture?",
  "What is this animal’s favorite movie/cartoon?",
  "Does this animal like to wear a hat?",
  "Can this animal fly to the moon?",
  "What is this animal’s favorite holiday (Christmas, Halloween…)?",
  "Can this animal play an instrument? Which one?",
  "Does this animal like to dance in the rain?",
  "What is this animal’s favorite book?",
  "What is this animal’s favorite place to play?"
];

/* Creative / Action (35) */
const QUESTIONS_CREATIVE = [
  "Give this animal a funny name.",
  "Draw this animal’s house.",
  "Pretend you are this animal. Walk and talk like it.",
  "Make the sound of this animal.",
  "Draw what this animal eats.",
  "Think of two sentences about this animal and say them.",
  "Write two sentences about this animal.",
  "Pretend this animal is your pet. What do you do together?",
  "Make a short story about this animal.",
  "Draw this animal’s family.",
  "Pretend this animal is a baby. What does it look like?",
  "Imagine this animal is very big. What happens?",
  "Imagine this animal is very small. What happens?",
  "Draw this animal’s favorite toy.",
  "Pretend to be scared like this animal.",
  "Pretend this animal can fly. Show how.",
  "Pretend this animal can swim. Show how.",
  "Make a funny face like this animal.",
  "Invent a magic power for this animal.",
  "Draw a picture of this animal’s bed.",
  "Draw what this animal eats for breakfast.",
  "Pretend you are teaching this animal to dance.",
  "Pretend you are teaching this animal to talk.",
  "Make two sentences: “This animal can … / This animal can’t …”.",
  "Act out this animal running.",
  "Act out this animal sleeping.",
  "Pretend this animal is your teacher. What does it say?",
  "Pretend this animal is your friend. What do you say?",
  "Imagine this animal at school. What does it do?",
  "Draw this animal’s favorite food.",
  "Imagine this animal at a birthday party. What does it do?",
  "Pretend this animal is singing. Show us.",
  "Pretend this animal is playing football. Show us.",
  "Pretend this animal is laughing. Show us.",
  "Make up a funny dance for this animal."
];

/* Would you rather (35) */
const QUESTIONS_RATHER = [
  "Would this animal rather eat pizza or ice cream? Why?",
  "Would this animal rather sleep in a bed or in a cave? Why?",
  "Would this animal rather live in the jungle or in the city? Why?",
  "Would this animal rather fly to the moon or swim in the ocean? Why?",
  "Would this animal rather eat carrots or cookies? Why?",
  "Would this animal rather wear a hat or sunglasses? Why?",
  "Would this animal rather play football or dance? Why?",
  "Would this animal rather drink juice or milk? Why?",
  "Would this animal rather go to school or stay home? Why?",
  "Would this animal rather ride a bicycle or drive a car? Why?",
  "Would this animal rather go on holiday to the beach or the mountains? Why?",
  "Would this animal rather eat watermelon or bananas? Why?",
  "Would this animal rather sleep all day or play all day? Why?",
  "Would this animal rather sing a song or draw a picture? Why?",
  "Would this animal rather play in the rain or in the snow? Why?",
  "Would this animal rather eat spaghetti or hamburgers? Why?",
  "Would this animal rather read a book or watch a cartoon? Why?",
  "Would this animal rather have wings or a long tail? Why?",
  "Would this animal rather swim in a pool or in the ocean? Why?",
  "Would this animal rather play hide-and-seek or tag? Why?",
  "Would this animal rather go to the zoo or to the park? Why?",
  "Would this animal rather wear boots or flip-flops? Why?",
  "Would this animal rather eat chocolate or cheese? Why?",
  "Would this animal rather take a nap or go for a run? Why?",
  "Would this animal rather go camping or to a hotel? Why?",
  "Would this animal rather eat apples or grapes? Why?",
  "Would this animal rather play with a ball or with blocks? Why?",
  "Would this animal rather be very big or very small? Why?",
  "Would this animal rather have a birthday party or a picnic? Why?",
  "Would this animal rather eat ice cream in summer or in winter? Why?",
  "Would this animal rather go on a bus or on a train? Why?",
  "Would this animal rather eat pancakes or popcorn? Why?",
  "Would this animal rather live in a castle or in a treehouse? Why?",
  "Would this animal rather play in the sand or in the grass? Why?",
  "Would this animal rather eat candy or vegetables? Why?"
];

/* MODES */
const MODES = {
  speaking:{label:"SPEAKING QUESTIONS", arr:QUESTIONS_SPEAKING},
  creative:{label:"CREATIVE / ACTION",  arr:QUESTIONS_CREATIVE},
  rather:{label:"WOULD YOU RATHER…?",   arr:QUESTIONS_RATHER},
};

/* STATE */
let currentMode="speaking";
let recentAnimals=[], recentQuestions=[];
let timerActive=false, timerId=null, timeLeft=0;

/* SHORTCUTS */
const $=s=>document.querySelector(s);

/* ELEMENTS */
const screenMenu=$("#screenMenu");
const screenGame=$("#screenGame");
const animalImg=$("#animalImg");
const questionBox=$("#questionBox");
const modeChip=$("#modeChip");
const burst=$("#burst");
const timerBox=$("#timerBox");
const timerBtn=$("#timerBtn");

/* SCREENS */
function setScreen(name){
  const showMenu=(name==="menu");
  screenMenu.hidden=!showMenu;
  screenGame.hidden=showMenu;
  screenMenu.setAttribute("aria-hidden",(!showMenu).toString());
  screenGame.setAttribute("aria-hidden",(showMenu).toString());
}

/* PICK with anti-repeat */
function pickRandom(arr,recent){
  let idx;
  if(arr.length<=1) return 0;
  do{ idx=Math.floor(Math.random()*arr.length); }
  while(recent.includes(idx) && arr.length>RECENT_MEMORY);
  recent.push(idx);
  if(recent.length>RECENT_MEMORY) recent.shift();
  return idx;
}

/* AUTO-RESIZE */
function autoResize(el,maxPx=32,minPx=14,step=2){
  el.style.fontSize=maxPx+"px";
  const shrink=()=>{
    let size=parseInt(getComputedStyle(el).fontSize,10);
    while(el.scrollHeight>el.clientHeight && size>minPx){
      size-=step; el.style.fontSize=size+"px";
    }
  };
  requestAnimationFrame(shrink);
}

/* SPINNERS */
function spinPicture(){
  const idx=pickRandom(animals,recentAnimals);
  animalImg.src=animals[idx].src;
  doBurst();
}
function spinQuestion(){
  const arr=MODES[currentMode].arr;
  const idx=pickRandom(arr,recentQuestions);
  questionBox.classList.remove("fade"); void questionBox.offsetWidth;
  questionBox.textContent=arr[idx];
  questionBox.classList.add("fade");
  autoResize(questionBox,32,14,2);
}
function shuffleAll(){ spinPicture(); spinQuestion(); }

/* STARS */
function doBurst(){
  burst.innerHTML="";
  for(let i=0;i<20;i++){
    const s=document.createElement("div");
    s.className="spark";
    s.textContent=["✨","★","✦","✧","✺"][i%5];
    const ang=Math.random()*Math.PI*2, dist=40+Math.random()*120;
    const x=Math.cos(ang)*dist, y=Math.sin(ang)*dist;
    s.style.setProperty("--tx",x+"px"); s.style.setProperty("--ty",y+"px");
    s.style.left="50%"; s.style.top="50%";
    s.style.fontSize=(14+Math.random()*14)+"px";
    burst.appendChild(s);
  }
  setTimeout(()=>burst.innerHTML="",1000);
}

/* TIMER */
function toggleTimer(){
  if(timerActive){
    clearInterval(timerId); timerActive=false;
    timerBox.textContent="00"; timerBox.classList.remove("red");
    timerBtn.textContent="⏱ Start Timer";
  }else{
    timeLeft=60; timerBox.textContent=timeLeft; timerBox.classList.remove("red");
    timerBtn.textContent="⏱ Stop Timer"; timerActive=true;
    timerId=setInterval(()=>{
      timeLeft--; timerBox.textContent=timeLeft<10?"0"+timeLeft:String(timeLeft);
      if(timeLeft<=0){
        clearInterval(timerId); timerActive=false; timerBox.textContent="00";
        timerBox.classList.add("red"); timerBtn.textContent="⏱ Start Timer";
      }
    },1000);
  }
}
timerBtn.addEventListener("click",toggleTimer);
timerBox.addEventListener("click",toggleTimer);

/* BACKGROUND scatter */
(function scatter(){
  const bg=document.getElementById("bgAnimals");
  const N=24;
  for(let i=0;i<N;i++){
    const idx=Math.floor(Math.random()*animals.length);
    const img=document.createElement("img");
    img.src=animals[idx].src;
    img.style.left=(Math.random()*100)+"%";
    img.style.top =(Math.random()*100)+"%";
    img.style.setProperty("--rot",Math.floor(Math.random()*360)+"deg");
    bg.appendChild(img);
  }
})();

/* NAVIGATION */
document.querySelectorAll(".mode-card").forEach(b=>{
  b.addEventListener("click",()=>{
    currentMode=b.dataset.mode;
    modeChip.textContent=MODES[currentMode].label;
    setScreen("game");
    spinPicture(); spinQuestion();
  });
});
document.getElementById("backToMenu").addEventListener("click",()=>setScreen("menu"));
document.getElementById("spinPic").addEventListener("click",spinPicture);
document.getElementById("spinQ").addEventListener("click",spinQuestion);
document.getElementById("shuffleAll").addEventListener("click",shuffleAll);

/* MODAL */
const guide=document.getElementById("guideModal");
document.getElementById("guideBtn").addEventListener("click",()=>guide.classList.add("show"));
document.getElementById("closeGuide").addEventListener("click",()=>guide.classList.remove("show"));
guide.addEventListener("click",e=>{ if(e.target===guide) guide.classList.remove("show"); });

/* PRELOAD */
animals.forEach(a=>{ const i=new Image(); i.src=a.src; });

/* INIT */
document.addEventListener("DOMContentLoaded",()=>setScreen("menu"));
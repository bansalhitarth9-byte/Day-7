const music = new Audio("music.mp3");

music.loop = true;
music.volume = 0.4;

const memories = [
"⭐ Har memory tumhare saath special hai.",
"💜 Tumhari smile kisi bhi din ko better bana deti hai.",
"🌌 Thank you for always being yourself.",
"✨ I hope tumhare saare dreams poore ho.",
"🎂 Ready for your final surprise?"
];

function startStory(){
  
  music.play().catch(() => {});

const glass = document.querySelector(".glass");

glass.innerHTML = `

<h2 id="story"></h2>

<br>

<div id="starsBox"></div>

`;

typeWriter(
document.getElementById("story"),
"Har baar jab main night sky dekhti hoon... mujhe kuch special memories yaad aati hain. Har star ek memory hai. Un sab par click karo... 💜",
35,
showStars
);

}

function showStars(){

const box = document.getElementById("starsBox");

for(let i=0;i<5;i++){

const star=document.createElement("div");

star.className="memoryStar";

star.innerHTML="⭐";

star.onclick=function(){

alert(memories[i]);

star.style.opacity=".3";

star.style.pointerEvents="none";

checkFinish();

};

box.appendChild(star);

}

}

function checkFinish(){

const left=document.querySelectorAll(".memoryStar:not([style*='pointer-events: none'])");

if(left.length===0){

setTimeout(showCake,800);

}

}

function showCake(){

document.querySelector(".glass").innerHTML=`

<h1>🎂</h1>

<h2>Happy Birthday Parth 💜</h2>

<p class="subtitle">

Ab candle par click karke wish maango...

</p>

<button onclick="finalWish()">

🕯️ Blow Candle

</button>

`;

}

function finalWish(){

document.querySelector(".glass").innerHTML=`

<h1>🎉 HAPPY BIRTHDAY 🎉</h1>

<h2 style="color:#d8b4fe;">Parth 💜</h2>

<p class="subtitle">

I love you so much 😘 

m tumse itna pyaar krti hu tum soch nhi skte 

tum meri life ke sbse pyare bandar jese prayani ho

mera chota sa bandar😂

happy birthday mere laadesar🫂💋

</p>

`;

createConfetti();

}

function createConfetti(){

for(let i=0;i<80;i++){

let c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(c);

setTimeout(()=>c.remove(),5000);

}

}

function typeWriter(el,text,speed,callback){

el.innerHTML="";

let i=0;

function type(){

if(i<text.length){

el.innerHTML+=text.charAt(i);

i++;

setTimeout(type,speed);

}else{

if(callback) callback();

}

}

type();

}
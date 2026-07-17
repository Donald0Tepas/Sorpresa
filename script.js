
//===========================
// GLOBOS
//===========================

const balloons = document.getElementById("balloons");

const colors = [
"#ff4f8b",
"#ffb347",
"#87ceeb",
"#98fb98",
"#ff69b4",
"#ffd700",
"#da70d6",
"#40e0d0"
];

for(let i=0;i<25;i++){

let b=document.createElement("div");

b.className="balloon";

b.style.left=Math.random()*100+"%";

b.style.animationDuration=(10+Math.random()*10)+"s";

b.style.animationDelay=Math.random()*10+"s";

b.style.background=colors[Math.floor(Math.random()*colors.length)];

balloons.appendChild(b);

}

//===========================
// CORAZONES
//===========================

const hearts=document.getElementById("hearts");

function createHeart(){

let h=document.createElement("div");

h.className="heart";

h.innerHTML="❤";

h.style.left=Math.random()*100+"%";

h.style.animationDuration=(6+Math.random()*5)+"s";

h.style.fontSize=(15+Math.random()*25)+"px";

hearts.appendChild(h);

setTimeout(()=>{

h.remove();

},12000);

}

setInterval(createHeart,350);

//===========================
// PETALOS
//===========================

const petals=document.getElementById("petals");

function createPetal(){

let p=document.createElement("div");

p.className="petal";

p.innerHTML="🌸";

p.style.left=Math.random()*100+"%";

p.style.animationDuration=(7+Math.random()*8)+"s";

p.style.fontSize=(18+Math.random()*18)+"px";

petals.appendChild(p);

setTimeout(()=>{

p.remove();

},15000);

}

setInterval(createPetal,450);

//===========================
// REGALO
//===========================

const gift=document.getElementById("gift");

const letter=document.getElementById("letter");

let opened=false;

gift.addEventListener("click",()=>{

if(opened) return;

opened=true;

gift.classList.add("open");

setTimeout(()=>{

letter.classList.add("showLetter");

launchConfetti();

showVideo();

startFireworks();

},900);

});

//===========================
// CONFETTI
//===========================

function launchConfetti(){

confetti({

particleCount:250,

spread:180,

origin:{y:0.6}

});

}

//===========================
// YOUTUBE
//===========================

let player;

function onYouTubeIframeAPIReady(){

player=new YT.Player('youtube-player',{

height:'180',

width:'320',

videoId:'5QNXO5MGBEA',

playerVars:{

autoplay:1,

controls:1,

rel:0,

playsinline:1

},

events:{

'onReady':function(){

// listo

}

}

});

}

function showVideo(){

document
.getElementById("youtube-player")
.classList
.add("showVideo");

if(player){

player.playVideo();

}

}

//===========================
// FUEGOS ARTIFICIALES
//===========================

function startFireworks(){

setInterval(()=>{

confetti({

particleCount:100,

angle:60,

spread:60,

origin:{x:0}

});

confetti({

particleCount:100,

angle:120,

spread:60,

origin:{x:1}

});

},1800);

}

//===========================
// BRILLOS EXTRA
//===========================

setInterval(()=>{

confetti({

particleCount:20,

spread:360,

startVelocity:12,

ticks:60,

origin:{

x:Math.random(),

y:Math.random()

}

});

},3000);

//===========================
// MENSAJE
//===========================

console.log("❤️ Feliz cumpleaños Mi Amada Novia ❤️");
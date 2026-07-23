const noBtn=document.getElementById("noBtn");
const yesBtn=document.getElementById("yesBtn");
const success=document.getElementById("success");
const card=document.getElementById("mainCard");

const hearts=document.querySelector(".hearts");



// Floating Hearts

setInterval(()=>{

const heart=document.createElement("span");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*40)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

},300);




// Move NO Button

document.addEventListener("mousemove",(e)=>{

const rect=noBtn.getBoundingClientRect();

const distance=Math.hypot(

e.clientX-(rect.left+rect.width/2),

e.clientY-(rect.top+rect.height/2)

);

if(distance<120){

const maxX=window.innerWidth-noBtn.offsetWidth-20;

const maxY=window.innerHeight-noBtn.offsetHeight-20;

const x=Math.random()*maxX;

const y=Math.random()*maxY;

noBtn.style.left=x+"px";

noBtn.style.top=y+"px";

}

});




// YES Button

yesBtn.onclick=()=>{

card.style.display="none";

success.style.display="block";

startFireworks();

};




// FIREWORKS

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

let particles=[];

function createFirework(){

const x=Math.random()*canvas.width;

const y=Math.random()*canvas.height/2;

for(let i=0;i<120;i++){

particles.push({

x:x,

y:y,

dx:(Math.random()-0.5)*8,

dy:(Math.random()-0.5)*8,

life:100,

color:`hsl(${Math.random()*360},100%,60%)`

});

}

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach((p,index)=>{

ctx.beginPath();

ctx.arc(p.x,p.y,3,0,Math.PI*2);

ctx.fillStyle=p.color;

ctx.fill();

p.x+=p.dx;

p.y+=p.dy;

p.life--;

if(p.life<=0){

particles.splice(index,1);

}

});

requestAnimationFrame(animate);

}

animate();

function startFireworks(){

setInterval(createFirework,500);

}




window.onresize=()=>{

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

};
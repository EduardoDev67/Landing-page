const title = "Feliz Dia das Mulheres, meu amor ❤️";

let i = 0;

function typing(){

if(i < title.length){

document.getElementById("title").innerHTML += title.charAt(i);

i++;

setTimeout(typing,80);

}

}

typing();



document.getElementById("btn").onclick = () => {

document.querySelectorAll(".hidden").forEach(el => {

el.classList.add("show");

});

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

};



const images = document.querySelectorAll(".grid img");

const modal = document.getElementById("modal");

const modalImg = document.getElementById("modalImg");

const close = document.getElementById("close");


images.forEach(img=>{

img.onclick=()=>{

modal.style.display="flex";

modalImg.src=img.src;

}

});


close.onclick=()=>{

modal.style.display="none";

};


const loveBtn = document.getElementById("loveBtn");

loveBtn.onclick=()=>{

const msg = document.getElementById("loveMessage");

msg.innerHTML="Você é a mulher mais incrível do mundo para mim ❤️";

for(let i=0;i<30;i++){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize="24px";

heart.style.animation="up 3s linear";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),3000);

}

};
const texts=[
"Web Developer 💻",
"Network Engineer 🌐",
"Tech Enthusiast ⚡",
"Problem Solver 🧠"
];

let i=0,c=0,del=false;

function typing(){
const el=document.getElementById("typing");

if(!del){
el.innerHTML=texts[i].substring(0,c++);
}else{
el.innerHTML=texts[i].substring(0,c--);
}

if(!del && c>texts[i].length){
del=true;
setTimeout(typing,1000);
return;
}

if(del && c===0){
del=false;
i=(i+1)%texts.length;
}

setTimeout(typing,100);
}

typing();

function scrollToContact(){
document.getElementById("contact").scrollIntoView({behavior:"smooth"});
}

function sendMsg(e){
e.preventDefault();
alert("Pesan terkirim 😌🔥");
}

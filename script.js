
const words=[
"AI Enthusiast",
"Full Stack Developer",
"UI/UX Designer",
"Graphics & Multimedia Student"
];

let i=0;
setInterval(()=>{
document.getElementById("typing").textContent=words[i];
i=(i+1)%words.length;
},1800);

const reveals=document.querySelectorAll(".reveal");
window.addEventListener("scroll",()=>{
reveals.forEach(r=>{
const top=r.getBoundingClientRect().top;
if(top<window.innerHeight-100){
r.classList.add("active");
}
});
});

const glow=document.querySelector(".cursor-glow");
document.addEventListener("mousemove",(e)=>{
glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";
});

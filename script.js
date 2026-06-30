// Smooth Scroll
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();

        let id = this.getAttribute("href");

        if(id !== "#"){
            document.querySelector(id).scrollIntoView({
                behavior:"smooth"
            });
        }
    });
});

// Reveal Animation
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0px)";
        }
    });
});

cards.forEach(card=>{
    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition=".8s";
    observer.observe(card);
});

// Welcome Message
window.onload = ()=>{
    console.log("Welcome to Nexon Industries");
};
// Loader
window.addEventListener("load",function(){
setTimeout(()=>{
document.getElementById("loader").style.display="none";
},1500);
});

// Scroll Button
const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}
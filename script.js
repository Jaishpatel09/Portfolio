const menuBtn = document.getElementById("menuBtn");
const nav =document.querySelector("nav");

menuBtn.addEventListener("click",()=>{
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach((link)=>{
    link.addEventListener("click",()=>{
        nav.classList.remove("open");
    });
});

// Smooth Scrolling

const internalLinks = document.querySelectorAll('a[href^="#"]');
internalLinks.forEach((anchor)=>{
    anchor.addEventListener("click",function(e){
        const targetId = this.getAttribute("href");
        if(targetId==="#") return;

        const targetSection = document.querySelector(targetId);
        if(targetSection){
            e.preventDefault();
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


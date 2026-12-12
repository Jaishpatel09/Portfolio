const menuBtn = document.getElementById("menuBtn");
const nav =document.querySelector("nav");

menuBtn.addEventListener("click",()=>{
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach((link)=>{
    link.addEventListener("click",()=>{
        nav.classList.remove("open");
        menuBtn.textContent = "☰";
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

// Active NavBar Scroll-Spy
const sections = document.querySelectorAll("section[id] , header[id]");
const allNavLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{
    let currentId = "home";

    sections.forEach((section)=>{
        const sectionTop = section.offsetTop - 130;
        if(window.scrollY >= sectionTop){
            currentId = section.getAttribute("id");
        }
    });

    allNavLinks.forEach((link)=>{
        link.classList.remove("active");
        if(link.getAttribute("href") === `#${currentId}`){
            link.classList.add("active");
        }
    });
});
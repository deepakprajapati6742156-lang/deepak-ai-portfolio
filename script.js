/* ==========================================
            TYPING ANIMATION
========================================== */

const roles = [
    "Python Developer",
    "AI Enthusiast",
    "Web Developer",
    "Future AI Engineer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect(){

    const currentRole = roles[roleIndex];

    if(!isDeleting){

        typingText.textContent = currentRole.substring(0,charIndex+1);

        charIndex++;

        if(charIndex === currentRole.length){

            isDeleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }

    else{

        typingText.textContent = currentRole.substring(0,charIndex-1);

        charIndex--;

        if(charIndex===0){

            isDeleting=false;

            roleIndex++;

            if(roleIndex>=roles.length){

                roleIndex=0;

            }

        }

    }

    setTimeout(typeEffect,isDeleting?60:120);

}

typeEffect();


/* ==========================================
            DARK MODE
========================================== */

const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("light")){

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

    else{

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

    }

});

/* ==========================================
            AI POPUP
========================================== */

const aiButton = document.querySelector(".ai-btn");
const aiPopup = document.getElementById("aiPopup");
const closeAI = document.querySelector(".close-ai");

aiButton.addEventListener("click", () => {

    aiPopup.classList.add("show");

    speak(
        "Hello, welcome to Deepak Prajapati's portfolio. I am Hanuman AI. Feel free to explore my skills, projects and education."
    );

});

closeAI.addEventListener("click", () => {

    aiPopup.classList.remove("show");

});

window.addEventListener("click", (e) => {

    if(e.target === aiPopup){

        aiPopup.classList.remove("show");

    }

});

/* ==========================================
            AI VOICE
========================================== */

function speak(text){

    const speech = new SpeechSynthesisUtterance(text);

    speech.rate = 1;

    speech.pitch = 1;

    speech.volume = 1;

    speech.lang = "en-IN";

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(speech);

}

/* ==========================================
        SCROLL REVEAL
========================================== */

const sections = document.querySelectorAll(
    ".about, .skills, .projects, .education, .contact"
);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("reveal-active");

        }

    });

},{
    threshold:0.2
});

sections.forEach(section=>{

    section.classList.add("reveal");

    observer.observe(section);

});

/* ==========================================
        SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* ==========================================
        ACTIVE NAVBAR
========================================== */

const navLinks = document.querySelectorAll(".nav-menu a");
const allSections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    allSections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

/* ==========================================
        AI LINK VOICE
========================================== */

const aiLinks = document.querySelectorAll(".ai-link");

aiLinks.forEach(link => {

    link.addEventListener("click", () => {

        const message = link.dataset.message;

        speak(message);

    });

});

/* ==========================================
        HAMBURGER MENU
========================================== */

const menuToggle = document.querySelector(".menu-toggle");

const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", ()=>{

    navMenu.classList.toggle("active");

});

/* ==========================================
            LOADER
========================================== */

window.addEventListener("load", ()=>{

    const loader = document.getElementById("loader");

    setTimeout(()=>{

        loader.classList.add("loader-hide");

    },1000);

});

/* ==========================================
        SCROLL PROGRESS BAR
========================================== */

window.addEventListener("scroll", ()=>{

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.querySelector(".scroll-progress").style.width =
        progress + "%";

});

/* ==========================================
        CURSOR GLOW
========================================== */

const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

/* ==========================
      AI LOADING SCREEN
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const loadingText = document.getElementById("loading-text");

    const messages = [
        "Initializing AI...",
        "Loading Portfolio...",
        "Preparing Experience...",
        "Welcome Deepak!"
    ];

    let index = 0;

    const textInterval = setInterval(() => {

        index++;

        if (index < messages.length) {
            loadingText.textContent = messages[index];
        }

    }, 800);

    setTimeout(() => {

        clearInterval(textInterval);

        loader.classList.add("hide");

        document.body.style.overflow = "auto";

    }, 3600);

});


/* Page scroll lock while loading */

document.body.style.overflow = "hidden";

/* ==========================
        BACKGROUND PARTICLES
========================== */

const particleContainer = document.getElementById("particles");

for(let i = 0; i < 40; i++){

    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration = (4 + Math.random() * 6) + "s";

    particle.style.animationDelay = Math.random() * 5 + "s";

    particle.style.opacity = Math.random();

    particle.style.transform = `scale(${0.5 + Math.random()})`;

    particleContainer.appendChild(particle);

}

/* ==========================
        CUSTOM CURSOR
========================== */

const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove",(e)=>{

    dot.style.left=e.clientX+"px";
    dot.style.top=e.clientY+"px";

    outline.style.left=e.clientX+"px";
    outline.style.top=e.clientY+"px";

});

/* ==========================
        CURSOR HOVER EFFECT
========================== */

const hoverItems = document.querySelectorAll(
"a, button, .skill-card, .project-card, .education-card, .contact-card"
);

hoverItems.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        dot.classList.add("hover");
        outline.classList.add("hover");

    });

    item.addEventListener("mouseleave",()=>{

        dot.classList.remove("hover");
        outline.classList.remove("hover");

    });

});

/* ==========================
    CLICK RIPPLE EFFECT
========================== */

document.addEventListener("click",(e)=>{

    const ripple=document.createElement("span");

    ripple.classList.add("ripple");

    ripple.style.left=e.clientX+"px";
    ripple.style.top=e.clientY+"px";

    document.body.appendChild(ripple);

    setTimeout(()=>{

        ripple.remove();

    },600);

});

/* ==========================
        SCROLL REVEAL
========================== */

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section=>{

        const windowHeight = window.innerHeight;

        const revealTop = section.getBoundingClientRect().top;

        if(revealTop < windowHeight - 120){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();
// ============================
// Typing Effect
// ============================

const roles = [
    "Python Developer",
    "AI Enthusiast",
    "Web Developer",
    "BCA Student"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.querySelector(".hero-text h2");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingElement.textContent = currentRole.substring(0, charIndex++);
    } else {

        typingElement.textContent = currentRole.substring(0, charIndex--);
    }

    let speed = deleting ? 50 : 120;

    if (!deleting && charIndex === currentRole.length + 1) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ============================
// Scroll Reveal Animation
// ============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold:0.2
});

sections.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(50px)";
    section.style.transition="1s";

    observer.observe(section);

});


// ============================
// Navbar Active Link
// ============================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(l=>l.classList.remove("active"));

        link.classList.add("active");

    });

});


// ============================
// Button Animation
// ============================

const btn = document.querySelector(".btn");

btn.addEventListener("mouseover",()=>{

    btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseout",()=>{

    btn.style.transform="scale(1)";

});


// ============================
// Page Load Animation
// ============================

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});
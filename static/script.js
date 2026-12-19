// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// Close menu after clicking a navigation link
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


// Typing animation
const typingElement = document.getElementById("typing-text");

const roles = [
    "Computer Science Student",
    "Python Programmer",
    "Web Developer",
    "Technology Enthusiast"
];

let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {

    const current = roles[roleIndex];

    typingElement.textContent = current.substring(0, letterIndex);

    if (!deleting && letterIndex < current.length) {

        letterIndex++;

        setTimeout(typeRole, 85);

    } else if (!deleting) {

        deleting = true;

        setTimeout(typeRole, 1300);

    } else if (letterIndex > 0) {

        letterIndex--;

        setTimeout(typeRole, 38);

    } else {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        setTimeout(typeRole, 350);

    }
}

typeRole();


// Scroll reveal animation
const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {

    revealObserver.observe(element);

});


// Reading progress bar
const progressBar = document.getElementById("scroll-progress");

function updateProgress() {

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progressBar.style.width = `${progress}%`;

}

window.addEventListener("scroll", updateProgress, {
    passive: true
});

updateProgress();


// Highlight the navigation link for the visible section
const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(item => {

                item.classList.toggle(
                    "active",
                    item.getAttribute("href") === `#${entry.target.id}`
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {

    sectionObserver.observe(section);

});


// Automatic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();
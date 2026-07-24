// ===============================
// NORTHPEAK DIGITAL
// Premium JavaScript
// ===============================

// ---------- Dark Mode ----------

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("light-mode")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});

// ---------- Scroll Progress ----------

const progressBar = document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";
});

// ---------- Back To Top ----------

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ---------- Animated Counters ----------

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = +counter.dataset.target;

        let current = 0;

        const speed = target / 120;

        const update = () => {

            current += speed;

            if (current < target) {

                counter.textContent = Math.ceil(current);

                requestAnimationFrame(update);

            } else {

                counter.textContent = target;

            }

        };

        update();

        counterObserver.unobserve(counter);

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

// ---------- FAQ ----------

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if (answer.style.maxHeight) {

            answer.style.maxHeight = null;

        } else {

            document.querySelectorAll(".faq-answer").forEach(item => {

                item.style.maxHeight = null;

            });

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});

// ---------- Contact Form ----------

const form = document.getElementById("contactForm");

const successMessage =
document.getElementById("successMessage");

form.addEventListener("submit", function(e){

    e.preventDefault();

    successMessage.textContent =
    "✅ Thank you! Your message has been sent successfully.";

    form.reset();

});

// ---------- Scroll Reveal ----------

const reveals = document.querySelectorAll(
".service-card, .timeline-card, .stat-card, .testimonial-card, .price-card"
);

const revealObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.15
});

reveals.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(40px)";

    card.style.transition=".7s ease";

    revealObserver.observe(card);

});

// ---------- Mobile Menu ----------

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("show");

});
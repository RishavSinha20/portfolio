const phrases = [
    "scalable backend systems",
    "distributed infrastructure",
    "event-driven architectures",
    "high performance services"
];

const typingElement =
    document.getElementById("typing");

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {

    const currentPhrase =
        phrases[phraseIndex];

    if (!deleting) {

        typingElement.textContent =
            currentPhrase.substring(
                0,
                charIndex + 1
            );

        charIndex++;

        if (
            charIndex ===
            currentPhrase.length
        ) {

            deleting = true;

            setTimeout(type, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentPhrase.substring(
                0,
                charIndex - 1
            );

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            phraseIndex =
                (phraseIndex + 1) %
                phrases.length;
        }
    }

    setTimeout(
        type,
        deleting ? 50 : 100
    );
}

type();

// About photo slider
(() => {
    const slides = Array.from(document.querySelectorAll(".about-slide"));
    const dots = Array.from(document.querySelectorAll(".slider-dot"));
    const counter = document.getElementById("slide-counter");
    const previous = document.getElementById("slide-prev");
    const next = document.getElementById("slide-next");
    const slider = document.querySelector(".photo-slider");

    if (!slides.length || !previous || !next || !slider) return;

    let activeIndex = 0;
    let intervalId = null;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function showSlide(index) {
        activeIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeIndex));
        dots.forEach((dot, i) => {
            dot.classList.toggle("is-active", i === activeIndex);
            dot.setAttribute("aria-pressed", String(i === activeIndex));
        });
        if (counter) counter.textContent = `0${activeIndex + 1} / 0${slides.length}`;
    }

    function stopAutoPlay() {
        if (intervalId) window.clearInterval(intervalId);
        intervalId = null;
    }

    function startAutoPlay() {
        stopAutoPlay();
        if (!reducedMotion && slides.length > 1) {
            intervalId = window.setInterval(() => showSlide(activeIndex + 1), 5500);
        }
    }

    previous.addEventListener("click", () => { showSlide(activeIndex - 1); startAutoPlay(); });
    next.addEventListener("click", () => { showSlide(activeIndex + 1); startAutoPlay(); });
    dots.forEach(dot => dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.slide));
        startAutoPlay();
    }));
    slider.addEventListener("mouseenter", stopAutoPlay);
    slider.addEventListener("mouseleave", startAutoPlay);
    slider.addEventListener("focusin", stopAutoPlay);
    slider.addEventListener("focusout", startAutoPlay);

    showSlide(0);
    startAutoPlay();
})();

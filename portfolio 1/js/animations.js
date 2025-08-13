// Scroll Reveal Animation
const reveals = document.querySelectorAll(".reveal, .fade-up");

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 50;
    reveals.forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add("visible");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Typewriter Effect (Optional for Hero)
const typeRotator = document.getElementById("type-rotator");
if (typeRotator) {
    const items = ["secure, reliable systems", "beautiful UIs", "scalable backends"];
    let index = 0;
    setInterval(() => {
        typeRotator.textContent = items[index];
        index = (index + 1) % items.length;
    }, 2500);
}

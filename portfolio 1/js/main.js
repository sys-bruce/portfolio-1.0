// Theme Toggle
document.getElementById("theme-toggle")?.addEventListener("click", () => {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
});

// Back to Top Button
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        toTop.style.display = "block";
    } else {
        toTop.style.display = "none";
    }
});
toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Contact Form Submission
document.getElementById("contactForm")?.addEventListener("submit", e => {
    e.preventDefault();
    alert("Your message has been sent!");
});

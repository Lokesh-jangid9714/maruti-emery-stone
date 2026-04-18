// ===============================
// SCROLL ANIMATION (SMOOTH + OPTIMIZED)
// ===============================

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target); // animate only once
    }
  });
}, {
  threshold: 0.2
});

reveals.forEach(el => observer.observe(el));


// ===============================
// HERO SLIDER (SAFE + SMOOTH)
// ===============================

const slides = document.querySelectorAll(".slide");
let index = 0;

if (slides.length > 0) {
  slides[0].classList.add("active"); // ensure first slide is visible

  setInterval(() => {
    slides[index].classList.remove("active");

    index = (index + 1) % slides.length;

    slides[index].classList.add("active");
  }, 4000); // slower = more premium feel
}
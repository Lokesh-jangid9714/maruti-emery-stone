// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.2
});

reveals.forEach(el => observer.observe(el));


// ===============================
// HERO TEXT ANIMATION
// ===============================

window.addEventListener("load", () => {
  const hero = document.querySelector(".hero-left");
  if (hero) {
    hero.classList.add("active");
  }
});


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.95)";
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
  } else {
    navbar.style.background = "rgba(0,0,0,0.85)";
    navbar.style.boxShadow = "none";
  }
});


// ===============================
// IMAGE CLICK DROPDOWN MENU
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    // Select all product images that have the trigger class
    const productImages = document.querySelectorAll('.product-trigger');

    productImages.forEach(img => {
        img.addEventListener('click', function() {
            // Find the parent card of the clicked image
            const card = this.closest('.card');
            
            // Find the dropdown list inside that specific card
            const dropdownList = card.querySelector('.dropdown-list');
            
            // Toggle the 'open' class to show/hide the list
            dropdownList.classList.toggle('open');
        });
    });
});
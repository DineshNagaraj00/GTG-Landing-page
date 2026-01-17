const navToggle = document.querySelector("#navToggle");
const navMenu = document.querySelector(".nav-menu");
const navClose = document.querySelector("#navClose");
const navOverlay = document.querySelector("#navOverlay");

navToggle.addEventListener("click", () => {
  navMenu.classList.add("active");
  navOverlay.classList.add("active");
  document.body.classList.add("nav-open");
});

navClose.addEventListener("click", () => {
  navMenu.classList.remove("active");
  navOverlay.classList.remove("active");
  document.body.classList.remove("nav-open");
});

navOverlay.addEventListener("click", () => {
  navMenu.classList.remove("active");
  navOverlay.classList.remove("active");
  document.body.classList.remove("nav-open");
});

document.addEventListener("DOMContentLoaded", function () {
  let slideIndex = 0;
  const slides = document.querySelectorAll(".thumbs img");
  const dots = document.querySelectorAll(".dot");

  function showSlide(index) {
    if (slides.length === 0) return;

    if (index >= slides.length) slideIndex = 0;
    else if (index < 0) slideIndex = slides.length - 1;
    else slideIndex = index;

    slides.forEach((img) => (img.style.display = "none"));
    dots.forEach((dot) => dot.classList.remove("active"));

    slides[slideIndex].style.display = "block";
    if (dots[slideIndex]) {
      dots[slideIndex].classList.add("active");
    }
  }

  const nextBtn = document.querySelector(".arrow.right");
  const prevBtn = document.querySelector(".arrow.left");

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      slideIndex++;
      showSlide(slideIndex);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      slideIndex--;
      showSlide(slideIndex);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      slideIndex = i;
      showSlide(slideIndex);
    });
  });

  showSlide(slideIndex);
});

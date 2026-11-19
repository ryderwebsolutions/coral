const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelectorAll(".slideshow").forEach((slideshow) => {
  const slides = [...slideshow.querySelectorAll("figure")];
  const status = slideshow.querySelector(".slide-status");
  const controls = slideshow.querySelector(".slideshow-controls");
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== current;
    });
    status.textContent = `${slides[current].querySelector("figcaption").textContent} · ${current + 1} / ${slides.length}`;
  }

  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-direction]");
    if (!button) return;
    showSlide(current + (button.dataset.direction === "next" ? 1 : -1));
  });

  showSlide(0);
  controls.hidden = false;
});

document.querySelector("#year").textContent = new Date().getFullYear();

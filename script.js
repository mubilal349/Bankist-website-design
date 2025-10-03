"use strict";
// Change the custom css property
// document.documentElement.style.setProperty("--color-primary", "orange");

const btnscrollTo = document.querySelector(".btn--scroll-to");
const section1 = document.getElementById("section--1");

const showModal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnClosemodal = document.querySelector(".close-modal");
const btnOpenmodal = document.querySelectorAll(".show-modal");

const Tabs = document.querySelectorAll(".operations__tab");
const tabContainer = document.querySelector(".operations__tab-container");
const tabContent = document.querySelectorAll(".operations__content");

const nav = document.querySelector(".nav");

const Header = document.querySelector(".header");

const allSections = document.querySelectorAll(".section");

const imgTargets = document.querySelectorAll("img[data-src]");

btnscrollTo.addEventListener("click", function () {
  const s1coords = section1.getBoundingClientRect();
  // When scrolling
  //   window.scrollTo(
  //     s1coords.left + window.pageXOffset,
  //     s1coords.top + window.pageYOffset
  //   );
  //   window.scrollTo({
  //     left: s1coords.left + window.pageXOffset,
  //     top: s1coords.top + window.pageYOffset,
  //     behavior: "smooth",
  //   });

  section1.scrollIntoView({ behavior: "smooth" });
});

// Theme toggle
const themeToggle = document.querySelector(".theme-toggle");
const rootElement = document.documentElement;

const updateThemeToggleIcon = () => {
  if (!themeToggle) return;
  const isDark = rootElement.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
};

// Apply stored theme preference
(() => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark") rootElement.classList.add("dark");
  updateThemeToggleIcon();
})();

themeToggle &&
  themeToggle.addEventListener("click", () => {
    const isDark = rootElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeToggleIcon();
  });

//Adding an events
// const alertH1 = (e) => {
//   alert("You are enter an alert section");
// };

// const h1 = document.querySelector("h1");

// h1.addEventListener("mouseenter", alertH1);

// h1.onmouseenter = function (e) {
//   alert("Onmouseenter");
// };

// setTimeout(() => h1.removeEventListener("mouseenter", alertH1), 3000);

// When user click on open Account button , the script will show

const openModal = (e) => {
  e.preventDefault();
  showModal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = () => {
  showModal.classList.add("hidden");
  overlay.classList.add("hidden");
};

btnOpenmodal.forEach((btn) => btn.addEventListener("click", openModal));
btnClosemodal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !showModal.classList.contains("hidden")) {
    closeModal();
  }
});

// Page navigation

document.querySelector(".nav__links").addEventListener("click", function (e) {
  e.preventDefault();

  //Matching strategy

  if (e.target.classList.contains("nav__link")) {
    const id = e.target.getAttribute("href");

    document.querySelector(id).scrollIntoView({
      behavior: "smooth",
    });
  }
});

// Going downwards : 1 ) Child

// const h1 = document.querySelector("h1");
// console.log(h1.querySelectorAll(".highlight"));
// console.log(h1.childNodes);

// h1.firstElementChild.style.color = "white";
// h1.lastElementChild.style.color = "orangered";

const h4 = document.querySelector("h4");
h4.firstElementChild.style.color = "orange";
h4.firstElementChild.style.setProperty("text-decoration", "underline");

// Going upwards : 2 ) parent

// h1.closest(".header").style.background = "var(--gradient-secondary)";

// Tab component
tabContainer.addEventListener("click", (e) => {
  const clicked = e.target.closest(".operations__tab");
  console.log(clicked);

  // Guard class
  if (!clicked) return;

  // Remove the active class
  Tabs.forEach((t) => t.classList.remove("operations__tab--active"));
  tabContent.forEach((c) => c.classList.remove("operations__content--active"));

  //Active tab
  clicked.classList.add("operations__tab--active");

  //Activate content area
  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add("operations__content--active");
});

// Menu fade animation

const HandelOver = (e) => {
  // console.log(this);
  if (e.target.classList.contains("nav__link")) {
    const link = e.target;
    const siblings = link.closest(".nav").querySelectorAll(".nav__link");
    const logo = link.closest(".nav").querySelector("img");

    siblings.forEach((el) => {
      if (el !== link) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
};

// Passing "argument" to event handler

nav.addEventListener("mouseover", HandelOver.bind(0.5));
nav.addEventListener("mouseout", HandelOver.bind(1));

// Navigation sticky : intersection Observer API

const stickyNav = (entries) => {
  const [entry] = entries;

  if (!entry.isIntersecting) nav.classList.add("sticky");
  else nav.classList.remove("sticky");
};

// Account for nav height when triggering sticky state
const navHeight = nav.getBoundingClientRect().height;
const headerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`,
});
headerObserver.observe(Header);

//Reveal sections

const revealSections = (entries, observer) => {
  const [entry] = entries;

  if (!entry.isIntersecting) return;

  entry.target.classList.remove("section--hidden");
  observer.unobserve(entry.target);
};

const sectionObserver = new IntersectionObserver(revealSections, {
  root: null,
  threshold: 0.15,
});

allSections.forEach((section) => {
  sectionObserver.observe(section);
  section.classList.add("section--hidden");
});

// Lazy img loading

const loadImg = (entries, observer) => {
  const [entry] = entries;

  if (!entry.isIntersecting) return;

  // Replace src with data-src
  entry.target.src = entry.target.dataset.src;

  entry.target.addEventListener("load", function () {
    entry.target.classList.remove("lazy-img");

    observer.unobserve(entry.target);
  });
};

const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
});

imgTargets.forEach((img) => {
  imgObserver.observe(img);
});

// Slider component
const slides = document.querySelectorAll(".slide");
const btnLeft = document.querySelector(".slider__btn--left");
const btnRight = document.querySelector(".slider__btn--right");
const dotContainer = document.querySelector(".dots");

let currentSlide = 0;
const maxSlide = slides.length;

// Create dots
slides.forEach((_, i) => {
  dotContainer.insertAdjacentHTML(
    "beforeend",
    `<div class="dots__dot" data-slide="${i}"></div>`
  );
});
const dots = document.querySelectorAll(".dots__dot");

const activateDot = (slide) => {
  dots.forEach((dot) => dot.classList.remove("dots__dot--active"));
  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add("dots__dot--active");
};

const goToSlide = (slide) => {
  slides.forEach((s, i) => {
    s.style.transform = `translateX(${100 * (i - slide)}%)`;
  });
  activateDot(slide);
};

const nextSlide = () => {
  currentSlide = (currentSlide + 1) % maxSlide;
  goToSlide(currentSlide);
};

const prevSlide = () => {
  currentSlide = (currentSlide - 1 + maxSlide) % maxSlide;
  goToSlide(currentSlide);
};

// Event listeners
btnRight.addEventListener("click", nextSlide);
btnLeft.addEventListener("click", prevSlide);

dotContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("dots__dot")) {
    const { slide } = e.target.dataset;
    currentSlide = +slide;
    goToSlide(currentSlide);
  }
});

// Init
goToSlide(0);

//typed Js
const result = new Typed(".multipleText", {
  strings: [
    "Mechanical Engineer",
    "Mechanical Designer",
    "Maintenance Planner",
    "Home Designer",
    "Web Developer",
  ],
  typeSpeed: 150,
  backSpedd: 75,
  backDelay: 1000,
  loop: true,
});

// scroll section active Link //
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".nav li a");
window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
        .querySelector(".nav li a[href*=" + id + "]")
        .classList.add("active");
      });
    }
  });
};

// Setting Navbar and hamburger menu untuk responsive media //
const hamburger = document.querySelector(".hamburger");
const aside = document.querySelector(".aside");

hamburger.addEventListener("click", mobileMenu);

function mobileMenu() {
  // e.preventDefault();
    hamburger.classList.toggle("active");
    aside.classList.toggle("active");
}


// when we click on hamburger icon its close 

const navLink = document.querySelectorAll(".nav-link");
navLink.forEach(n => n.addEventListener("click", closeMenu));

function closeMenu() {
  // e.preventDefault();
    hamburger.classList.remove("active");
    aside.classList.remove("active");
    // navLink.classList.toggle("active");
}



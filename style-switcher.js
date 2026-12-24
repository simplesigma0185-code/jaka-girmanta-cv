// Toggle style  Switcher
const styleSwitcherToggle = document.querySelector(".setting");

styleSwitcherToggle.addEventListener("click", () => {
  document.querySelector(".styleSwitcher").classList.toggle("open");
});

// Hide style Switcher on scroll
window.addEventListener("scroll", () => {
  if (document.querySelector(".styleSwitcher").classList.contains("open")) {
    document.querySelector(".styleSwitcher").classList.remove("open");
  }
});

// Themes Color
const altStyle = document.querySelectorAll(".alt-style");

function setActiveStyle(color) {
  altStyle.forEach((style) => {
    if (color === style.getAttribute("title")) {
      style.removeAttribute("disabled");
    } else {
      style.setAttribute("disabled", "true");
    }
  });
}

// Dark mode
const nightMode = document.querySelector(".sun");
const sunMode = document.querySelector(".moon");

nightMode.addEventListener("click", () => {
  document.querySelector(".moon").classList.toggle("active");
  document.querySelector(".sun").classList.toggle("active");
  document.body.classList.toggle("dark");
});

sunMode.addEventListener("click", () => {
  document.querySelector(".sun").classList.remove("active");
  document.querySelector(".moon").classList.remove("active");
  document.body.classList.remove("dark");
});

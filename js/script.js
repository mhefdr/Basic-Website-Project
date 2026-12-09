//Developer: Michael Heflin-Williams
// Implementing Interactive Behaviors within the project code to make it functional and actionable.
function toggleMenu() {
  const menu = document.getElementById("navMenu");
  const toggle = document.querySelector(".menu-toggle");
  menu.classList.toggle("active");
  if (menu.classList.contains("active")) {
    toggle.textContent = "✕";
  } else {
    toggle.textContent = "☰";
  }
}
// Load Hero Section 1st
fetch("./sections/hero.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("hero-section").innerHTML = data;
  });
// Load CTA Section
fetch("./sections/cta.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("cta-section").innerHTML = data;
  });

// Content Load Error Handling 2nd
function loadSection(elementId, filePath) {
  fetch(filePath)
    .then(function (response) {
      return response.text();
    })
    .then(function (data) {
      document.getElementById(elementId).innerHTML = data;
    })
    .catch(function (error) {
      console.log("Error loading section:", error);
    });
}
// Got rid of the . before the sections link
loadSection("hero-section", "sections/hero.html");
loadSection("cta-section", "sections/cta.html");

// Sticky Navbar Scroll Effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-floating");
  } else {
    navbar.classList.remove("navbar-floating");
  }
});

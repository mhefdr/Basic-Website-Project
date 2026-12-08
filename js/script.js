//Developer: Michael Heflin-Williams
//Implementing Interactive Behaviors withing the project code to make it functional an actionable.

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

//Load hero Section First
fetch(".sections/hero.html") // URL is messed up?
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("hero-section").innerHTML = data;
  });
//Load CTA section
fetch(".sections/cta.html") // URL is messed up?
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("cta-section").innerHTML = data;
  });
//Content Load Error Handling (2nd)
function loadSection(elementID, filePath) {
  fetch(filePath)
    .then(function (response) {
      return response.text();
    })
    .then(function (data) {
      document.getElementById(elementID).innerHTML = data;
    })
    .catch(function (error) {
      console.log("Error Loading Section:", error);
    });
}
loadSection("hero-section", "sections/hero.html");
loadSection("cta-section", "sections/cta.html");

//Sticky Navbar Scroll Effect (We want the navbar to stay put but always scrolling to happen)
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-floating");
  } else {
    navbar.classList.remove("navbar-floating");
  }
});

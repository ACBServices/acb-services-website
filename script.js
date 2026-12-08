// ACB Services website scripts

// PHONE MENU: opens and closes the menu when the button is tapped
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {

  menuToggle.addEventListener("click", function () {
    const isOpen = navbar.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // close the menu after a link is tapped
  document.querySelectorAll(".main-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      navbar.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", false);
      menuToggle.setAttribute("aria-label", "Open menu");
    });
  });

}

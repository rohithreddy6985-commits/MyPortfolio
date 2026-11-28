const menuButton = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

// Open and close mobile navigation
menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
});

// Close navigation after clicking a link
const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    });
});

console.log("Rohith's Portfolio loaded successfully!");
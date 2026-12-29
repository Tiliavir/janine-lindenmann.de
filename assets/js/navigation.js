/* --------------------------------- */
/* Open and Close Main Nav on Mobile */
/* --------------------------------- */

// identify the toggle switch HTML element
const navToggle = document.querySelector("#nav-toggle");
const navMenu = document.querySelector("#site-nav");

// close the nav menu
const closeNav = () => {
    navMenu.classList.remove("banner__nav--open");
    navToggle.title = "Navigation öffnen";
    navToggle.setAttribute("aria-label", "Navigation öffnen");
    navToggle.setAttribute("aria-expanded", "false");
};

// open the nav menu
const openNav = () => {
    navMenu.classList.add("banner__nav--open");
    navToggle.title = "Navigation schließen";
    navToggle.setAttribute("aria-label", "Navigation schließen");
    navToggle.setAttribute("aria-expanded", "true");
};

// listen for click on menu button to open/close nav
navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navMenu.classList.contains("banner__nav--open") ? closeNav() : openNav();
});

// listen for click outside nav to close nav
document.addEventListener("click", (e) => {
    if (
        navMenu.classList.contains("banner__nav--open") &&
        !navMenu.contains(e.target)
    ) {
        closeNav();
    }
});

// listen for Escape to close nav and return to the menu button
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("banner__nav--open")) {
        closeNav();
        navToggle.focus();
    }
});

// listen for tab out of nav to close nav
document.addEventListener("keyup", (e) => {
    if (
        e.key === "Tab" &&
        navMenu.classList.contains("banner__nav--open") &&
        !navMenu.contains(document.activeElement)
    ) {
        closeNav();
    }
    if (navMenu.contains(document.activeElement)) {
        openNav();
    }
});

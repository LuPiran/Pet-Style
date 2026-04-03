const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeMenu = document.getElementById("close-menu");
const menuOverlay = document.getElementById("menu-overlay");

menuBtn.addEventListener("click", () => {
  sideMenu.classList.remove("-translate-x-full");
});

closeMenu.addEventListener("click", () => {
  sideMenu.classList.add("-translate-x-full");
});

menuOverlay.addEventListener("click", () => {
  sideMenu.classList.add("-translate-x-full");
});

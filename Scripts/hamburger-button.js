const menuToggle = document.getElementById("menu-toggle");
const menuDropdown = document.getElementById("menu-dropdown");
const megaItems = document.querySelectorAll(".has-mega");
const hoverQuery = window.matchMedia("(min-width: 64em) and (hover: hover)");

function setMenuOpen(isOpen) {
  menuDropdown.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  if (!isOpen) megaItems.forEach((item) => setMegaOpen(item, false));
}

function setMegaOpen(item, isOpen) {
  const toggle = item.querySelector(".mega-toggle");
  if (isOpen) megaItems.forEach((other) => other !== item && setMegaOpen(other, false));
  item.querySelector(".mega-menu").classList.toggle("open", isOpen);
  toggle.setAttribute("aria-expanded", isOpen);
  toggle.setAttribute("aria-label", `${isOpen ? "Hide" : "Show"} ${toggle.dataset.label} links`);
}

menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenuOpen(!menuDropdown.classList.contains("open"));
});

megaItems.forEach((item) => {
  const menu = item.querySelector(".mega-menu");
  item.querySelector(".mega-toggle").addEventListener("click", (e) => {
    e.stopPropagation();
    setMegaOpen(item, hoverQuery.matches || !menu.classList.contains("open"));
  });

  item.addEventListener("mouseenter", () => {
    if (!hoverQuery.matches) return;
    setMegaOpen(item, true);
  });

  item.addEventListener("mouseleave", () => {
    if (!hoverQuery.matches) return;
    setMegaOpen(item, false);
  });

  item.addEventListener("focusout", (e) => {
    if (hoverQuery.matches && !item.matches(":hover") && !item.contains(e.relatedTarget)) setMegaOpen(item, false);
  });
});

menuDropdown.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("click", (e) => {
  if (!menuDropdown.contains(e.target)) setMenuOpen(false);
  megaItems.forEach((item) => !item.contains(e.target) && setMegaOpen(item, false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenuOpen(false);
});

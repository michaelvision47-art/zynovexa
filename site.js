const menu = document.querySelector(".menu");
const navigation = document.querySelector("#nav-links");

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  navigation.classList.remove("open");
}

menu.addEventListener("click", () => {
  const expanded = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(expanded));
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});


// Change this to gift the website to another architect
const ARCHITECT_NAME = "Shivam Kirade";

document.addEventListener("DOMContentLoaded", () => {
  // Insert architect name everywhere
  document.querySelectorAll("[data-architect-name]").forEach((el) => {
    el.textContent = ARCHITECT_NAME;
  });

  // Set page title and maybe meta description
  document.title = `${ARCHITECT_NAME} | Architect & Interior Designer`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    desc.setAttribute(
      "content",
      `${ARCHITECT_NAME} is an architect and interior designer creating bespoke residences, villas and calm living spaces.`
    );
  }

  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const navMobile = document.getElementById("navMobile");
  const overlay = document.getElementById("overlay");

  function closeNav() {
    navMobile.classList.remove("open");
    overlay.classList.remove("visible");
  }

  if (navToggle && navMobile && overlay) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMobile.classList.contains("open");
      if (isOpen) {
        closeNav();
      } else {
        navMobile.classList.add("open");
        overlay.classList.add("visible");
      }
    });

    overlay.addEventListener("click", closeNav);

    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });
  }
});

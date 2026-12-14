// Tema değiştirme (Açık / Koyu)
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");
const root = document.documentElement;

const savedTheme = localStorage.getItem("genctek-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
  if (themeIcon) themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";
}

themeToggle?.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("genctek-theme", next);
  if (themeIcon) themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
});

// Mobil menü aç/kapat
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Çalışma grupları filtreleme
const filterButtons = document.querySelectorAll(".filter-btn");
const groupCards = document.querySelectorAll(".group-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    groupCards.forEach((card) => {
      const match = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !match);
    });
  });
});

// SSS akordeon
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  questionBtn?.addEventListener("click", () => {
    const willOpen = !item.classList.contains("open");
    faqItems.forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      item.classList.add("open");
      questionBtn.setAttribute("aria-expanded", "true");
    }
  });
});

// ============================================================
// Obsidian Aurora Glass — interactions
// transform/opacity 기반, prefers-reduced-motion 존중
// ============================================================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Nav: 스크롤 시 유리 불투명도 증가 ----------
const nav = document.querySelector(".nav");

function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 24);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Nav: liquid indicator (현재 섹션 추적) ----------
const navLinks = [...document.querySelectorAll(".nav__links a")];
const indicator = document.querySelector(".nav__indicator");
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function moveIndicator(link) {
  if (!indicator || !link) return;
  const parent = link.closest(".nav__links");
  const rect = link.getBoundingClientRect();
  const parentRect = parent.getBoundingClientRect();
  indicator.style.left = rect.left - parentRect.left + 8 + "px";
  indicator.style.width = rect.width - 16 + "px";
  indicator.style.opacity = "1";
}

function setActive(id) {
  navLinks.forEach((a) => {
    const current = a.getAttribute("href") === "#" + id;
    a.setAttribute("aria-current", current ? "true" : "false");
    if (current) moveIndicator(a);
  });
}

if (sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));
}

window.addEventListener("resize", () => {
  const current = navLinks.find((a) => a.getAttribute("aria-current") === "true");
  if (current) moveIndicator(current);
});

// ---------- Reveal: fade-up ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".fade-up").forEach((el) => {
  if (reduceMotion) el.classList.add("show");
  else revealObserver.observe(el);
});

// ---------- Archive 필터 ----------
const chips = [...document.querySelectorAll(".filter-chip")];
const archiveItems = [...document.querySelectorAll(".archive__item")];

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
    archiveItems.forEach((item) => {
      const tags = (item.dataset.tags || "").split(/\s+/);
      item.classList.toggle("hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});

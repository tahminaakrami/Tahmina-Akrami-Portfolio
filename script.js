const heroArt = document.querySelector("#heroArt");
const character = document.querySelector("#character");
const glow = document.querySelector(".cursor-glow");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

// The character illustration follows the pointer gently, as if noticing where you move.
if (heroArt && character && !reduceMotion) {
  heroArt.addEventListener("pointermove", (event) => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    character.style.transform = `translate(${x * 13}px, ${y * 8}px) rotate(${x * 1.2}deg)`;
    heroArt.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
    heroArt.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
  });
  heroArt.addEventListener("pointerleave", () => {
    character.style.transform = "translate(0, 0) rotate(0deg)";
  });
}
window.addEventListener("pointermove", (event) => {
  if (glow && !reduceMotion) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

// Subtle entrance animation for sections.
const revealItems = document.querySelectorAll(
  ".about-grid, .stat-row, .skill-card, .timeline-item, .certificates > div, .language-content, .contact > h2, .contact > p",
);
revealItems.forEach((item) => item.classList.add("reveal"));
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Mobile navigation.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

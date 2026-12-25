const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "×" : "☰";
});

nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (toggle) toggle.textContent = "☰";
}));

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Reveal content as it enters the viewport. Content remains visible for browsers
// that do not support IntersectionObserver and for reduced-motion preferences.
const revealTargets = document.querySelectorAll(
  ".section-kicker, .section-heading, .about-grid, .experience-card, .project-card, .skills-list > div, .education-list article, .training-note, .contact-inner > *"
);
revealTargets.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}

// Add a subtle shadow to the sticky navigation after scrolling.
const header = document.querySelector(".site-header");
const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 12);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();


// A decorative gear rolls down the right edge in sync with page scrolling.
const scrollGear = document.querySelector(".scroll-gear");
if (scrollGear && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let gearFrame = 0;
  const updateScrollGear = () => {
    if (gearFrame) return;
    gearFrame = requestAnimationFrame(() => {
      gearFrame = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const gearHeight = scrollGear.getBoundingClientRect().height || 120;
      const travel = Math.max(0, window.innerHeight - gearHeight - 28);
      const y = 14 + progress * travel;
      const rotation = (window.scrollY / 3.2) % 360;
      scrollGear.style.setProperty("--gear-y", y + "px");
      scrollGear.style.setProperty("--gear-turn", rotation + "deg");
    });
  };
  window.addEventListener("scroll", updateScrollGear, { passive: true });
  window.addEventListener("resize", updateScrollGear);
  updateScrollGear();
}

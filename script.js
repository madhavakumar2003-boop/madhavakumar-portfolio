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



// Drag the mechanical gear vertically to navigate the page.
const scrollGear = document.querySelector(".scroll-gear");
if (scrollGear && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let dragging = false;
  let pointerOffset = 0;
  let currentY = Math.max(16, (window.innerHeight - scrollGear.offsetHeight) / 2);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const setGearY = (y) => {
    const gearHeight = scrollGear.getBoundingClientRect().height || 110;
    const travel = Math.max(1, window.innerHeight - gearHeight - 28);
    currentY = clamp(y, 14, travel + 14);
    scrollGear.style.setProperty("--gear-y", currentY + "px");
  };
  const navigateFromGear = () => {
    const gearHeight = scrollGear.getBoundingClientRect().height || 110;
    const travel = Math.max(1, window.innerHeight - gearHeight - 28);
    const progress = clamp((currentY - 14) / travel, 0, 1);
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: progress * maxScroll, behavior: "auto" });
    scrollGear.style.setProperty("--gear-turn", (progress * 1080) + "deg");
  };
  setGearY(currentY);
  scrollGear.addEventListener("pointerdown", (event) => {
    dragging = true;
    pointerOffset = event.clientY - currentY;
    scrollGear.classList.add("is-dragging");
    scrollGear.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  scrollGear.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    setGearY(event.clientY - pointerOffset);
    navigateFromGear();
  });
  const stopDragging = () => {
    dragging = false;
    scrollGear.classList.remove("is-dragging");
  };
  scrollGear.addEventListener("pointerup", stopDragging);
  scrollGear.addEventListener("pointercancel", stopDragging);
  window.addEventListener("resize", () => {
    setGearY(currentY);
    navigateFromGear();
  });
}


// Keyboard-accessible gear navigation: use Up/Down or Page Up/Page Down.
if (scrollGear) {
  scrollGear.addEventListener("keydown", (event) => {
    if (!["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"].includes(event.key)) return;
    event.preventDefault();
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let next = window.scrollY;
    if (event.key === "ArrowUp") next -= 90;
    if (event.key === "ArrowDown") next += 90;
    if (event.key === "PageUp") next -= window.innerHeight * 0.8;
    if (event.key === "PageDown") next += window.innerHeight * 0.8;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = maxScroll;
    window.scrollTo({top: Math.max(0,Math.min(maxScroll,next)),behavior:"smooth"});
  });
}

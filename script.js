// Navigation works without JavaScript; this only marks the current section.
const links = Array.from(document.querySelectorAll(".nav-link"));
const sections = Array.from(document.querySelectorAll("main > section[id]"));
let updatePending = false;

function updateNavigation() {
  let current = sections[0]?.id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 64) current = section.id;
  }
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = sections.at(-1)?.id;
  }
  for (const link of links) {
    if (link.hash === `#${current}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  updatePending = false;
}
function requestUpdate() {
  if (updatePending) return;
  updatePending = true;
  window.requestAnimationFrame(updateNavigation);
}
window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", requestUpdate);
window.addEventListener("load", requestUpdate);

// Both language versions are real pages; preserve the reading position on swap.
document.querySelectorAll(".language-link").forEach((link) => {
  link.addEventListener("click", () => {
    link.hash = links.find((item) => item.getAttribute("aria-current") === "location")?.hash || "#intro";
  });
});
updateNavigation();

// The roadmap also works with native scrolling when JavaScript is disabled.
const roadmap = document.querySelector('.roadmap-viewport');
const roadmapActions = document.querySelector('.roadmap-actions');
if (roadmap && roadmapActions) {
  const previous = roadmapActions.querySelector('.roadmap-previous');
  const next = roadmapActions.querySelector('.roadmap-next');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const updateRoadmap = () => {
    const remaining = roadmap.scrollWidth - roadmap.clientWidth - roadmap.scrollLeft;
    previous.disabled = roadmap.scrollLeft <= 2;
    next.disabled = remaining <= 2;
    roadmapActions.hidden = roadmap.scrollWidth <= roadmap.clientWidth + 2;
  };
  const scrollRoadmap = (direction) => {
    const items = Array.from(roadmap.querySelectorAll('.roadmap-step'));
    const distance = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : roadmap.clientWidth;
    roadmap.scrollBy({ left: direction * distance, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  };
  previous.addEventListener('click', () => scrollRoadmap(-1));
  next.addEventListener('click', () => scrollRoadmap(1));
  roadmap.addEventListener('scroll', updateRoadmap, { passive: true });
  roadmap.addEventListener('keydown', (event) => {
    if (event.target !== roadmap || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      scrollRoadmap(event.key === 'ArrowRight' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      roadmap.scrollTo({ left: event.key === 'Home' ? 0 : roadmap.scrollWidth, behavior: 'instant' });
    }
  });
  new ResizeObserver(updateRoadmap).observe(roadmap);
  updateRoadmap();
}

const printButton = document.querySelector('.print-button');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}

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

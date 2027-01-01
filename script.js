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
    const target = document.getElementById(location.hash.slice(1));
    const bounds = target?.getBoundingClientRect();
    const detailVisible = target?.matches('.project-entry, .learning-record, .certificate-item') && bounds.bottom > 0 && bounds.top < innerHeight;
    link.hash = detailVisible ? location.hash : links.find((item) => item.getAttribute("aria-current") === "location")?.hash || "#intro";
  });
});
updateNavigation();

// Native disclosures are open in the source so every record also prints without JS.
const learningRecords = Array.from(document.querySelectorAll('.learning-record'));
learningRecords.forEach(record => { record.open = false; });

function revealJourneyTarget(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target?.matches('.learning-record')) target.open = true;
  document.querySelectorAll('.journey-link').forEach(link => {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  return target;
}

document.querySelectorAll('.journey-link').forEach(link => {
  link.addEventListener('click', () => {
    const target = revealJourneyTarget(link.hash);
    target?.focus({ preventScroll: true });
  });
});
window.addEventListener('hashchange', () => {
  const selected = document.querySelector('.journey-link[aria-current="location"]');
  if (selected?.hash !== location.hash) revealJourneyTarget(location.hash);
});
revealJourneyTarget(location.hash);

let printState = null;
window.addEventListener('beforeprint', () => {
  if (!printState) printState = learningRecords.map(record => record.open);
  learningRecords.forEach(record => { record.open = true; });
});
window.addEventListener('afterprint', () => {
  if (!printState) return;
  learningRecords.forEach((record, index) => { record.open = printState[index]; });
  printState = null;
});

const printButton = document.querySelector('.print-button');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}

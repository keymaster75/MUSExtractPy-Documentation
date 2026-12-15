"use strict";

const heading = document.querySelector("header h1");
const backToTop = document.createElement("button");
backToTop.type = "button";
backToTop.className = "back-to-top";
backToTop.innerHTML = '<span aria-hidden="true">↑</span> Na vrh';
backToTop.hidden = true;
document.body.append(backToTop);

heading.tabIndex = -1;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateBackToTop() {
  const nearTop = window.scrollY <= window.innerHeight;
  if (nearTop && document.activeElement === backToTop) {
    heading.focus({ preventScroll: true });
  }
  backToTop.hidden = nearTop;
}

backToTop.addEventListener("click", () => {
  heading.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
});

window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("resize", updateBackToTop);
window.addEventListener("pageshow", updateBackToTop);
updateBackToTop();

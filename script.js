// Mobile navigation
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Footer year
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Cursor-reactive background: the glow follows the pointer and leaves a
// short-lived trail of tiny pixel sparks. Disabled on touch/reduced-motion.
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canHover && !reduceMotion) {
  let lastPixelAt = 0;
  document.addEventListener("pointermove", (event) => {
    const x = event.clientX;
    const y = event.clientY;

    document.documentElement.style.setProperty("--pointer-x", `${x}px`);
    document.documentElement.style.setProperty("--pointer-y", `${y}px`);

    const now = performance.now();
    if (now - lastPixelAt < 55) return;
    lastPixelAt = now;

    const pixel = document.createElement("span");
    pixel.className = "cursor-pixel";
    pixel.style.left = `${x - 3}px`;
    pixel.style.top = `${y - 3}px`;
    pixel.style.setProperty("--drift-x", `${(x % 19) - 9}px`);
    pixel.style.setProperty("--drift-y", `${-12 - (y % 13)}px`);
    document.body.appendChild(pixel);
    window.setTimeout(() => pixel.remove(), 700);
  }, { passive: true });
}

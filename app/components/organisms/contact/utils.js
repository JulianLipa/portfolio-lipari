// Browser helpers of the contact chat: motion, the flying plane, dictated mail.
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The paper plane leaves the button and flies off the screen.
export function flyPlane(from) {
  if (!from || prefersReducedMotion()) return;
  const r = from.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "flying-plane";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML =
    '<svg viewBox="0 0 24 24" width="44" height="44" fill="#16a34a" stroke="#fff" stroke-width="1" stroke-linejoin="round"><path d="M22 2 15 22l-4-9-9-4Z"/><path d="M22 2 11 13" fill="none"/></svg>';
  el.style.left = `${r.left + r.width / 2 - 22}px`;
  el.style.top = `${r.top + r.height / 2 - 22}px`;
  document.body.appendChild(el);
  const x = window.innerWidth - r.left + 120;
  const y = -(r.top + 160);
  el.animate(
    [
      { transform: "translate(0,0) rotate(0deg) scale(1)" },
      { transform: `translate(-40px, 24px) rotate(-18deg) scale(1.15)`, offset: 0.18 },
      { transform: `translate(${x}px, ${y}px) rotate(6deg) scale(1.4)` },
    ],
    { duration: 1300, easing: "cubic-bezier(.5,-0.1,.7,1)", fill: "forwards" },
  ).onfinish = () => el.remove();
  setTimeout(() => el.remove(), 2000);
}

// "juan punto perez arroba mail punto com" → juan.perez@mail.com
export const spokenEmail = (text) =>
  text
    .toLowerCase()
    .replace(/\s*\b(arroba|at)\b\s*/g, "@")
    .replace(/\s*\b(guion bajo|guión bajo|underscore)\b\s*/g, "_")
    .replace(/\s*\b(guion|guión|dash)\b\s*/g, "-")
    .replace(/\s*\b(punto|dot)\b\s*/g, ".")
    .replace(/\s+/g, "")
    .replace(/\.$/, "");


export const newId = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;

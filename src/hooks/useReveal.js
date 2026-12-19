import { useEffect } from "react";

/**
 * Reveals every element marked with `data-reveal` the first time it
 * scrolls into view. Call once per page. Elements already in view on
 * load reveal immediately (with their stagger delay).
 *
 * Once the reveal transition finishes, the `data-reveal` attribute is
 * removed so the element's own hover/click transitions run untouched.
 */
export default function useReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll("[data-reveal]:not(.pf-visible)")
    );
    if (!els.length) return undefined;

    const clearReveal = (el) => {
      el.classList.add("pf-visible");
      el.addEventListener("transitionend", () => el.removeAttribute("data-reveal"), {
        once: true,
      });
      // Fallback in case transitionend never fires (hidden tab, etc.)
      setTimeout(() => el.removeAttribute("data-reveal"), 1200);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => {
        el.classList.add("pf-visible");
        el.removeAttribute("data-reveal");
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            clearReveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Stagger style for lists: `style={revealDelay(index)}`. */
export function revealDelay(index, step = 55, cap = 6) {
  return { "--reveal-delay": `${Math.min(index, cap) * step}ms` };
}

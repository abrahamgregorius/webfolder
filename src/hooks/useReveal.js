import { useEffect } from "react";

/**
 * Reveals every element marked with `data-reveal` the first time it
 * scrolls into view. Call once per page. Elements already in view on
 * load reveal immediately (with their stagger delay).
 */
export default function useReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll("[data-reveal]:not(.pf-visible)")
    );
    if (!els.length) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("pf-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pf-visible");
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

import { useEffect } from "react";
import Lenis from "lenis";

let lenis = null;

/**
 * Inertial (lerp-based) smooth scrolling for the whole page.
 * - Wheel/touch input eases the page instead of snapping it.
 * - Same-page anchor links glide to their target.
 * - Disabled when the user prefers reduced motion.
 */
export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    lenis = new Lenis({
      // Lower lerp = more glide/delay between input and page movement.
      lerp: 0.09,
      autoRaf: true,
    });

    // Land on the requested section when arriving with a hash (e.g. /#work).
    if (window.location.hash) {
      const target = window.location.hash;
      lenis.scrollTo(target, { immediate: true });
    }

    // Route all same-page anchor clicks through the glide.
    const onClick = (event) => {
      const anchor = event.target.closest("a[href]");
      if (!anchor || event.defaultPrevented) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      event.preventDefault();
      lenis.scrollTo(url.hash, { offset: 0 });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
      lenis = null;
    };
  }, []);
}

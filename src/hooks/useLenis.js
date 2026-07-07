import { useEffect } from "react";
import Lenis from "lenis";

// Sets up buttery-smooth scrolling for the whole site using Lenis.
// Call this once, at the top level (App.jsx).
export default function useLenis() {
  useEffect(() => {
    // Skip smooth scroll entirely if the user prefers reduced motion.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}

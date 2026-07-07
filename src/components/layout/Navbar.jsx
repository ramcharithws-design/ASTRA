import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import siteConfig from "../../data/siteConfig";
import { cn } from "../../utils/cn";

// Sticky navigation bar. Becomes a solid glass panel once the user scrolls
// past the hero, and collapses into a slide-down menu on mobile.
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled ? "glass py-4" : "bg-transparent py-7"
      )}
    >
      <Container className="flex items-center justify-between">
        <a href="#top" className="font-display text-xl font-medium tracking-wide text-ink">
          {siteConfig.siteName.split(" ")[0]}
          <span className="text-gold">.</span>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-10 md:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-ink-soft transition-colors duration-300 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={siteConfig.nav.ctaHref} variant="secondary" className="!px-6 !py-2.5 text-xs">
            {siteConfig.nav.ctaLabel}
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="text-ink md:hidden"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="glass mt-4 overflow-hidden md:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-white/5 py-3 text-sm text-ink-soft hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <Button href={siteConfig.nav.ctaHref} className="w-full">
                  {siteConfig.nav.ctaLabel}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

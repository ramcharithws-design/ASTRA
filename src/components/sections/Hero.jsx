import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import useMousePosition from "../../hooks/useMousePosition";
import siteConfig from "../../data/siteConfig";

// The Hero is the site's thesis: matte-black stage, a mouse-driven gold
// spotlight, drifting particles, and a single oversized headline.
export default function Hero() {
  const { x, y } = useMousePosition();
  const { hero } = siteConfig;
  const parts = hero.heading.split(hero.highlightWord);

  // Fixed set of particle positions/delays so they don't re-randomize on
  // every re-render (keeps the animation calm rather than jittery).
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: (i * 37) % 100,
    top: (i * 53) % 100,
    size: 2 + (i % 3),
    delay: (i % 6) * 0.6,
    duration: 5 + (i % 4),
  }));

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-base-bg">
      {/* Optional background video */}
      {hero.videoUrl && (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          src={hero.videoUrl}
          poster={hero.posterImage}
          autoPlay
          muted
          loop
          playsInline
        />
      )}

      {/* Mouse-tracked gold spotlight -- the signature interaction of the hero */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(212,175,55,0.12), transparent 70%)`,
        }}
      />

      {/* Static ambient gradient so the hero isn't pitch black before the mouse moves */}
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-gold/5 blur-[160px]" />
      <div className="pointer-events-none absolute -right-1/4 bottom-0 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[160px]" />

      {/* Floating gold particles */}
      <div className="pointer-events-none absolute inset-0">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-gold/50"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Faint light-ray sweep */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base-bg" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-block rounded-full border border-gold/30 px-5 py-2 text-xs uppercase tracking-[0.25em] text-gold"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl font-medium leading-[1.05] text-ink sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {parts[0]}
            <span className="text-gold-gradient animate-shimmer bg-[length:200%_auto]">
              {hero.highlightWord}
            </span>
            {parts[1]}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg"
          >
            {hero.subheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button href={hero.primaryButton.href} icon={ArrowRight}>
              {hero.primaryButton.label}
            </Button>
            <Button href={hero.secondaryButton.href} variant="secondary" icon={Play}>
              {hero.secondaryButton.label}
            </Button>
          </motion.div>
        </div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ink-soft/60"
      >
        <div className="h-9 w-6 rounded-full border border-white/20 p-1">
          <div className="h-1.5 w-1.5 rounded-full bg-gold" />
        </div>
      </motion.div>
    </section>
  );
}

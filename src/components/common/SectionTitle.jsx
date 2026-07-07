import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

// Reusable heading block used at the top of every section.
// Pass `highlightWord` to render one word of the heading in the gold gradient.
export default function SectionTitle({
  eyebrow,
  heading,
  highlightWord,
  description,
  align = "center", // "center" | "left"
  className = "",
}) {
  const parts = highlightWord ? heading.split(highlightWord) : [heading];

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold"
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="font-display text-4xl font-medium leading-[1.1] text-ink sm:text-5xl md:text-6xl"
      >
        {highlightWord ? (
          <>
            {parts[0]}
            <span className="text-gold-gradient animate-shimmer bg-[length:200%_auto]">
              {highlightWord}
            </span>
            {parts[1]}
          </>
        ) : (
          heading
        )}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

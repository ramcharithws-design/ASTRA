import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

// Frosted-glass panel used for floating cards throughout the site
// (about values, testimonials, pricing, contact form panel, etc).
export default function GlassCard({ children, className = "", hover = true, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={hover ? { y: -6 } : undefined}
      className={cn(
        "glass rounded-2xl p-8 shadow-card transition-all duration-500",
        hover && "hover:border-gold/30 hover:shadow-gold",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

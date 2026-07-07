import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

// Universal button/link component used across the site.
// variant: "primary" (solid gold shimmer) | "secondary" (outline) | "ghost" (text only)
export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  icon: Icon,
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap";

  const variants = {
    primary:
      "bg-gold-gradient bg-[length:200%_auto] text-base-bg shadow-gold hover:bg-[position:100%_0] hover:shadow-[0_0_55px_rgba(212,175,55,0.4)]",
    secondary:
      "border border-white/20 text-ink hover:border-gold/60 hover:text-gold backdrop-blur-sm",
    ghost: "text-ink-soft hover:text-gold",
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {Icon && (
        <Icon
          size={16}
          className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  const classes = cn(base, variants[variant], className);

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { duration: 0.2 },
  };

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} {...motionProps}>
      {content}
    </motion.button>
  );
}

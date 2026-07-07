import useCounter from "../../hooks/useCounter";

// Displays a number that counts up from 0 when scrolled into view.
export default function Counter({ value, suffix = "", label }) {
  const [displayValue, ref] = useCounter(value);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-5xl font-medium text-ink md:text-6xl">
        {displayValue}
        <span className="text-gold">{suffix}</span>
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.2em] text-ink-soft">{label}</p>
    </div>
  );
}

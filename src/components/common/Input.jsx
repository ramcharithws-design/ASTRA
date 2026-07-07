import { cn } from "../../utils/cn";

// Shared text input / textarea used in the contact form.
// Pass `as="textarea"` to render a multi-line field.
export default function Input({ label, name, type = "text", as = "input", rows = 5, required = false, className = "" }) {
  const Tag = as;
  const sharedClasses = cn(
    "w-full rounded-xl border border-white/10 bg-base-panel/60 px-5 py-4 text-sm text-ink placeholder:text-ink-soft/60",
    "transition-colors duration-300 focus:border-gold/60 focus:outline-none",
    className
  );

  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink-soft">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      {as === "textarea" ? (
        <Tag name={name} rows={rows} required={required} placeholder={`Your ${label.toLowerCase()}`} className={sharedClasses} />
      ) : (
        <Tag name={name} type={type} required={required} placeholder={`Your ${label.toLowerCase()}`} className={sharedClasses} />
      )}
    </label>
  );
}

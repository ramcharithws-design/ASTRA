import { cn } from "../../utils/cn";

// Centers content and applies consistent horizontal padding + max-width
// across the whole site. Wrap section content in this rather than repeating
// padding classes everywhere.
export default function Container({ children, className = "" }) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16", className)}>
      {children}
    </div>
  );
}

// Tiny utility to join conditional class names without extra dependencies.
// Usage: cn("base-class", isActive && "active-class", otherCondition && "x")
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

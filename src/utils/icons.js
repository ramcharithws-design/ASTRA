// ============================================================================
// ICON LOOKUP
// Lets data files reference icons by plain string (e.g. "Camera") instead of
// importing components directly. Add any lucide-react icon you need here.
// Full icon list: https://lucide.dev/icons
// ============================================================================

import {
  Clapperboard,
  Users,
  Sparkles,
  Gem,
  Camera,
  Wand2,
  Image,
  Compass,
  Megaphone,
  Shirt,
  HeartPulse,
  Cpu,
  UtensilsCrossed,
  Car,
  Building2,
  Smartphone,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Star,
  Check,
  Play,
} from "lucide-react";

const iconMap = {
  Clapperboard,
  Users,
  Sparkles,
  Gem,
  Camera,
  Wand2,
  Image,
  Compass,
  Megaphone,
  Shirt,
  HeartPulse,
  Cpu,
  UtensilsCrossed,
  Car,
  Building2,
  Smartphone,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Star,
  Check,
  Play,
};

// Returns the icon component for a given string name, falling back to
// Sparkles if the name isn't found (keeps the UI from crashing on a typo).
export function getIcon(name) {
  return iconMap[name] || Sparkles;
}

export default iconMap;

// ============================================================================
// AGENCY DATA
// Core information about the agency used in the About / Why Choose Us sections.
// ============================================================================

const agency = {
  name: "ASTRA Creative",
  tagline: "The New Age of Advertising.",
  founded: "2026",
  founders: ["Ram", "Vardhan"],
  location: "Headquartered in Hyderabad, India",
  serviceArea: "Serving Clients Worldwide",

  mission:
    "To make world-class creative content accessible to businesses of every size through innovation, speed, and AI-powered production.",

  vision:
    "To become the world's most trusted AI-powered creative studio, setting new standards in innovation, storytelling, and digital experiences.",

  whoWeAre:
    "ASTRA Creative is a next-generation AI-powered creative agency dedicated to transforming bold ideas into extraordinary digital experiences. We specialize in AI-generated commercials, UGC advertisements, brand storytelling, visual design, motion graphics, and immersive marketing content that helps businesses stand out in today's competitive digital landscape.",

  approach:
    "By combining human creativity with the latest advancements in artificial intelligence, we produce premium-quality content that is visually striking, strategically crafted, and designed to deliver meaningful business impact.",

  closingStatement:
    "At ASTRA Creative, we don't simply create content — we build memorable brand experiences that inspire audiences, strengthen brand identity, and drive growth.",

  whyWeStarted: [
    "We founded ASTRA Creative with a vision to redefine the future of advertising.",
    "Traditional content creation often requires significant budgets, lengthy production timelines, and complex workflows.",
    "We believed there was a smarter way.",
    "Artificial Intelligence gives businesses the power to create world-class advertising at incredible speed while maintaining premium quality.",
    "ASTRA Creative exists to bridge creativity and technology.",
  ],

  // Values shown as cards in the About section. Add/remove freely.
  values: [
    {
      id: "value-innovation",
      title: "Innovation",
      description: "We push past conventional production to explore what AI-driven creativity can achieve.",
    },
    {
      id: "value-craft",
      title: "Craft",
      description: "Every frame, transition and word is considered — nothing ships until it feels premium.",
    },
    {
      id: "value-speed",
      title: "Speed",
      description: "AI-powered workflows let us deliver in days what traditional studios take months to produce.",
    },
    {
      id: "value-trust",
      title: "Trust",
      description: "We build long-term creative partnerships, not one-off transactions.",
    },
  ],

  // Timeline entries for the About section.
  timeline: [
    { id: "t1", year: "2026", title: "ASTRA Creative Founded", description: "Ram & Vardhan launch the studio in Hyderabad with a mission to democratize premium advertising." },
    { id: "t2", year: "2026", title: "First AI Commercial Suite", description: "Built our proprietary AI production pipeline for cinematic commercials and UGC ads." },
    { id: "t3", year: "2026", title: "Global Client Base", description: "Began serving clients across fashion, tech, healthcare and automotive worldwide." },
  ],
};

// "What Makes Us Different" -- short differentiators shown as pill/tag list
// in the Why Choose Us section.
agency.differentiators = [
  "AI Commercials",
  "AI UGC Ads",
  "Luxury Product Ads",
  "Branding",
  "Motion Graphics",
  "Product Visualization",
  "Social Media Ads",
  "Creative Direction",
  "Fast Turnaround",
  "Premium Design",
  "AI Workflows",
  "Human Creativity",
];

export default agency;

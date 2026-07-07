// ============================================================================
// PRICING DATA
// "highlighted: true" marks the plan visually promoted as the recommended tier.
// ============================================================================

const pricing = [
  {
    id: "plan-starter",
    name: "Starter",
    price: "$1000",
    period: "/ project",
    description: "For brands testing AI-powered creative for the first time.",
    features: [
      "1 AI commercial (up to 30s)",
      "2 rounds of revisions",
      "Basic color grading",
      "5-day delivery",
    ],
    highlighted: false,
    ctaLabel: "Get Started",
  },
  {
    id: "plan-growth",
    name: "Growth",
    price: "$3,500",
    period: "/ month",
    description: "For brands running ongoing content and ad campaigns.",
    features: [
      "4 AI commercials or UGC ads",
      "Unlimited revisions",
      "Dedicated creative strategist",
      "Priority 3-day delivery",
      "Social media ad formatting",
    ],
    highlighted: true,
    ctaLabel: "Start Growing",
  },
  {
    id: "plan-enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For brands needing a full-scale creative production partner.",
    features: [
      "Unlimited productions",
      "Full brand identity system",
      "Dedicated creative pod",
      "48-hour rush delivery",
      "Quarterly strategy sessions",
    ],
    highlighted: false,
    ctaLabel: "Contact Sales",
  },
];

export default pricing;

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import Button from "../common/Button";
import pricing from "../../data/pricing";
import { cn } from "../../utils/cn";

// Pricing cards. The plan with `highlighted: true` in src/data/pricing.js
// is visually promoted with a gold border and "Recommended" tag.
export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-base-panel py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Pricing"
          heading="Investment That Scales With You"
          highlightWord="Scales"
          description="Transparent packages for every stage of growth. Custom scopes always available."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {pricing.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8",
                plan.highlighted
                  ? "border-gold/50 bg-base-card shadow-gold lg:-translate-y-4"
                  : "border-white/5 bg-base-card"
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-base-bg">
                  Most Popular
                </span>
              )}

              <p className="font-display text-xl text-ink">{plan.name}</p>
              <p className="mt-4 flex items-end gap-1">
                <span className="font-display text-4xl text-ink">{plan.price}</span>
                {plan.period && <span className="pb-1 text-sm text-ink-soft">{plan.period}</span>}
              </p>
              <p className="mt-3 text-sm text-ink-soft">{plan.description}</p>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-ink-soft">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                href="#contact"
                variant={plan.highlighted ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                {plan.ctaLabel}
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

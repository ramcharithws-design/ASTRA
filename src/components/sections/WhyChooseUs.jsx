import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import agency from "../../data/agency";

// "What Makes Us Different" -- shown as a floating tag cloud rather than a
// generic feature grid, since the brief lists them as short differentiators.
export default function WhyChooseUs() {
  return (
    <section className="relative bg-base-panel py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Why Choose Us"
          heading="What Makes Us Different"
          highlightWord="Different"
          description="A blend of AI-driven speed and human-led craft, founded by Ram & Vardhan to bridge creativity and technology."
        />

        <div className="mx-auto mt-16 flex max-w-4xl flex-wrap justify-center gap-4">
          {agency.differentiators.map((item, index) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ scale: 1.06, borderColor: "rgba(212,175,55,0.6)" }}
              className="cursor-default rounded-full border border-white/10 bg-base-card px-6 py-3 text-sm text-ink-soft transition-colors duration-300 hover:text-gold"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import industries from "../../data/industries";
import { getIcon } from "../../utils/icons";

// Industries we serve, shown as a clean icon grid.
export default function Industries() {
  return (
    <section className="relative bg-base-panel py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Industries"
          heading="Trusted Across Every Vertical"
          highlightWord="Every"
          description="From fashion houses to healthcare platforms, we tailor creative to the language of your industry."
        />

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {industries.map((industry, index) => {
            const Icon = getIcon(industry.icon);
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-4 rounded-2xl border border-white/5 bg-base-card px-4 py-10 text-center transition-colors duration-300 hover:border-gold/30"
              >
                <Icon size={28} className="text-gold" />
                <p className="text-sm text-ink-soft">{industry.label}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

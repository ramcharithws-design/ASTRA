import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import GlassCard from "../common/GlassCard";
import agency from "../../data/agency";

// About section: who we are, why we started, mission/vision, values and a
// founding timeline. All copy is pulled from src/data/agency.js.
export default function About() {
  return (
    <section id="about" className="relative bg-base-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="About ASTRA"
          heading="Where Creativity Meets Artificial Intelligence"
          highlightWord="Intelligence"
          description={agency.whoWeAre}
        />

        {/* Approach + closing statement, laid out as an editorial two-column block */}
        <div className="mx-auto mt-20 grid max-w-5xl gap-10 md:grid-cols-2">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-lg leading-relaxed text-ink-soft"
          >
            {agency.approach}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-xl italic leading-relaxed text-ink"
          >
            "{agency.closingStatement}"
          </motion.p>
        </div>

        {/* Mission / Vision */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <GlassCard>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">Our Mission</p>
            <p className="font-display text-2xl leading-snug text-ink">{agency.mission}</p>
          </GlassCard>
          <GlassCard delay={0.1}>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">Our Vision</p>
            <p className="font-display text-2xl leading-snug text-ink">{agency.vision}</p>
          </GlassCard>
        </div>

        {/* Why We Started */}
        <div className="mx-auto mt-24 max-w-2xl text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-gold">Why We Started</p>
          <div className="space-y-4">
            {agency.whyWeStarted.map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="text-base leading-relaxed text-ink-soft"
              >
                {line}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Values grid */}
        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {agency.values.map((value, index) => (
            <GlassCard key={value.id} delay={index * 0.08} className="text-center">
              <p className="font-display text-lg text-ink">{value.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{value.description}</p>
            </GlassCard>
          ))}
        </div>

        {/* Founding timeline */}
        <div className="mt-24">
          <p className="mb-12 text-center text-xs uppercase tracking-[0.25em] text-gold">Our Story So Far</p>
          <div className="mx-auto flex max-w-4xl flex-col gap-10 md:flex-row md:gap-6">
            {agency.timeline.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex-1 border-l border-gold/30 pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-6"
              >
                <p className="font-display text-3xl text-gold">{item.year}</p>
                <p className="mt-2 text-base font-medium text-ink">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

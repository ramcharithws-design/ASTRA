import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import process from "../../data/process";

// The production process is a genuine ordered workflow, so numbered steps
// communicate real sequence here (unlike decorative numbering elsewhere).
export default function ProcessSection() {
  return (
    <section id="process" className="relative bg-base-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Our Process"
          heading="From Idea to Delivery"
          highlightWord="Delivery"
          description="A refined, repeatable workflow that keeps every project on time and on brand."
        />

        <div className="relative mx-auto mt-20 max-w-3xl">
          {/* Vertical connecting line */}
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-gold/50 via-white/10 to-transparent md:left-1/2" />

          <div className="flex flex-col gap-10">
            {process.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                className="relative flex items-start gap-6 pl-16 md:pl-0"
              >
                {/* Number marker */}
                <div className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-base-card font-display text-lg text-gold md:static md:mr-2">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="md:pl-4">
                  <h3 className="font-display text-xl text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import services from "../../data/services";
import { getIcon } from "../../utils/icons";

// Premium service cards. Each has an icon, title, description, and a
// "Learn More" affordance that appears on hover.
export default function Services() {
  return (
    <section id="services" className="relative bg-base-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Services"
          heading="Creative Services Built for Growth"
          highlightWord="Growth"
          description="From full-scale AI commercials to brand identity systems -- every service is designed to move your brand forward."
        />

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = getIcon(service.icon);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-base-card p-8 transition-all duration-500 hover:border-gold/30 hover:shadow-gold"
              >
                {/* Ambient hover glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/0 blur-2xl transition-all duration-500 group-hover:bg-gold/10" />

                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold/20">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-display text-xl text-ink">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{service.description}</p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn More
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

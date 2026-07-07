import { Star } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import GlassCard from "../common/GlassCard";
import testimonials from "../../data/testimonials";

// Testimonial cards. Currently populated with clearly-labeled placeholders --
// see src/data/testimonials.js to swap in real client quotes later.
export default function Testimonials() {
  return (
    <section className="relative bg-base-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="Testimonials"
          heading="What Our Clients Will Say"
          highlightWord="Clients"
          description="Placeholder quotes shown below -- ready to be replaced the moment real client feedback comes in."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={testimonial.id} delay={index * 0.1}>
              <div className="mb-4 flex gap-1 text-gold">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm italic leading-relaxed text-ink-soft">"{testimonial.quote}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 font-display text-gold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{testimonial.name}</p>
                  <p className="text-xs text-ink-soft">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  );
}

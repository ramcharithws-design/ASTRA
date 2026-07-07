import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import GlassCard from "../common/GlassCard";
import Input from "../common/Input";
import Button from "../common/Button";
import socials from "../../data/socials";
import siteConfig from "../../data/siteConfig";
import { getIcon } from "../../utils/icons";

// Contact section: form (left) + map & details (right).
// The form currently just shows a local "sent" confirmation state --
// wire handleSubmit up to your email/API service of choice.
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { contact } = siteConfig;

  function handleSubmit(event) {
    event.preventDefault();
    // TODO (integration point): send form data to your backend, form
    // service (e.g. Formspree), or email provider here.
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative bg-base-panel py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          highlightWord="Extraordinary"
          description={contact.description}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Contact form */}
          <GlassCard className="lg:col-span-3" hover={false}>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <p className="font-display text-2xl text-gold">Message Sent</p>
                <p className="mt-3 max-w-sm text-sm text-ink-soft">
                  Thank you for reaching out. Our team will get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input label="Name" name="name" required />
                  <Input label="Email" name="email" type="email" required />
                </div>
                <Input label="Company" name="company" />
                <Input label="Message" name="message" as="textarea" required />
                <Button type="submit" className="w-full sm:w-auto">
                  Send Message
                </Button>
              </form>
            )}
          </GlassCard>

          {/* Details + map */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <GlassCard hover={false} className="space-y-5">
              <ContactRow icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
              <ContactRow icon={Phone} label="Phone" value={contact.phone} href={`tel:${contact.phone.replace(/\s/g, "")}`} />
              <ContactRow icon={MapPin} label="Location" value={contact.address} />

              <div className="flex gap-4 border-t border-white/5 pt-5">
                {socials.map((social) => {
                  const Icon = getIcon(social.icon);
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="text-ink-soft transition-colors duration-300 hover:text-gold"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </GlassCard>

            {/* Map placeholder -- swap the src in siteConfig.js -> contact.mapEmbedUrl */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="h-56 overflow-hidden rounded-2xl border border-white/5 grayscale transition-all duration-500 hover:grayscale-0"
            >
              <iframe
                title="ASTRA Creative Location"
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-ink-soft/70">{label}</p>
        <p className="text-sm text-ink">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block transition-opacity hover:opacity-80">
      {content}
    </a>
  ) : (
    content
  );
}

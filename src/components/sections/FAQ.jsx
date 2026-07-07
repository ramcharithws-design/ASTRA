import { useState } from "react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import FAQAccordion from "../common/FAQAccordion";
import faq from "../../data/faq";

// Frequently asked questions, rendered as an accordion. Add/remove/edit
// entries in src/data/faq.js -- no changes needed here.
export default function FAQ() {
  const [openId, setOpenId] = useState(faq[0]?.id ?? null);

  return (
    <section className="relative bg-base-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow="FAQ"
          heading="Questions, Answered"
          highlightWord="Answered"
        />

        <div className="mx-auto mt-16 max-w-3xl">
          {faq.map((item) => (
            <FAQAccordion
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

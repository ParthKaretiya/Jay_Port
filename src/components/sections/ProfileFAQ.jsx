import React, { useEffect, useRef } from "react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { fadeUp } from "../../utils/animations";
import siteData from "../../data/site";

/**
 * Visible Profile Summary & Q&A section ("Who is Jay Karetiya?").
 * Matches JSON-LD FAQPage schema so search engines and visitors see complete verified facts.
 */
export function ProfileFAQ() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = fadeUp(gridRef.current?.querySelectorAll("[data-faq-card]"), {
      scope: sectionRef,
      trigger: gridRef.current,
      stagger: 0.08,
      y: 22,
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section
      id="profile-overview"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="border-b border-zinc-300 bg-[#F5F5F4] py-20 sm:py-28"
    >
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-zinc-300 pb-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="PROFILE OVERVIEW"
            title="Who is"
            mutedTitle="Jay Karetiya?"
            id="faq-heading"
          />
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Verified credentials, civil engineering experience, family diamond business partnership,
            and direct contact information for Mr. Jay A. Karetiya.
          </p>
        </div>

        <div ref={gridRef} className="grid gap-4 md:grid-cols-2">
          {siteData.profileFaq.map((item, index) => (
            <article
              key={item.question}
              data-faq-card
              className={`rounded-sm border border-zinc-300 bg-white p-6 sm:p-7 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="mb-3 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                <span className="h-2 w-2 bg-[#FF5A00]" aria-hidden="true" />
                <span>FACT 0{index + 1}</span>
              </div>
              <h3 className="font-display text-lg font-semibold leading-snug text-[#0A0A0A] sm:text-xl">
                {item.question}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{item.answer}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProfileFAQ;

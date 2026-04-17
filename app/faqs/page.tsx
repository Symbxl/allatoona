import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { CTASection } from "../_components/CTASection";
import { SectionHeader } from "../_components/SectionHeader";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to the most common questions about HVAC service, AC repair, furnace repair, heat pumps, indoor air quality and scheduling with Allatoona Heating & Cooling.",
};

const faqs = [
  {
    q: "What services does Allatoona Heating & Cooling, Inc. provide?",
    a: "We offer a full range of HVAC services, including AC repair, furnace repair, heat pumps, indoor air quality solutions and wine cellar cooling units — for both residential and commercial properties.",
  },
  {
    q: "Why should I choose Allatoona Heating & Cooling, Inc. for my HVAC needs?",
    a: "Experienced technicians, reliable service, competitive pricing and 35 years of local track record. We're family-owned, Georgia-licensed, and answer the phone ourselves.",
  },
  {
    q: "Do you handle AC repair for residential and commercial properties?",
    a: "Yes. We specialize in air conditioning repair and maintenance for both homes and businesses, keeping systems running efficiently across the Atlanta metro.",
  },
  {
    q: "Do you offer furnace repair?",
    a: "Absolutely. Our furnace repair services focus on restoring your heating system quickly and safely so your home stays warm through the Georgia winter.",
  },
  {
    q: "What are heat pumps, and how can you help?",
    a: "Heat pumps are versatile HVAC systems that both heat and cool your home by moving heat rather than generating it. We handle installation, preventive maintenance and repair.",
  },
  {
    q: "How do you improve indoor air quality?",
    a: "We install air purifiers, whole-home filtration, UV germicidal systems and balanced ventilation — tailored to your home and any allergy or respiratory concerns.",
  },
  {
    q: "Can you install cooling for a wine cellar?",
    a: "Yes. We specialize in precision cooling units that maintain the temperature and humidity wine demands for long-term storage.",
  },
  {
    q: "How do I schedule service?",
    a: "Call our Acworth office or send a message through the contact page. We'll confirm a time that works for you, often same-day.",
  },
  {
    q: "Do you handle emergencies outside business hours?",
    a: "Yes. We offer 24/7 emergency HVAC service so you're not waiting until Monday when your heat or AC goes down.",
  },
  {
    q: "What signs mean I need AC or furnace repair?",
    a: "Unusual noises, reduced output, inconsistent temperatures between rooms, short-cycling or a sudden jump in your energy bill are all good reasons to call us.",
  },
  {
    q: "How can I improve energy efficiency and lower operating costs?",
    a: "Regular maintenance, properly sized equipment, smart thermostats and sealing leaky ductwork all add up. We can assess your system and recommend upgrades that pay for themselves.",
  },
  {
    q: "Can you upgrade me to a more eco-friendly HVAC system?",
    a: "Yes. We'll walk you through high-efficiency heat pumps and ENERGY STAR-rated systems that reduce your carbon footprint and your monthly bills.",
  },
  {
    q: "How do I get in touch for more information?",
    a: "Visit the contact page or call us. We're happy to answer questions and provide free consultations.",
  },
  {
    q: "Can you give recommendations for improving the air quality in my home?",
    a: "Of course. During any visit we can assess humidity, filtration and ventilation, then suggest specific steps to make your air cleaner.",
  },
  {
    q: "Do you work with both residential and commercial customers?",
    a: "Yes. Our expertise extends to homes, small businesses and light commercial properties — we tailor solutions to the specific space.",
  },
];

export default function FAQsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title={
          <>
            Questions,{" "}
            <span className="text-[var(--color-accent)]">answered honestly.</span>
          </>
        }
        subtitle="If you don't see what you're looking for, call us directly — we're happy to talk through anything HVAC-related."
      />

      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow="Frequently Asked"
              title="Everything you've wondered about HVAC service."
            />
          </div>
          <div className="mt-12 mx-auto max-w-3xl divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {faqs.map((f, i) => (
              <details
                key={i}
                className="group py-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                  <h3 className="text-base md:text-lg font-semibold text-[var(--color-ink)]">
                    {f.q}
                  </h3>
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink-muted)] transition group-open:rotate-45 group-open:border-[var(--color-accent)] group-open:text-[var(--color-accent)]"
                  >
                    <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M10 4v12M4 10h12"/>
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 pr-12 text-[var(--color-ink-muted)] leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Still curious?"
        title="Talk to a real technician."
        subtitle="We'll answer your questions straight — no pressure, no upsell."
      />
    </>
  );
}

import type { Metadata } from "next";
import { site } from "../_components/site-data";
import { SectionHeader } from "../_components/SectionHeader";
import { CTASection } from "../_components/CTASection";
import { TrustRow } from "../_components/TrustRow";
import { PageHero } from "../_components/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name} — ${site.yearsInBusiness} years of family-owned HVAC service across Acworth, GA and the Atlanta metro.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Allatoona"
        title={
          <>
            {site.yearsInBusiness} years of{" "}
            <span className="text-[var(--color-accent)]">comfort</span>, done
            right.
          </>
        }
        subtitle="Allatoona Heating & Cooling is a family-owned HVAC contractor headquartered in Acworth, Georgia. We install, repair, and maintain heating, cooling and air quality systems for homes and businesses across the Atlanta metro."
        image="/images/about-team.webp"
        imageAlt="Allatoona Heating & Cooling technicians and team"
      />

      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow="Our Story"
              title="A trusted name in HVAC — for three decades and counting."
              description={`${site.name} has served homeowners and business owners in the Atlanta area for ${site.yearsInBusiness} years. Licensed by the State of Georgia and built on the idea that your comfort shouldn't be complicated.`}
            />
          </div>

          <div className="prose-brand mx-auto mt-10 max-w-3xl text-center md:text-left space-y-4">
            <p>
              We partner with industry-leading manufacturers — primarily Ruud —
              to install equipment that's as efficient as it is durable. Every
              system is scoped, sized and installed by our own team, with
              manufacturer-backed warranties behind each job.
            </p>
            <p>
              Whether you're a homeowner staring down a sweltering July
              afternoon or a property manager handling a commercial unit, we're
              the neighbors you want on speed dial.
            </p>
          </div>

          <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-8 border-y border-[var(--color-border)] py-10 md:grid-cols-4">
            <Stat value={`${site.yearsInBusiness}+`} label="Years in business" />
            <Stat value="GA" label="State licensed" />
            <Stat value="24/7" label="Emergency service" />
            <Stat value="100%" label="Family owned" />
          </dl>
        </div>
      </section>

      <TrustRow />

      <section className="py-20 md:py-28 bg-[var(--color-surface-alt)]">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow="What guides us"
              title={
                <>
                  Old-school service,{" "}
                  <span className="text-[var(--color-accent)]">modern systems.</span>
                </>
              }
              description="A few things we believe, that shape every job we take on."
            />
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <article
                key={v.title}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-7"
              >
                <div className="mb-4 inline-flex size-11 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent)] font-bold">
                  {v.num}
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                  {v.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Free Consultation"
        title="Need assistance? Get a free consultation."
        subtitle="Our team of experts is dedicated to keeping you comfortable all year long — backed by countless satisfied clients."
      />
    </>
  );
}

const values = [
  {
    num: "01",
    title: "Do it right the first time",
    body: "We diagnose thoroughly, explain clearly, and fix the root cause — not just the symptom.",
  },
  {
    num: "02",
    title: "Treat homes like our own",
    body: "Drop cloths, shoe covers, cleaned workspaces. If we wouldn't want it in our living room, it doesn't happen in yours.",
  },
  {
    num: "03",
    title: "Stand behind every install",
    body: "Manufacturer warranties plus our own workmanship guarantee. If something isn't right, we come back.",
  },
];

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <dt className="text-3xl md:text-4xl font-bold text-[var(--color-ink)] tracking-tight">
        {value}
      </dt>
      <dd className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
        {label}
      </dd>
    </div>
  );
}


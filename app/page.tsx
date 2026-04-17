import Image from "next/image";
import Link from "next/link";
import { site, services } from "./_components/site-data";
import { SectionHeader } from "./_components/SectionHeader";
import { TrustRow } from "./_components/TrustRow";
import { CTASection } from "./_components/CTASection";
import { HeroBlock } from "./_components/HeroBlock";

export default function HomePage() {
  return (
    <>
      <HeroBlock
        eyebrow={`Family-owned · ${site.yearsInBusiness} years in Georgia`}
        title={
          <>
            Comfort You Can{" "}
            <span className="text-[var(--color-accent)]">Count On</span>
          </>
        }
        subtitle={
          <>
            HVAC service across Acworth and the Atlanta metro. We keep homes
            cool in July, warm in January, and breathing clean air all year.
          </>
        }
        image="/images/technician-inspecting-ac.webp"
        imageAlt="Allatoona HVAC technician inspecting a central AC unit outside a home"
        overlayCta={{ label: "Schedule Service", href: "/contact" }}
        showPayments
        caption={
          <>
            From same-day AC repair to a full system upgrade, our technicians
            roll out of Acworth and cover the whole Allatoona region —{" "}
            <span className="text-[var(--color-ink)] font-medium">
              licensed, insured, and family-owned since 1990.
            </span>
          </>
        }
      />

      <TrustRow />
      <StatsStrip />
      <ServicesSection />
      <WhyUsSection />
      <ServiceAreaSection />

      <CTASection
        eyebrow="Free Consultation"
        title="Let's keep your home comfortable — all year."
        subtitle="Call our Acworth office or send a message. We respond fast, quote honestly, and back every job with 35 years of experience."
      />
    </>
  );
}

function StatsStrip() {
  const stats = [
    { value: `${site.yearsInBusiness}+`, label: "Years in business" },
    { value: "24/7", label: "Emergency service" },
    { value: "Ruud", label: "Certified installer" },
    { value: "100%", label: "Family owned" },
  ];
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-8 border-y border-[var(--color-border)] py-10 md:grid-cols-4 md:gap-12">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[var(--color-ink)] tracking-tight">
                {s.value}
              </div>
              <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="What we do"
          title="HVAC services that keep you comfortable."
          description="Every job is scoped, quoted, and performed by our own technicians — no subcontractors, no surprises."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.title}
                  width={800}
                  height={500}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"
                />
                <div className="absolute left-5 top-5 flex size-11 items-center justify-center rounded-2xl bg-white/95 backdrop-blur-md">
                  <Image
                    src={s.icon}
                    alt=""
                    aria-hidden
                    width={28}
                    height={28}
                    style={{ width: "28px", height: "28px" }}
                  />
                </div>
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/85">
                    {s.tagline}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[15px] text-[var(--color-ink-muted)] leading-relaxed">
                  {s.blurb}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] group-hover:text-[var(--color-accent)]">
                  Explore service
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const points = [
    {
      title: "Licensed & insured",
      body: "Georgia license #CR005691. Full liability coverage on every call.",
    },
    {
      title: "Ruud-certified installs",
      body: "Industry-leading equipment with manufacturer-backed warranties.",
    },
    {
      title: "Family-owned since 1990",
      body: "Three decades of neighbors across the Atlanta metro.",
    },
    {
      title: "Honest, upfront pricing",
      body: "Clear estimates. Military and senior discounts available.",
    },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="flex justify-center">
          <SectionHeader
            eyebrow="Why Allatoona"
            title={
              <>
                A neighbor,{" "}
                <span className="text-[var(--color-accent)]">not a call center.</span>
              </>
            }
            description="When something goes wrong with your system, you want to talk to the people who can fix it. That's us."
          />
        </div>

        <div className="mt-14 mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-alt)]">
          <Image
            src="/images/ac-unit-outside.webp"
            alt="Central AC unit installed outside a home in Acworth, GA"
            width={1600}
            height={900}
            className="h-[260px] w-full object-cover sm:h-[340px] md:h-[420px]"
          />
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
              <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m4 10 4 4 8-8"/>
                </svg>
              </div>
              <h3 className="font-semibold text-[var(--color-ink)]">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceAreaSection() {
  const areas = [
    "Acworth",
    "Kennesaw",
    "Woodstock",
    "Canton",
    "Marietta",
    "Cartersville",
    "Roswell",
  ];
  return (
    <section className="py-20 md:py-28 bg-[var(--color-surface-alt)]">
      <div className="container-page">
        <div className="flex justify-center">
          <SectionHeader
            eyebrow="Where we work"
            title={
              <>
                Serving Acworth &{" "}
                <span className="text-[var(--color-accent)]">greater Atlanta.</span>
              </>
            }
            description="Our trucks roll out of Acworth and cover the whole Allatoona lake region and beyond."
          />
        </div>

        <div className="mt-14 mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-white">
          <Image
            src="/images/map-1.webp"
            alt="Map of Allatoona Heating & Cooling service area in North Georgia"
            width={1600}
            height={1100}
            className="h-[300px] w-full object-cover sm:h-[400px] md:h-[500px]"
          />
        </div>

        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-3">
          {areas.map((a) => (
            <li key={a}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-ink)]">
                <span
                  aria-hidden
                  className="inline-block size-1.5 rounded-full bg-[var(--color-accent)]"
                />
                {a}, GA
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

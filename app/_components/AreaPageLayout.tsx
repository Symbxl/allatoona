import Image from "next/image";
import Link from "next/link";
import { services, serviceAreas, type AreaSlug } from "./site-data";
import { CTASection } from "./CTASection";
import { SectionHeader } from "./SectionHeader";
import { TrustRow } from "./TrustRow";
import { PageHero } from "./PageHero";

export function AreaPageLayout({ slug }: { slug: AreaSlug }) {
  const area = serviceAreas.find((a) => a.slug === slug)!;
  const otherAreas = serviceAreas.filter((a) => a.slug !== slug);
  return (
    <>
      <PageHero
        eyebrow={`Serving ${area.name}, ${area.state}`}
        title={
          <>
            HVAC service in{" "}
            <span className="text-[var(--color-accent)]">{area.name}</span>,
            Georgia.
          </>
        }
        subtitle={`Allatoona Heating & Cooling has served ${area.name} homeowners and businesses for 35 years. From same-day AC repair to complete system upgrades, we're the local team you can trust.`}
        image="/images/ac-unit-outside.webp"
        imageAlt={`Central AC unit serviced by Allatoona Heating & Cooling in ${area.name}, GA`}
      />

      <TrustRow />

      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow={`${area.name} HVAC services`}
              title={
                <>
                  Everything your{" "}
                  <span className="text-[var(--color-accent)]">
                    {area.name} home
                  </span>{" "}
                  needs.
                </>
              }
              description={`Whether it's a broken AC in July or a furnace tune-up in October, our technicians roll out of Acworth and cover the full ${area.name} area.`}
            />
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[var(--color-ink-muted)] leading-relaxed">
                    {s.blurb}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--color-surface-alt)]">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow="Why locals call us"
              title={
                <>
                  Your{" "}
                  <span className="text-[var(--color-accent)]">{area.name}</span>{" "}
                  HVAC neighbors.
                </>
              }
              description="Three decades of service in this area means we know the homes, the subdivisions, and the quirks of Georgia weather."
            />
          </div>

          <div className="mt-14 mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-white">
            <Image
              src="/images/map-1.webp"
              alt={`Allatoona Heating & Cooling service area including ${area.name}, GA`}
              width={1600}
              height={1100}
              className="h-[260px] w-full object-cover sm:h-[360px] md:h-[460px]"
            />
          </div>

          <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {[
              `Fast response across ${area.name} and nearby zip codes`,
              "Georgia-licensed, insured, and family-owned",
              "Ruud-certified installs with manufacturer warranties",
              "Military and senior discounts",
              "24/7 emergency service — no surcharge surprises",
              "Financing available through Wisetack",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4"
              >
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                  <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m4 10 4 4 8-8"/>
                  </svg>
                </span>
                <span className="text-sm text-[var(--color-ink)]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader eyebrow="Nearby areas" title="We also serve…" />
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {otherAreas.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white transition"
              >
                {a.name}, {a.state} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={`${area.name} Free Consultation`}
        title={`Schedule ${area.name} HVAC service today.`}
        subtitle={`Call our Acworth office or send a message. We'll get a technician scheduled in ${area.name} — often the same day.`}
      />
    </>
  );
}

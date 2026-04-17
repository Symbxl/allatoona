import Image from "next/image";
import Link from "next/link";
import { site, services, type ServiceSlug } from "./site-data";
import { CTASection } from "./CTASection";
import { SectionHeader } from "./SectionHeader";
import { PageHero } from "./PageHero";

export interface ServicePageProps {
  slug: ServiceSlug;
  hero: {
    eyebrow: string;
    title: React.ReactNode;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  bullets: { title: string; body: string }[];
  cta: {
    title: string;
    subtitle: string;
  };
}

export function ServicePageLayout({
  slug,
  hero,
  intro,
  bullets,
  cta,
}: ServicePageProps) {
  const otherServices = services.filter((s) => s.slug !== slug);
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.image}
        imageAlt={hero.imageAlt}
      />

      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow={intro.eyebrow}
              title={intro.title}
            />
          </div>

          <div className="mx-auto mt-10 max-w-3xl prose-brand space-y-4 text-center md:text-left">
            {intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-14 mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bullets.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-[var(--color-border)] bg-white p-6"
              >
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                  <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m4 10 4 4 8-8"/>
                  </svg>
                </div>
                <h3 className="font-semibold text-[var(--color-ink)]">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                  {b.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <a href={site.phoneHref} className="btn-primary">
              Call {site.phone}
            </a>
            <Link href="/contact" className="btn-secondary">
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--color-surface-alt)]">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow="Other services"
              title="Explore more HVAC solutions."
            />
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                  />
                  <div className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-xl bg-white/95 backdrop-blur-md">
                    <Image
                      src={s.icon}
                      alt=""
                      aria-hidden
                      width={24}
                      height={24}
                      style={{ width: "24px", height: "24px" }}
                    />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[var(--color-ink)]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                    {s.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Get Started"
        title={cta.title}
        subtitle={cta.subtitle}
      />
    </>
  );
}

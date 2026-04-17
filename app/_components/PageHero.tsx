import Image from "next/image";
import Link from "next/link";
import { Pill } from "./Pill";
import { site } from "./site-data";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  ctaPrimary,
  ctaSecondary,
  compact,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-gradient-to-b from-[var(--color-surface-alt)] to-transparent"
      />
      <div
        className={`container-page relative ${
          compact ? "py-14 md:py-20" : "pt-14 pb-16 md:pt-20 md:pb-24"
        }`}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <Pill>{eyebrow}</Pill>
          <h1 className="heading-display text-4xl sm:text-5xl md:text-6xl text-[var(--color-ink)]">
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-2xl text-[17px] md:text-lg text-[var(--color-ink-muted)] leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            {ctaPrimary ? (
              <Link href={ctaPrimary.href} className="btn-primary">
                {ctaPrimary.label}
              </Link>
            ) : (
              <a href={site.phoneHref} className="btn-primary">
                Call {site.phone}
              </a>
            )}
            {ctaSecondary ? (
              <Link href={ctaSecondary.href} className="btn-secondary">
                {ctaSecondary.label}
              </Link>
            ) : (
              <Link href="/contact" className="btn-secondary">
                Request a quote
              </Link>
            )}
          </div>
        </div>

        {image && (
          <div className="relative mx-auto mt-12 max-w-6xl">
            <div className="overflow-hidden rounded-[28px] md:rounded-[36px] shadow-[var(--shadow-lift)]">
              <Image
                src={image}
                alt={imageAlt ?? ""}
                width={1600}
                height={1000}
                priority
                className="h-[280px] w-full object-cover sm:h-[380px] md:h-[480px]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

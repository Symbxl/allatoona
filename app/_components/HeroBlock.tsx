import Image from "next/image";
import Link from "next/link";
import { Pill } from "./Pill";
import { PaymentOptions } from "./PaymentOptions";
import { site } from "./site-data";

export interface HeroBlockProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  image: string;
  imageAlt: string;
  overlayCta?: {
    label: string;
    href: string;
    external?: boolean;
  };
  caption?: React.ReactNode;
  priority?: boolean;
  showPayments?: boolean;
}

export function HeroBlock({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  overlayCta,
  caption,
  priority = true,
  showPayments = false,
}: HeroBlockProps) {
  const cta = overlayCta ?? {
    label: `Call ${site.phone}`,
    href: site.phoneHref,
    external: true,
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-[var(--color-surface-alt)] to-transparent"
      />
      <div className="container-page relative pt-14 pb-20 md:pt-20 md:pb-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <Pill>{eyebrow}</Pill>
          <h1 className="heading-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] text-[var(--color-ink)]">
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-2xl text-[17px] md:text-lg text-[var(--color-ink-muted)] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="relative mx-auto mt-12 max-w-6xl">
          <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px] shadow-[var(--shadow-lift)]">
            <Image
              src={image}
              alt={imageAlt}
              width={1600}
              height={1000}
              priority={priority}
              className="h-[320px] w-full object-cover sm:h-[420px] md:h-[520px]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/5"
            />
            <div className="absolute inset-x-0 bottom-6 flex justify-center md:bottom-8">
              {cta.external ? (
                <a
                  href={cta.href}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-[15px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-[var(--color-ink)]"
                >
                  {cta.label}
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              ) : (
                <Link
                  href={cta.href}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-[15px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-[var(--color-ink)]"
                >
                  {cta.label}
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {showPayments && (
          <div className="mt-10">
            <PaymentOptions />
          </div>
        )}

        {caption && (
          <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] text-[var(--color-ink-muted)] leading-relaxed">
            {caption}
          </p>
        )}
      </div>
    </section>
  );
}

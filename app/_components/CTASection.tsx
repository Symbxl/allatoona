import Link from "next/link";
import { site } from "./site-data";

export function CTASection({
  eyebrow = "Get Started",
  title = "Ready for comfortable air? Let's talk.",
  subtitle = "Tell us what's going on and we'll get a technician scheduled — often the same day.",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[32px] bg-[var(--color-brand)] text-white md:rounded-[40px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-[var(--color-accent)]/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -bottom-32 size-[22rem] rounded-full bg-[var(--color-cool)]/25 blur-3xl"
          />
          <div className="relative flex flex-col items-center gap-6 px-8 py-20 text-center md:px-16 md:py-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
              <span
                aria-hidden
                className="inline-block size-1.5 rounded-full bg-[var(--color-accent)]"
              />
              {eyebrow}
            </span>
            <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl text-white max-w-3xl">
              {title}
            </h2>
            <p className="max-w-2xl text-[17px] md:text-lg text-white/75 leading-relaxed">
              {subtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <a href={site.phoneHref} className="btn-primary">
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn-ghost-light">
                Request a quote →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { services } from "./site-data";

export function ServiceGrid({
  highlight,
}: {
  highlight?: string;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => {
        const active = highlight === s.slug;
        return (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className={`card card-hover group block p-6 ${
              active ? "ring-2 ring-[var(--color-accent)]" : ""
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)]">
                <Image
                  src={s.icon}
                  alt=""
                  width={36}
                  height={36}
                  aria-hidden
                  className="size-8"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                  {s.title}
                </h3>
                <p className="text-[13px] text-[var(--color-accent)] font-medium">
                  {s.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[var(--color-ink-muted)] leading-relaxed">
              {s.blurb}
            </p>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand)] group-hover:text-[var(--color-accent)] transition-colors">
              Explore service
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

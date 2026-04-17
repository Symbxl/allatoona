import { site } from "./site-data";

export function AnnouncementBar() {
  return (
    <div className="bg-[var(--color-brand-dark)] text-white text-[13px]">
      <div className="container-page flex flex-col gap-1 py-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-white/80">
          <span
            aria-hidden
            className="inline-block size-1.5 rounded-full bg-[var(--color-accent)]"
          />
          Military &amp; Senior discounts · 24/7 emergency service
        </p>
        <div className="flex items-center gap-4 text-white/70">
          <span className="hidden sm:inline">{site.license}</span>
          <a
            href={site.phoneHref}
            className="font-semibold text-white hover:text-[var(--color-accent)] transition-colors"
          >
            {site.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

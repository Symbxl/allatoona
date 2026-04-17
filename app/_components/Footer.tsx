import Image from "next/image";
import Link from "next/link";
import { services, serviceAreas, site } from "./site-data";

export function Footer() {
  return (
    <footer className="mt-24 bg-[var(--color-surface-deep)] text-white">
      <div className="container-page py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Image
            src="/logos/logo-white.svg"
            alt={site.shortName}
            width={220}
            height={48}
            style={{ width: "auto", height: "48px" }}
          />
          <p className="text-sm text-white/70 leading-relaxed max-w-xs">
            Family-owned HVAC contractor keeping North Georgia homes comfortable
            for {site.yearsInBusiness}&nbsp;years.
          </p>
          <div className="flex items-center gap-3">
            <SocialLink href={site.social.facebook} label="Facebook">
              <FbIcon />
            </SocialLink>
            <SocialLink href={site.social.instagram} label="Instagram">
              <IgIcon />
            </SocialLink>
            <SocialLink href={site.social.youtube} label="YouTube">
              <YtIcon />
            </SocialLink>
          </div>
        </div>

        <div>
          <FooterHeading>Services</FooterHeading>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <FooterLink href={`/services/${s.slug}`}>{s.title}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Service Areas</FooterHeading>
          <ul className="space-y-2.5 text-sm">
            <li>
              <FooterLink href="/">Acworth, GA</FooterLink>
            </li>
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <FooterLink href={`/${a.slug}`}>
                  {a.name}, {a.state}
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Contact</FooterHeading>
          <ul className="space-y-3 text-sm text-white/75">
            <li>
              <a
                href={site.phoneHref}
                className="block text-lg font-semibold text-white hover:text-[var(--color-accent)] transition-colors"
              >
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="hover:text-white transition-colors break-all"
              >
                {site.email}
              </a>
            </li>
            <li>
              {site.address.street}
              <br />
              {site.address.cityState}
            </li>
            <li className="pt-2 text-white/60">
              {site.hours.weekdays}
              <br />
              <span className="text-[var(--color-accent)]">
                {site.hours.emergency}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved. ·{" "}
            {site.license}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/faqs" className="hover:text-white">
              FAQs
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
            <a
              href={site.financingUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Financing
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
      {children}
    </h3>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-white/75 hover:text-white transition-colors"
    >
      {children}
    </Link>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-white/10 hover:text-white transition"
    >
      {children}
    </a>
  );
}

function FbIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.8c0-.9.25-1.5 1.55-1.5H16.7V4.5c-.3 0-1.3-.1-2.45-.1-2.4 0-4.05 1.45-4.05 4.15v2.35H7.5v3.1h2.7V22h3.3z"/>
    </svg>
  );
}

function IgIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function YtIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
      <path d="M23 7.5c-.27-1.82-1.09-2.64-2.91-2.91C18.2 4.2 12 4.2 12 4.2s-6.2 0-8.09.39C2.09 4.86 1.27 5.68 1 7.5 .6 9.45.6 12 .6 12s0 2.55.4 4.5c.27 1.82 1.09 2.64 2.91 2.91 1.89.39 8.09.39 8.09.39s6.2 0 8.09-.39c1.82-.27 2.64-1.09 2.91-2.91.4-1.95.4-4.5.4-4.5s0-2.55-.4-4.5zM9.75 15.5v-7L15.75 12l-6 3.5z"/>
    </svg>
  );
}

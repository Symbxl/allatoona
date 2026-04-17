import type { Metadata } from "next";
import Image from "next/image";
import { site } from "../_components/site-data";
import { SectionHeader } from "../_components/SectionHeader";
import { PageHero } from "../_components/PageHero";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for HVAC service in Acworth, GA and the surrounding area. Call ${site.phone} or send us a message.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Ready to get{" "}
            <span className="text-[var(--color-accent)]">comfortable?</span>{" "}
            Let&apos;s talk.
          </>
        }
        subtitle="Call us for same-day service or send a message and we'll get back to you quickly. Emergency service available 24/7."
      />

      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
            <InfoCard
              label="Call us"
              primary={
                <a
                  href={site.phoneHref}
                  className="text-xl font-bold text-[var(--color-brand)] hover:text-[var(--color-accent)]"
                >
                  {site.phone}
                </a>
              }
              secondary="Mon–Fri · 8:00 AM – 5:00 PM"
              tertiary="Emergency service 24/7"
              icon={<PhoneIcon />}
            />
            <InfoCard
              label="Email"
              primary={
                <a
                  href={site.emailHref}
                  className="text-lg font-semibold text-[var(--color-brand)] hover:text-[var(--color-accent)] break-all"
                >
                  {site.email}
                </a>
              }
              secondary="We reply within one business day."
              icon={<MailIcon />}
            />
            <InfoCard
              label="Visit"
              primary={
                <span className="text-lg font-semibold text-[var(--color-brand)]">
                  {site.address.street}
                </span>
              }
              secondary={site.address.cityState}
              tertiary={site.license}
              icon={<PinIcon />}
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--color-surface-alt)]">
        <div className="container-page">
          <div className="flex justify-center">
            <SectionHeader
              eyebrow="Send us a message"
              title={
                <>
                  Tell us{" "}
                  <span className="text-[var(--color-accent)]">what you need.</span>
                </>
              }
              description="Fill out the form and a team member will reach out. For urgent repairs, call us — we answer the phone."
            />
          </div>
          <div className="mx-auto mt-12 max-w-3xl rounded-[28px] border border-[var(--color-border)] bg-white p-6 md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[var(--color-border)]">
            <Image
              src="/images/map-2.webp"
              alt="Map of Allatoona Heating & Cooling service area"
              width={1600}
              height={1100}
              className="h-[240px] w-full object-cover sm:h-[320px] md:h-[400px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({
  label,
  primary,
  secondary,
  tertiary,
  icon,
}: {
  label: string;
  primary: React.ReactNode;
  secondary: string;
  tertiary?: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
      <div className="flex size-11 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
        {icon}
      </div>
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
        {label}
      </p>
      <div className="mt-1.5">{primary}</div>
      <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{secondary}</p>
      {tertiary && (
        <p className="mt-0.5 text-sm text-[var(--color-accent)]">{tertiary}</p>
      )}
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92Z"/>
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="m3 7 9 6 9-6"/>
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

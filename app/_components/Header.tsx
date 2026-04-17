"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site, services, serviceAreas } from "./site-data";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[var(--color-border)]/70">
      <div className="container-page flex items-center justify-between gap-8 py-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/logos/logo-color.svg"
            alt={site.shortName}
            width={320}
            height={72}
            priority
            style={{ width: "auto", height: "68px" }}
            className="md:[height:80px]"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-[14px] text-[var(--color-ink-muted)]">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <Dropdown
            label="Services"
            items={services.map((s) => ({
              href: `/services/${s.slug}`,
              label: s.title,
              desc: s.tagline,
            }))}
          />
          <Dropdown
            label="Service Areas"
            items={serviceAreas.map((a) => ({
              href: `/${a.slug}`,
              label: `${a.name}, ${a.state}`,
            }))}
          />
          <NavLink href="/faqs">FAQs</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={site.phoneHref}
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
          >
            <PhoneIcon />
            {site.phone}
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex size-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] transition"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[var(--color-border)] bg-white">
          <div className="container-page py-4 space-y-1 text-[15px]">
            <MobileLink href="/" onClick={() => setOpen(false)}>
              Home
            </MobileLink>
            <MobileLink href="/about" onClick={() => setOpen(false)}>
              About
            </MobileLink>
            <MobileGroup label="Services">
              {services.map((s) => (
                <MobileLink
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  onClick={() => setOpen(false)}
                  nested
                >
                  {s.title}
                </MobileLink>
              ))}
            </MobileGroup>
            <MobileGroup label="Service Areas">
              {serviceAreas.map((a) => (
                <MobileLink
                  key={a.slug}
                  href={`/${a.slug}`}
                  onClick={() => setOpen(false)}
                  nested
                >
                  {a.name}, {a.state}
                </MobileLink>
              ))}
            </MobileGroup>
            <MobileLink href="/faqs" onClick={() => setOpen(false)}>
              FAQs
            </MobileLink>
            <MobileLink href="/contact" onClick={() => setOpen(false)}>
              Contact
            </MobileLink>
            <a
              href={site.financingUrl}
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg px-3 py-2.5 text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-alt)]"
            >
              Financing ↗
            </a>
            <a href={site.phoneHref} className="btn-primary mt-2 w-full">
              <PhoneIcon /> Call {site.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="hover:text-[var(--color-ink)] transition-colors"
    >
      {children}
    </Link>
  );
}

function Dropdown({
  label,
  items,
}: {
  label: string;
  items: { href: string; label: string; desc?: string }[];
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="inline-flex items-center gap-1 hover:text-[var(--color-ink)] transition-colors"
      >
        {label}
        <ChevronIcon />
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 w-[280px] -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-2 shadow-[var(--shadow-lift)]">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2.5 hover:bg-[var(--color-surface-alt)]"
            >
              <div className="font-semibold text-[var(--color-ink)]">
                {item.label}
              </div>
              {item.desc && (
                <div className="text-[13px] text-[var(--color-ink-muted)]">
                  {item.desc}
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileLink({
  href,
  children,
  onClick,
  nested,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
  nested?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block rounded-lg py-2.5 hover:bg-[var(--color-surface-alt)] ${
        nested ? "pl-6 pr-3 text-[var(--color-ink-muted)]" : "px-3 font-medium"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
        {label}
      </div>
      {children}
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92Z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16"/>
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18"/>
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M5.5 7.5 10 12l4.5-4.5"/>
    </svg>
  );
}

"use client";

import { useState } from "react";
import { services } from "../_components/site-data";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-soft)] p-8 text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
          <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m4 10 4 4 8-8"/>
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-[var(--color-ink)]">
          Thanks — we got your message.
        </h3>
        <p className="mt-2 text-[var(--color-ink-muted)]">
          A team member will reach out shortly. Need help faster? Call{" "}
          <a href="tel:+17709264023" className="font-semibold text-[var(--color-accent)]">
            (770) 926-4023
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setStatus("sent");
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" name="firstName" required autoComplete="given-name" />
        <Field label="Last name" name="lastName" required autoComplete="family-name" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Zip code" name="zip" autoComplete="postal-code" />
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
            Service
          </span>
          <select
            name="service"
            className="h-12 w-full rounded-xl border border-[var(--color-border-strong)] bg-white px-4 text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)]/15"
            defaultValue=""
          >
            <option value="" disabled>
              Choose a service…
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
          Message
        </span>
        <textarea
          name="message"
          rows={5}
          required
          className="w-full rounded-xl border border-[var(--color-border-strong)] bg-white px-4 py-3 text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)]/15"
          placeholder="Tell us what's going on with your system or what you'd like installed."
        />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send message →
      </button>
      <p className="text-xs text-[var(--color-ink-muted)]">
        By sending, you agree we may contact you about your request. We don't
        share your info.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
        {label}
        {required && <span className="text-[var(--color-accent)]"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        className="h-12 w-full rounded-xl border border-[var(--color-border-strong)] bg-white px-4 text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus:border-[var(--color-accent)] focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)]/15"
      />
    </label>
  );
}

export function PaymentOptions({
  compact = false,
  hideLabel = false,
}: {
  compact?: boolean;
  hideLabel?: boolean;
}) {
  const chipBase = compact
    ? "inline-flex h-5 items-center justify-center rounded-[4px] border border-white/15 bg-white px-1.5 shadow-[0_1px_2px_rgba(10,22,40,0.06)]"
    : "inline-flex h-8 items-center justify-center rounded-md border border-[var(--color-border)] bg-white px-2.5 shadow-[0_1px_2px_rgba(10,22,40,0.04)]";

  const textChip = compact
    ? `${chipBase} gap-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[var(--color-ink)]`
    : `${chipBase} gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]`;

  return (
    <div
      className={
        compact
          ? "flex flex-wrap items-center gap-2"
          : "flex flex-col items-center gap-3"
      }
    >
      {!hideLabel && (
        <p
          className={
            compact
              ? "text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60"
              : "text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-muted)]"
          }
        >
          We accept
        </p>
      )}
      <ul
        className={
          compact
            ? "flex flex-wrap items-center gap-1.5"
            : "flex flex-wrap items-center justify-center gap-2"
        }
      >
        <li className={chipBase} aria-label="Visa">
          <VisaMark compact={compact} />
        </li>
        <li className={chipBase} aria-label="Mastercard">
          <MastercardMark compact={compact} />
        </li>
        <li className={chipBase} aria-label="American Express">
          <AmexMark compact={compact} />
        </li>
        <li className={chipBase} aria-label="Discover">
          <DiscoverMark compact={compact} />
        </li>
        <li className={textChip} aria-label="Check">
          <CheckIcon />
          Check
        </li>
        <li className={textChip} aria-label="Cash">
          <CashIcon />
          Cash
        </li>
      </ul>
    </div>
  );
}

function VisaMark({ compact }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 16"
      className={compact ? "h-[9px] w-auto" : "h-[14px] w-auto"}
      aria-hidden
    >
      <text
        x="0"
        y="13"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="15"
        letterSpacing="0.5"
        fill="#1A1F71"
      >
        VISA
      </text>
    </svg>
  );
}

function MastercardMark({ compact }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 36 22"
      className={compact ? "h-[12px] w-auto" : "h-[18px] w-auto"}
      aria-hidden
    >
      <circle cx="13" cy="11" r="9" fill="#EB001B" />
      <circle cx="23" cy="11" r="9" fill="#F79E1B" />
      <path d="M18 4.5a9 9 0 0 1 0 13 9 9 0 0 1 0-13Z" fill="#FF5F00" />
    </svg>
  );
}

function AmexMark({ compact }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 16"
      className={compact ? "h-[10px] w-auto" : "h-[14px] w-auto"}
      aria-hidden
    >
      <rect width="48" height="16" rx="2" fill="#2E77BC" />
      <text
        x="24"
        y="11.5"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontSize="8.5"
        letterSpacing="0.5"
        fill="#ffffff"
      >
        AMEX
      </text>
    </svg>
  );
}

function DiscoverMark({ compact }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 72 16"
      className={compact ? "h-[10px] w-auto" : "h-[14px] w-auto"}
      aria-hidden
    >
      <text
        x="0"
        y="12.5"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="800"
        fontStyle="italic"
        fontSize="12"
        letterSpacing="-0.1"
        fill="#231F20"
      >
        Discover
      </text>
      <circle cx="65" cy="12" r="3" fill="#F27712" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3 text-[var(--color-ink-muted)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="6" width="18" height="12" rx="1.5" />
      <path d="M3 10h18" />
      <path d="M7 14h4" />
    </svg>
  );
}

function CashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3 text-[var(--color-ink-muted)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2.5" y="6.5" width="19" height="11" rx="1.5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M5.5 9.5v.01M18.5 14.5v.01" />
    </svg>
  );
}

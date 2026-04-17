export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-muted)] shadow-[0_1px_2px_rgba(10,22,40,0.04)]">
      <span
        aria-hidden
        className="inline-block size-1.5 rounded-full bg-[var(--color-accent)]"
      />
      {children}
    </span>
  );
}

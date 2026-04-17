import Image from "next/image";
import { trustBadges } from "./site-data";

export function TrustRow({ variant = "light" }: { variant?: "light" | "dark" }) {
  const label =
    variant === "dark"
      ? "text-white/60"
      : "text-[var(--color-ink-muted)]";
  const divider =
    variant === "dark" ? "border-white/10" : "border-[var(--color-border)]";
  return (
    <div className={`border-y ${divider} py-8`}>
      <div className="container-page">
        <p
          className={`text-center text-[11px] font-semibold uppercase tracking-[0.2em] ${label}`}
        >
          Recognized & Reviewed By
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {trustBadges.map((b) => (
            <Image
              key={b.src}
              src={b.src}
              alt={b.alt}
              width={120}
              height={60}
              style={{ width: "auto", height: "40px" }}
              className="opacity-80 hover:opacity-100 transition"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

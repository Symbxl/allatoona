import { Pill } from "./Pill";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  const alignClass =
    align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-5 max-w-3xl ${alignClass}`}>
      {eyebrow && <Pill>{eyebrow}</Pill>}
      <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl text-[var(--color-ink)]">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-[var(--color-ink-muted)] leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}

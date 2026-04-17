import type { Metadata } from "next";
import { ServicePageLayout } from "../../_components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Furnace Repair in Acworth, GA",
  description:
    "Trusted furnace repair and installation services in Acworth, GA. Fast, efficient heating service for homes and businesses.",
};

export default function FurnaceRepairPage() {
  return (
    <ServicePageLayout
      slug="furnace-repair"
      hero={{
        eyebrow: "Furnace Repair",
        title: (
          <>
            Reliable heat —{" "}
            <span className="text-[var(--color-accent)]">when you need it</span>
            .
          </>
        ),
        subtitle:
          "Whether you need an emergency repair or a brand-new system, our technicians diagnose and fix furnace problems the first time.",
        image: "/images/technician-furnace.webp",
        imageAlt: "Technician repairing a furnace in Acworth, GA",
      }}
      intro={{
        eyebrow: "Stay warm",
        title: "Furnace service you can trust.",
        paragraphs: [
          "A furnace that quits in January isn't a Monday problem — it's a right-now problem. We respond quickly to no-heat calls and keep trucks stocked with common parts so most repairs happen in a single visit.",
          "For new installations, we recommend high-efficiency Ruud furnaces engineered to reduce heat loss through insulated cabinet walls and deliver consistent, comfortable warmth. Licensed, insured and family-owned since 1990.",
        ],
      }}
      bullets={[
        {
          title: "Emergency heat",
          body: "24/7 emergency service means you're not shivering until Monday.",
        },
        {
          title: "Full diagnostics",
          body: "Combustion, airflow, gas pressure, controls — we check the whole system, not just the obvious.",
        },
        {
          title: "Fix it once",
          body: "We repair to the root cause and explain what failed and why.",
        },
        {
          title: "Efficient upgrades",
          body: "If it's time to replace, we size the right system for your home and budget.",
        },
      ]}
      cta={{
        title: "Install the furnace you deserve.",
        subtitle:
          "Ask about financing, high-efficiency models, and our workmanship guarantee.",
      }}
    />
  );
}

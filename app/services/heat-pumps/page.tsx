import type { Metadata } from "next";
import { ServicePageLayout } from "../../_components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Heat Pump Installation & Repair in Acworth, GA",
  description:
    "High-efficiency heat pump installation, maintenance and repair for homes and businesses in Acworth, GA and the Atlanta metro.",
};

export default function HeatPumpsPage() {
  return (
    <ServicePageLayout
      slug="heat-pumps"
      hero={{
        eyebrow: "Heat Pumps",
        title: (
          <>
            One system.{" "}
            <span className="text-[var(--color-accent)]">Year-round</span>{" "}
            comfort.
          </>
        ),
        subtitle:
          "Energy-efficient heat pumps sized for your home. We handle installation, maintenance and repair for residential and commercial clients.",
        image: "/images/technician-heat-pump.webp",
        imageAlt: "Technician repairing a heat pump in Acworth, GA",
      }}
      intro={{
        eyebrow: "Efficiency that pays back",
        title: "Install a heat pump that actually makes sense.",
        paragraphs: [
          "Heat pumps move heat instead of generating it, which is why they're one of the most efficient ways to condition a home in North Georgia's climate. We help you pick the right SEER / HSPF rating for the balance of upfront cost and long-term savings.",
          "Higher efficiency models cost more up front, but the operational savings typically offset the difference quickly. We'll run the numbers with you honestly and specify equipment that fits your home, not just the truck.",
        ],
      }}
      bullets={[
        {
          title: "Right-sized installs",
          body: "Manual J load calculations to make sure your system actually fits your home.",
        },
        {
          title: "All-season comfort",
          body: "Quiet operation, even temperatures, and dehumidification in summer.",
        },
        {
          title: "Maintenance plans",
          body: "Annual tune-ups that extend system life and keep efficiency high.",
        },
        {
          title: "Warranty-backed",
          body: "Manufacturer warranties on equipment plus our own workmanship guarantee.",
        },
      ]}
      cta={{
        title: "Get expert heat pump assistance.",
        subtitle:
          "Call our Acworth office for a free consultation. We'll walk you through options with zero pressure.",
      }}
    />
  );
}

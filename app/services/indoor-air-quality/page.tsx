import type { Metadata } from "next";
import { ServicePageLayout } from "../../_components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Indoor Air Quality in Acworth, GA",
  description:
    "Air purification, filtration and ventilation services that make the air in your home measurably cleaner.",
};

export default function IAQPage() {
  return (
    <ServicePageLayout
      slug="indoor-air-quality"
      hero={{
        eyebrow: "Indoor Air Quality",
        title: (
          <>
            Breathe{" "}
            <span className="text-[var(--color-accent)]">cleaner air</span> at
            home.
          </>
        ),
        subtitle:
          "Indoor air can be up to five times more polluted than the air outside. Our purification, filtration and ventilation upgrades fix that.",
        image: "/images/technician-air-quality.webp",
        imageAlt:
          "Technician checking indoor air quality in a home in Acworth, GA",
      }}
      intro={{
        eyebrow: "Why it matters",
        title: "Clean air is a health upgrade, not a luxury.",
        paragraphs: [
          "Poor indoor air quality is linked to asthma, allergies and respiratory infections. If anyone in your family has trouble breathing — especially during allergy season — your HVAC system is part of the solution.",
          "We install air purifiers, whole-home filtration, UV germicidal systems and balanced ventilation. After a short assessment we recommend a mix that actually solves the problem, tuned to your home's size, pets, and existing ductwork.",
        ],
      }}
      bullets={[
        {
          title: "Whole-home filtration",
          body: "Media filters and HEPA-grade solutions that capture far more than the stock filter.",
        },
        {
          title: "UV germicidal",
          body: "In-duct UV-C lamps that neutralize mold, bacteria and viruses as air passes through.",
        },
        {
          title: "Humidity control",
          body: "Balanced whole-home humidifiers and dehumidifiers for year-round comfort.",
        },
        {
          title: "Fresh-air ventilation",
          body: "Balanced ventilation bringing in filtered outside air without wasting energy.",
        },
      ]}
      cta={{
        title: "Work with our air quality specialists.",
        subtitle:
          "We'll start with an assessment and recommend an upgrade path that fits your budget and your home.",
      }}
    />
  );
}

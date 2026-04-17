import type { Metadata } from "next";
import { ServicePageLayout } from "../../_components/ServicePageLayout";

export const metadata: Metadata = {
  title: "Wine Cellar Cooling Units in Acworth, GA",
  description:
    "Specialized wine cellar cooling units that maintain the exact temperature and humidity your collection needs.",
};

export default function WineCellarPage() {
  return (
    <ServicePageLayout
      slug="wine-cellar-cooling"
      hero={{
        eyebrow: "Wine Cellar Cooling",
        title: (
          <>
            The right climate for your{" "}
            <span className="text-[var(--color-accent)]">collection</span>.
          </>
        ),
        subtitle:
          "If you have a wine cellar and want to install a cooling unit — or need a maintenance check on what you have — we're the company for the job.",
        image: "/images/wine-cellar.webp",
        imageAlt: "Wine cellar with cooling unit in a home in Acworth, GA",
      }}
      intro={{
        eyebrow: "Precision cooling",
        title: "Cooling units designed for wine, not just rooms.",
        paragraphs: [
          "A standard HVAC system can't hold the tight temperature and humidity bands wine demands. We install and service specialized wine cellar cooling units — ducted or through-the-wall — that keep your cellar between 55–58°F and 60–70% humidity year round.",
          "Family-owned and serving North Georgia for over three decades, we handle residential cellars from the modest 50-bottle closet up to full custom rooms.",
        ],
      }}
      bullets={[
        {
          title: "Extended shelf life",
          body: "Hold the stable conditions that let wines age gracefully instead of spoiling.",
        },
        {
          title: "Better tasting bottles",
          body: "Temperature swings flatten flavor. Consistency preserves it.",
        },
        {
          title: "Lower spoilage risk",
          body: "Protect the investment in your cellar with equipment purpose-built for it.",
        },
        {
          title: "Expert installation",
          body: "Properly sized units, insulated ductwork, and humidity balanced from day one.",
        },
      ]}
      cta={{
        title: "Team up with us on your cellar.",
        subtitle:
          "From a small closet conversion to a full custom cellar, we'll specify the right equipment and install it clean.",
      }}
    />
  );
}

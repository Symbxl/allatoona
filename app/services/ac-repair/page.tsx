import type { Metadata } from "next";
import { ServicePageLayout } from "../../_components/ServicePageLayout";

export const metadata: Metadata = {
  title: "AC Repair in Acworth, GA",
  description:
    "Dependable air conditioning repair and maintenance for homes and businesses in Acworth, GA and the surrounding area.",
};

export default function ACRepairPage() {
  return (
    <ServicePageLayout
      slug="ac-repair"
      hero={{
        eyebrow: "AC Repair",
        title: (
          <>
            Keep cool with{" "}
            <span className="text-[var(--color-accent)]">fast, dependable</span>{" "}
            AC repair.
          </>
        ),
        subtitle:
          "Fast service without sacrificing high-quality workmanship. Residential and commercial AC repair across Acworth and the Atlanta metro.",
        image: "/images/ac-units-pair.webp",
        imageAlt:
          "Two central AC units installed side-by-side outside a home in Acworth, GA",
      }}
      intro={{
        eyebrow: "Stay cool",
        title: "Air conditioning repair you can depend on.",
        paragraphs: [
          "When your AC starts short-cycling, blowing warm air, or making noises it shouldn't, you don't want a long wait. Our technicians show up fast, diagnose thoroughly, and get your system running before it gets worse.",
          "We install and service industry-leading Ruud equipment and help you with refrigerant levels, airflow, thermostat calibration and proper sizing. With over three decades of experience, we've seen every AC issue North Georgia can throw at a system.",
        ],
      }}
      bullets={[
        {
          title: "Same-day service",
          body: "We prioritize no-cool calls and aim to be at your door the same day, often within hours.",
        },
        {
          title: "Honest diagnosis",
          body: "No upselling — we quote the fix, not a full replacement unless it's truly needed.",
        },
        {
          title: "All major brands",
          body: "We service every common residential and light-commercial brand, from Ruud and Trane to Goodman and Carrier.",
        },
        {
          title: "Workmanship warranty",
          body: "Every repair is backed by our own guarantee on top of manufacturer parts warranties.",
        },
      ]}
      cta={{
        title: "Maintain your AC today.",
        subtitle:
          "Schedule a tune-up before the next heat wave, or call us now if something's wrong.",
      }}
    />
  );
}

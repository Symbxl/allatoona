import type { Metadata } from "next";
import { AreaPageLayout } from "../_components/AreaPageLayout";

export const metadata: Metadata = {
  title: "HVAC Service in Marietta, GA",
  description:
    "Trusted HVAC contractor serving Marietta, GA. AC repair, furnace repair, heat pumps, indoor air quality and more — family-owned for 35 years.",
};

export default function MariettaPage() {
  return <AreaPageLayout slug="marietta-ga" />;
}

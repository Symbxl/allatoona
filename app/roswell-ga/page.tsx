import type { Metadata } from "next";
import { AreaPageLayout } from "../_components/AreaPageLayout";

export const metadata: Metadata = {
  title: "HVAC Service in Roswell, GA",
  description:
    "Trusted HVAC contractor serving Roswell, GA. AC repair, furnace repair, heat pumps, indoor air quality and more — family-owned for 35 years.",
};

export default function RoswellPage() {
  return <AreaPageLayout slug="roswell-ga" />;
}

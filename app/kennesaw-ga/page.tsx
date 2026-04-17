import type { Metadata } from "next";
import { AreaPageLayout } from "../_components/AreaPageLayout";

export const metadata: Metadata = {
  title: "HVAC Service in Kennesaw, GA",
  description:
    "Trusted HVAC contractor serving Kennesaw, GA. AC repair, furnace repair, heat pumps, indoor air quality and more — family-owned for 35 years.",
};

export default function KennesawPage() {
  return <AreaPageLayout slug="kennesaw-ga" />;
}

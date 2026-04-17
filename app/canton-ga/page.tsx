import type { Metadata } from "next";
import { AreaPageLayout } from "../_components/AreaPageLayout";

export const metadata: Metadata = {
  title: "HVAC Service in Canton, GA",
  description:
    "Trusted HVAC contractor serving Canton, GA. AC repair, furnace repair, heat pumps, indoor air quality and more — family-owned for 35 years.",
};

export default function CantonPage() {
  return <AreaPageLayout slug="canton-ga" />;
}

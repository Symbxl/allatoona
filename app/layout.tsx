import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "./_components/Header";
import { Footer } from "./_components/Footer";
import { AnnouncementBar } from "./_components/AnnouncementBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.allatoonaheatingandairga.com"),
  title: {
    default: "Allatoona Heating & Cooling — Trusted HVAC Contractor in Acworth, GA",
    template: "%s | Allatoona Heating & Cooling",
  },
  description:
    "Family-owned HVAC contractor serving Acworth, Kennesaw, Woodstock, Canton, Marietta, Cartersville and Roswell, GA for 35 years. AC repair, furnace repair, heat pumps, indoor air quality and wine cellar cooling.",
  keywords: [
    "HVAC Acworth GA",
    "AC repair Acworth",
    "furnace repair Acworth",
    "heat pumps Georgia",
    "indoor air quality",
    "wine cellar cooling",
  ],
  openGraph: {
    title: "Allatoona Heating & Cooling — Trusted HVAC in Acworth, GA",
    description:
      "Family-owned HVAC contractor serving the Atlanta metro area for 35 years.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

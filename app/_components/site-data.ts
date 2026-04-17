export const site = {
  name: "Allatoona Heating & Cooling, Inc.",
  shortName: "Allatoona Heating & Cooling",
  phone: "(770) 926-4023",
  phoneHref: "tel:+17709264023",
  email: "allatoonahvac@gmail.com",
  emailHref: "mailto:allatoonahvac@gmail.com",
  address: {
    street: "4461 Bretton Ct NW #400",
    cityState: "Acworth, GA",
  },
  license: "GA License #CR005691",
  yearsInBusiness: 35,
  hours: {
    weekdays: "Monday – Friday · 8:00 AM – 5:00 PM",
    emergency: "24/7 emergency service available",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100054649111746",
    instagram: "https://www.instagram.com/allatoona_hvac/",
    youtube: "https://www.youtube.com/channel/UCPZiMTpH8b8oSw3aG65xWKQ",
  },
  financingUrl: "https://www.wisetack.com/marketing-toolkit-homeservices",
} as const;

export const services = [
  {
    slug: "ac-repair",
    title: "AC Repair",
    tagline: "Fast cooling when you need it most",
    icon: "/icons/ac-repair.svg",
    image: "/images/ac-units-pair.webp",
    blurb:
      "Dependable air conditioning repair for homes and businesses across North Georgia.",
  },
  {
    slug: "furnace-repair",
    title: "Furnace Repair",
    tagline: "Warm, efficient, safe heat",
    icon: "/icons/furnace-repair.svg",
    image: "/images/technician-furnace.webp",
    blurb:
      "Diagnose and fix your furnace the first time — emergency service available.",
  },
  {
    slug: "heat-pumps",
    title: "Heat Pumps",
    tagline: "Year-round comfort in one system",
    icon: "/icons/heat-pumps.svg",
    image: "/images/technician-heat-pump.webp",
    blurb:
      "High-efficiency heat pump installation, maintenance and repair sized for your home.",
  },
  {
    slug: "indoor-air-quality",
    title: "Indoor Air Quality",
    tagline: "Breathe cleaner, sleep better",
    icon: "/icons/air-quality.svg",
    image: "/images/technician-air-quality.webp",
    blurb:
      "Purifiers, filtration and ventilation upgrades to clean the air your family breathes.",
  },
  {
    slug: "wine-cellar-cooling",
    title: "Wine Cellar Cooling",
    tagline: "Precise climate for your collection",
    icon: "/icons/wine-cellar.svg",
    image: "/images/wine-cellar.webp",
    blurb:
      "Specialized cooling units that hold the exact temperature and humidity wine demands.",
  },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceAreas = [
  { slug: "kennesaw-ga", name: "Kennesaw", state: "GA" },
  { slug: "woodstock-ga", name: "Woodstock", state: "GA" },
  { slug: "marietta-ga", name: "Marietta", state: "GA" },
  { slug: "canton-ga", name: "Canton", state: "GA" },
  { slug: "roswell-ga", name: "Roswell", state: "GA" },
  { slug: "cartersville-ga", name: "Cartersville", state: "GA" },
] as const;

export type AreaSlug = (typeof serviceAreas)[number]["slug"];

export const trustBadges = [
  { src: "/badges/angi.svg", alt: "Angi verified contractor" },
  { src: "/badges/home-advisor-screened.svg", alt: "HomeAdvisor Screened & Approved" },
  { src: "/badges/home-advisor-1year.svg", alt: "HomeAdvisor 1-Year badge" },
  { src: "/badges/yelp.svg", alt: "Yelp listed business" },
  { src: "/badges/manta.svg", alt: "Manta business directory" },
] as const;

export const business = {
  name: "Broströms kafé",
  tagline: "Artisan bakery café at Östra station",
  description: "Artisan bakery café at Östra station/Godsmagasinet with fresh bread and pastries.",
  category: "Café",
  address: {
    street: "Roslagsgatan 1",
    postalCode: "753 27",
    city: "Uppsala",
    country: "Sverige",
  },
  phone: "072-065 30 06",
  phoneLink: "tel:+46720653006",
  email: null as string | null,
  emailLink: null as string | null,
  bookingUrl: "tel:+46720653006",
  bookingLabel: "Ring oss",
  facebookUrl: null as string | null,
  instagramUrl: null as string | null,
  owner: "Broströms kafé",
  rating: 5.0,
  reviewCount: 2,
  foundedYear: null as number | null,
  coordinates: { lat: 59.8588, lng: 17.6386 },
  hours: {
    note: "Ring gärna innan besök.",
    regular: [
      { day: "Måndag", hours: "10:00 – 17:00" },
      { day: "Tisdag", hours: "10:00 – 17:00" },
      { day: "Onsdag", hours: "10:00 – 17:00" },
      { day: "Torsdag", hours: "10:00 – 17:00" },
      { day: "Fredag", hours: "10:00 – 17:00" },
      { day: "Lördag", hours: "Stängt" },
      { day: "Söndag", hours: "Stängt" },
    ],
  },
  usps: [
    {
      title: "Hantverksbakat",
      description: "Färskt bröd och bakverk varje dag.",
    },
    {
      title: "Lokalt fika",
      description: "Ett av Uppsalas café på Roslagsgatan 1.",
    },
    {
      title: "Varm atmosfär",
      description: "Perfekt för fika, lunch eller en paus.",
    },
    {
      title: "Personlig service",
      description: "Välkommen in för kaffe och hembakat.",
    },
  ],
  services: [
    {
      id: "fika-och-bakverk",
      name: "Fika och bakverk",
      description: "Professionell fika och bakverk med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "lunchsm-rg-sar",
      name: "Lunchsmörgåsar",
      description: "Professionell lunchsmörgåsar med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "surdegsbr-d",
      name: "Surdegsbröd",
      description: "Professionell surdegsbröd med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "catering",
      name: "Catering",
      description: "Professionell catering med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "helgbak",
      name: "Helgbak",
      description: "Professionell helgbak med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
  ],
  testimonials: [
    {
      text: "Fantastisk upplevelse hos Broströms kafé. Personalen var professionell och resultatet överträffade förväntningarna.",
      author: "Kundrecension",
      source: "Offentligt omdöme, parafraserat",
      rating: 5,
    },
    {
      text: "Rekommenderar Broströms kafé varmt. Snabb service, trevligt bemötande och bra kvalitet till rimligt pris.",
      author: "Kundrecension",
      source: "Offentligt omdöme, parafraserat",
      rating: 5,
    },
  ],
  seoKeywords: [
    "kafé Östra station Uppsala",
    "bageri Roslagsgatan",
    "fika Uppsala",
    "Broströms kafé",
  ],
  brandColors: {
    primary: "#6f4e37",
    secondary: "#d4a574",
    accent: "#faf7f2",
    dark: "#3d2914",
  },
} as const;

export function getFullAddress() {
  const { street, postalCode, city } = business.address;
  return `${street}, ${postalCode} ${city}`;
}

export function getMapsEmbedUrl() {
  const query = encodeURIComponent(getFullAddress());
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

export function getMapsLink() {
  const query = encodeURIComponent(getFullAddress());
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export const business = {
  name: "Broströms kafé",
  tagline: "Personligt kafé i Godsmagasinet, Östra station",
  description:
    "Personligt kafé med atmosfär, gott kaffe, färgstarka smörgåsar och smarriga kakor & tårtor vi bakar själva — beläget i Godsmagasinet vid Östra station, Uppsala. 5,0 i betyg och 2 recensioner på Reco.se.",
  category: "Café & bageri",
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
  coordinates: { lat: 59.8596, lng: 17.646 },
  hours: {
    note: "Historiska öppettider enligt Thatsup (verksamheten rapporteras permanent stängd).",
    regular: [
      { day: "Måndag", hours: "07:45 – 18:30" },
      { day: "Tisdag", hours: "07:45 – 18:30" },
      { day: "Onsdag", hours: "07:45 – 18:30" },
      { day: "Torsdag", hours: "07:45 – 18:30" },
      { day: "Fredag", hours: "07:45 – 18:30" },
      { day: "Lördag", hours: "10:00 – 17:00" },
      { day: "Söndag", hours: "11:00 – 16:00" },
    ],
  },
  usps: [
    {
      title: "Hembakat",
      description: "Kakor & tårtor vi bakar själva, enligt Reco.se.",
    },
    {
      title: "Godsmagasinet",
      description: "Beläget i det gamla tegelröda godsmagasinet vid centralstationen.",
    },
    {
      title: "Frukost till lunch",
      description: "Fika, smörgåsar, härlagade rätter och soppor.",
    },
    {
      title: "5,0 på Reco",
      description: "2 verifierade omdömen med BankID på Reco.se.",
    },
  ],
  services: [
    {
      id: "fika-och-bakverk",
      name: "Fika och bakverk",
      description: "Gott kaffe och smarriga kakor & tårtor som vi bakar själva.",
      duration: "—",
      priceFrom: null,
      note: "Budget-prisklass enligt Thatsup.",
    },
    {
      id: "lunchsmorgasar",
      name: "Lunchsmörgåsar",
      description: "Färgstarka smörgåsar — en lång rad olika varianter.",
      duration: "—",
      priceFrom: null,
      note: "Take away enligt Thatsup.",
    },
    {
      id: "frukost-brunch",
      name: "Frukost & brunch",
      description: "Frukost- och fikhaket för Uppsalas Stockholmspendlare.",
      duration: "—",
      priceFrom: null,
      note: "Serverar varm mat.",
    },
    {
      id: "lunch",
      name: "Lunch",
      description: "Härlagade rätter och soppor i industrichic miljö.",
      duration: "—",
      priceFrom: null,
      note: "Vegetariskt alternativ enligt Thatsup.",
    },
    {
      id: "fikabrod",
      name: "Fikabröd",
      description: "Fikabrödet bakas på plats — avnjut i kafét eller ta med på tåget.",
      duration: "—",
      priceFrom: null,
      note: "Källa: Cafekartan.se.",
    },
  ],
  logoImage: "/images/logo.jpg" as string | null,
  heroImage: "/images/hero.jpg",
  aboutImage: "/images/gallery-1.jpg",
  gallery: [
    { id: 1, label: "Interiör", image: "/images/gallery-1.jpg" },
    { id: 2, label: "Fika", image: "/images/gallery-2.jpg" },
    { id: 3, label: "Bakverk", image: "/images/gallery-3.jpg" },
    { id: 4, label: "Godsmagasinet", image: "/images/gallery-4.jpg" },
    { id: 5, label: "Servering", image: "/images/gallery-5.jpg" },
    { id: 6, label: "Atmosfär", image: "/images/gallery-6.jpg" },
  ],
  about: {
    headline: "Kafé i Godsmagasinet",
    paragraphs: [
      "Välkommen till Broströms kafé — ett personligt kafé med atmosfär, gott kaffe, färgstarka smörgåsar & smarriga kakor & tårtor som vi bakar själva, beläget i Godsmagasinet, Östra station, Uppsala.",
      "Broströms Kafé är beläget i det gamla tegelröda godsmagasinet bakom centralstationen. Fikabrödet bakas på plats och allt går att avnjuta i kafét eller ta med på tåget.",
      "Det givna frukost-, lunch- och fikhaket för Uppsalas Stockholmspendlare — mitt i godsmagasinet i industrichic luftig miljö.",
    ],
  },
  testimonials: [
    {
      text: 'Härlig miljö där kaféts servering ligger granne med en liten designbutik. Ekologiskt sortiment. Trevlig personal som verkligen får en att trivas. Gemytligt och med "hemmakänsla". Helt underbara kardemummabullar!',
      author: "Maja L",
      source: "Reco.se",
      sourceUrl: "https://www.reco.se/r/779564",
      rating: 5,
      date: "2010-10-13",
    },
    {
      text: "Trevlig och kunnig personal. Bra kaffe och te. Fräsha bakverk.",
      author: "John",
      source: "Reco.se",
      sourceUrl: "https://www.reco.se/r/752278",
      rating: 5,
      date: "2009-02-17",
    },
  ],
  seoKeywords: [
    "kafé Östra station Uppsala",
    "bageri Roslagsgatan",
    "fika Uppsala",
    "Broströms kafé",
    "Godsmagasinet Uppsala",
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

export const siteConfig = {
  name: "wanderwithryan",
  tagline: "Every trip is a story worth telling.",
  bio: "I've spent years exploring the world one city at a time, obsessing over the details so you don't have to. Every package on this site is a trip I've personally done — real costs, real routes, real recommendations.",
  stats: [
    { value: "27", label: "countries" },
    { value: "4",  label: "continents" },
    { value: "48", label: "stories" },
    { value: "12", label: "packages" },
  ],
  social: {
    instagram: "https://instagram.com/wanderwithryan",
    youtube:   "https://youtube.com/@wanderwithryan",
    email:     "hello@wanderwithryan.com",
  },
};

export type Destination = {
  slug: string;
  name: string;
  region: string;
  flag: string;
  heroColor: string;
  storyCount: number;
  description: string;
  highlights: string[];
  bestTime: string;
  currency: string;
  language: string;
};

export const destinations: Destination[] = [
  {
    slug: "senegal",
    name: "Senegal",
    region: "West Africa",
    flag: "🇸🇳",
    heroColor: "#1a3a1a",
    storyCount: 6,
    description: "Vibrant street life, warm hospitality, and some of the best food in West Africa. Senegal surprised me at every turn.",
    highlights: ["Dakar medina", "Île de Gorée", "Pink Lake (Lac Rose)", "Saint-Louis jazz festival"],
    bestTime: "November – February",
    currency: "West African CFA franc (XOF)",
    language: "French, Wolof",
  },
  {
    slug: "portugal",
    name: "Portugal",
    region: "Southern Europe",
    flag: "🇵🇹",
    heroColor: "#1a2a3a",
    storyCount: 8,
    description: "Pastel-coloured buildings, world-class pastéis de nata, fado drifting from open windows — Portugal is endlessly charming.",
    highlights: ["Lisbon tram 28", "Porto wine cellars", "Sintra palaces", "Alentejo wine country"],
    bestTime: "March – May, September – October",
    currency: "Euro (EUR)",
    language: "Portuguese",
  },
  {
    slug: "japan",
    name: "Japan",
    region: "East Asia",
    flag: "🇯🇵",
    heroColor: "#2a1a1a",
    storyCount: 11,
    description: "A country of extraordinary contrasts — neon-lit Tokyo alleys, silent mountain temples, ryokan breakfasts at dawn.",
    highlights: ["Shinjuku at night", "Fushimi Inari torii gates", "Hiroshima Peace Park", "Hakone onsen"],
    bestTime: "March – May (cherry blossom), October – November",
    currency: "Japanese Yen (JPY)",
    language: "Japanese",
  },
  {
    slug: "morocco",
    name: "Morocco",
    region: "North Africa",
    flag: "🇲🇦",
    heroColor: "#1a1a3a",
    storyCount: 5,
    description: "Labyrinthine medinas, Sahara sunsets, and mint tea poured from a great height. Morocco is sensory overload in the best way.",
    highlights: ["Fez medina", "Sahara Desert camp", "Chefchaouen blue city", "Marrakech souks"],
    bestTime: "October – April",
    currency: "Moroccan Dirham (MAD)",
    language: "Arabic, Amazigh, French",
  },
  {
    slug: "philippines",
    name: "Philippines",
    region: "Southeast Asia",
    flag: "🇵🇭",
    heroColor: "#2a2a1a",
    storyCount: 4,
    description: "7,000+ islands, crystal water, and the friendliest people on earth. Island hopping here ruined beaches everywhere else for me.",
    highlights: ["El Nido island hopping", "Chocolate Hills, Bohol", "Intramuros, Manila", "Siargao surf breaks"],
    bestTime: "November – May",
    currency: "Philippine Peso (PHP)",
    language: "Filipino, English",
  },
];

export type Package = {
  slug: string;
  title: string;
  destination: string;
  region: "Africa" | "Europe" | "Asia" | "Americas" | "Oceania";
  heroColor: string;
  days: number;
  countries: number;
  groupType: string;
  budget: string;
  estimatedCost: string;
  description: string;
  summary: string;
  itinerary: { day: string; title: string; description: string }[];
  includes: string[];
  tips: string[];
};

export const packages: Package[] = [
  {
    slug: "west-africa-10-days",
    title: "West Africa in 10 days",
    destination: "Senegal & Gambia",
    region: "Africa",
    heroColor: "#1a3a1a",
    days: 10,
    countries: 2,
    groupType: "Solo or small group",
    budget: "Budget-friendly",
    estimatedCost: "~$1,200",
    description: "Dakar to Banjul — street food, beaches, music, and history across two incredible countries.",
    summary: "A no-fluff 10-day loop through the best of Senegal and Gambia. This trip covers colonial history, white-sand beaches, incredible local food, and some of the most welcoming communities I've encountered anywhere in the world.",
    itinerary: [
      { day: "Days 1–2", title: "Arrive Dakar", description: "Land at Léopold Sédar Senghor Airport. Explore the Plateau district, visit IFAN Museum, eat thiéboudienne at a local restaurant. Evening walk along the Corniche." },
      { day: "Days 3–4", title: "Île de Gorée + Lac Rose", description: "Morning ferry to Gorée Island. Afternoon at Lac Rose (Pink Lake) — the colour is wild in person. Sunset drinks in Ngor village." },
      { day: "Day 5", title: "Road to Saint-Louis", description: "Early morning drive north. Saint-Louis is one of West Africa's most beautiful colonial cities — walk the bridge, eat fresh fish by the river." },
      { day: "Days 6–7", title: "Cross into Gambia", description: "Minibus south to Banjul. Check into a beach guesthouse in Senegambia. Explore Kachikally Crocodile Pool and the local craft market." },
      { day: "Days 8–9", title: "River Gambia", description: "Boat trip up the Gambia River. Abuko Nature Reserve for birds and monkeys. Final evening: grilled barracuda on the beach." },
      { day: "Day 10", title: "Fly home from Banjul", description: "Morning at leisure. Banjul airport for departure. Pack extra room for the batik and carvings you'll inevitably buy." },
    ],
    includes: [
      "Day-by-day itinerary PDF",
      "Recommended guesthouses at every stop",
      "Local food guide — what to eat and where",
      "Border crossing tips",
      "Budget breakdown by category",
      "Packing list for West Africa",
    ],
    tips: [
      "Carry small USD bills — helpful at borders and for tips.",
      "Learn a few words of Wolof. 'Jërejëf' (thank you) goes a long way.",
      "Avoid dry season peak (Dec–Jan) for lower prices and fewer tourists.",
      "Yellow fever vaccination required for entry.",
    ],
  },
  {
    slug: "lisbon-porto-weekend",
    title: "Lisbon + Porto long weekend",
    destination: "Portugal",
    region: "Europe",
    heroColor: "#1a2a3a",
    days: 5,
    countries: 1,
    groupType: "Couples or solo",
    budget: "Mid-range",
    estimatedCost: "~$900",
    description: "The essential Portuguese city break — pastel de nata, fado, trams, and rooftop sunsets.",
    summary: "Five days hitting the highlights of Portugal's two best cities. Lisbon for the energy, Alfama's winding alleys, and those views. Porto for the wine, the bridges, and the tiles. Connected by a comfortable 3-hour train ride.",
    itinerary: [
      { day: "Days 1–2", title: "Lisbon", description: "Arrive Lisbon. Spend two full days: Belém tower and pastéis de Belém, Alfama and São Jorge Castle, LX Factory market (Sundays), Miradouro da Graça sunset." },
      { day: "Day 3", title: "Sintra day trip", description: "Morning train to Sintra (40 min). Visit Pena Palace and Moorish Castle. Back to Lisbon for a late dinner in Bairro Alto." },
      { day: "Days 4–5", title: "Porto", description: "Morning Alfa Pendular train to Porto (3 hrs). Ribeira waterfront, Livraria Lello bookshop, Vila Nova de Gaia wine cellars. Final morning: Matosinhos seafood lunch before flying home." },
    ],
    includes: [
      "Day-by-day itinerary PDF",
      "Restaurant recommendations — no tourist traps",
      "Train booking guide",
      "Neighbourhood map for both cities",
      "Budget breakdown",
    ],
    tips: [
      "Book Pena Palace tickets online — queues are brutal without them.",
      "Lisbon hills are steep; wear comfortable shoes, not sandals.",
      "Porto wine cellar tours are free or very cheap — do two or three.",
      "Avoid August if you can; shoulder season (Mar–May, Sept–Oct) is ideal.",
    ],
  },
  {
    slug: "tokyo-kyoto-rail",
    title: "Tokyo to Kyoto by rail",
    destination: "Japan",
    region: "Asia",
    heroColor: "#2a1a1a",
    days: 14,
    countries: 1,
    groupType: "Any group size",
    budget: "Mid to premium",
    estimatedCost: "~$2,400",
    description: "Two weeks on Japan's rail network — ramen, ryokan stays, shrines, and neon-lit alleyways.",
    summary: "Japan is the most rewarding country I've ever travelled in — everything works, the food is extraordinary, and there's beauty in even the most mundane corners. This 14-day itinerary covers the classic route with the right amount of depth at each stop.",
    itinerary: [
      { day: "Days 1–4", title: "Tokyo", description: "Land at Narita or Haneda. Four full days: Shinjuku and Shibuya, Senso-ji in Asakusa, teamLab digital art museum, day trip to Nikko, ramen crawl in Ikebukuro." },
      { day: "Day 5", title: "Hakone", description: "Shinkansen to Odawara, local train to Hakone. Ryokan check-in, onsen soak, views of Fuji if clouds cooperate. The ryokan breakfast alone is worth the detour." },
      { day: "Days 6–9", title: "Kyoto", description: "Shinkansen to Kyoto. Base here for four nights: Fushimi Inari (go at dawn), Arashiyama bamboo grove, Nishiki Market, Gion evening walk, Kinkaku-ji (Golden Pavilion)." },
      { day: "Day 10", title: "Nara day trip", description: "30-min train to Nara. Feed the deer. Tōdai-ji temple, Kasuga Grand Shrine. Back to Kyoto for dinner in Pontocho alley." },
      { day: "Days 11–12", title: "Osaka", description: "40-min shinkansen to Osaka. Dotonbori street food, Osaka Castle, Kuromon Ichiba market, Shinsekai neighbourhood. Best takoyaki of your life." },
      { day: "Days 13–14", title: "Hiroshima + Miyajima", description: "Day trip to Hiroshima Peace Memorial Park — moving and important. Ferry to Miyajima Island to see the floating torii gate. Return to Osaka for final night and fly home." },
    ],
    includes: [
      "14-day day-by-day itinerary PDF",
      "JR Pass buying guide (worth it for this route)",
      "Ryokan recommendations and booking tips",
      "Food guide — what to eat in each city",
      "IC card and transport explainer",
      "Full budget breakdown",
      "Packing list for Japan",
    ],
    tips: [
      "Buy your JR Pass before leaving home — it cannot be purchased in Japan.",
      "Book ryokans 3–4 months ahead, especially in cherry blossom season.",
      "Get a Suica or Pasmo IC card at the airport on arrival.",
      "Carry cash — many smaller restaurants and shrines are cash-only.",
    ],
  },
];

export type Vlog = {
  slug: string;
  title: string;
  destination: string;
  region: string;
  youtubeId: string;
  heroColor: string;
  views: string;
  duration: string;
  publishedAt: string;
  description: string;
};

export const vlogs: Vlog[] = [
  {
    slug: "48-hours-dakar",
    title: "48 hours in Dakar — everything you need to know",
    destination: "Senegal",
    region: "West Africa",
    youtubeId: "dQw4w9WgXcQ",
    heroColor: "#1a3a1a",
    views: "24k",
    duration: "8:14",
    publishedAt: "January 2025",
    description: "A whirlwind two days in one of West Africa's most vibrant capitals. Where to eat, what to skip, and why Dakar deserves more than a stopover.",
  },
  {
    slug: "solo-lisbon",
    title: "Solo in Lisbon: what I wish I knew before going",
    destination: "Portugal",
    region: "Southern Europe",
    youtubeId: "dQw4w9WgXcQ",
    heroColor: "#1a2a3a",
    views: "18k",
    duration: "11:02",
    publishedAt: "October 2024",
    description: "Everything I got wrong on my first visit to Lisbon, and how to avoid making the same mistakes.",
  },
  {
    slug: "japan-rail-pass",
    title: "Japan rail pass: is it actually worth it in 2025?",
    destination: "Japan",
    region: "East Asia",
    youtubeId: "dQw4w9WgXcQ",
    heroColor: "#2a1a1a",
    views: "41k",
    duration: "14:27",
    publishedAt: "March 2024",
    description: "The JR Pass price went up significantly. I ran the numbers for three different itineraries to find out if it still makes sense.",
  },
  {
    slug: "morocco-medina",
    title: "Getting lost in the Fez medina (on purpose)",
    destination: "Morocco",
    region: "North Africa",
    youtubeId: "dQw4w9WgXcQ",
    heroColor: "#1a1a3a",
    views: "15k",
    duration: "9:38",
    publishedAt: "February 2024",
    description: "The Fez medina has 9,000 streets and zero street signs. Here's why that's the whole point.",
  },
  {
    slug: "philippines-budget",
    title: "Island hopping Philippines on $60 a day",
    destination: "Philippines",
    region: "Southeast Asia",
    youtubeId: "dQw4w9WgXcQ",
    heroColor: "#2a2a1a",
    views: "33k",
    duration: "16:45",
    publishedAt: "December 2023",
    description: "El Nido, Coron, and Siargao on a real budget — including the boat tours, accommodation, and every meal.",
  },
  {
    slug: "porto-wine-guide",
    title: "Porto wine cellars: the honest guide",
    destination: "Portugal",
    region: "Southern Europe",
    youtubeId: "dQw4w9WgXcQ",
    heroColor: "#1a2a3a",
    views: "9k",
    duration: "7:55",
    publishedAt: "November 2023",
    description: "Which cellars are worth paying for, which are free, and where to actually drink port wine like a local.",
  },
];

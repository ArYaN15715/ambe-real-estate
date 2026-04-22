export interface Property {
  id: string;
  title: string;
  price: number;
  priceUnit: string;
  location: string;
  type: "Industrial" | "Commercial" | "Residential";
  area: number;
  areaUnit: string;
  description: string;
  features: string[];
  imageUrl: string;
  badge: string;
  status: "Available" | "Under Negotiation";
}

export const properties: Property[] = [
  {
    id: "p1",
    title: "Premium Industrial Warehouse Complex",
    price: 8.5,
    priceUnit: "Cr",
    location: "Savli GIDC, Vadodara",
    type: "Industrial",
    area: 42000,
    areaUnit: "sq ft",
    description:
      "A state-of-the-art industrial warehouse complex in the heart of Savli GIDC, one of Vadodara's most active industrial corridors. The facility features high-bay storage, dedicated loading docks, and robust power infrastructure. Ideal for manufacturing, logistics, and large-scale storage operations.",
    features: [
      "42,000 sq ft built-up area",
      "3-phase 250 KVA power supply",
      "8 heavy-duty loading docks",
      "25-ft clear height warehouse",
      "Dedicated security & CCTV",
      "Direct highway access",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
    badge: "Featured",
    status: "Available",
  },
  {
    id: "p2",
    title: "Modern Commercial Office Tower",
    price: 3.2,
    priceUnit: "Cr",
    location: "Alkapuri, Vadodara",
    type: "Commercial",
    area: 6800,
    areaUnit: "sq ft",
    description:
      "A prestigious commercial office suite in Alkapuri — Vadodara's premier business district. This turnkey space offers unmatched visibility, modern interiors, and a captive client-facing environment. Perfect for corporate headquarters, financial institutions, and professional services firms.",
    features: [
      "6,800 sq ft carpet area",
      "Full glass facade with city views",
      "100% power backup",
      "Central air conditioning",
      "Dedicated parking for 20 vehicles",
      "High-speed fiber internet ready",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&auto=format&fit=crop",
    badge: "Hot Deal",
    status: "Available",
  },
  {
    id: "p3",
    title: "Luxury Residential Villa",
    price: 1.85,
    priceUnit: "Cr",
    location: "Gotri, Vadodara",
    type: "Residential",
    area: 3200,
    areaUnit: "sq ft",
    description:
      "An exquisite 4BHK villa in the upscale Gotri locality, crafted for discerning buyers who value space, privacy, and premium finishes. The property boasts Italian marble flooring, a private garden, and a rooftop terrace with panoramic views. A rare find in one of Vadodara's most sought-after residential pockets.",
    features: [
      "4 BHK with 4 attached baths",
      "Private garden & rooftop terrace",
      "Italian marble & hardwood flooring",
      "Smart home automation",
      "Private pool (12×24 ft)",
      "Gated community with 24/7 security",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80&auto=format&fit=crop",
    badge: "New",
    status: "Available",
  },
  {
    id: "p4",
    title: "Industrial Plot — Dual Access Road",
    price: 12,
    priceUnit: "Cr",
    location: "Padra GIDC, Vadodara",
    type: "Industrial",
    area: 18000,
    areaUnit: "sq yards",
    description:
      "A rare freehold industrial plot with dual-road access in Padra GIDC, one of the fastest-growing industrial zones in Gujarat. The plot is GIDC approved, clear title, and ready for immediate development. Strategic location with proximity to NH48 and Vadodara–Mumbai expressway.",
    features: [
      "18,000 sq yards freehold plot",
      "GIDC approved land use",
      "Dual road access (40 ft + 60 ft)",
      "Water & power connectivity at boundary",
      "Clear title, zero encumbrance",
      "3 km from NH48 interchange",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80&auto=format&fit=crop",
    badge: "Featured",
    status: "Available",
  },
  {
    id: "p5",
    title: "Retail High Street Showroom",
    price: 95,
    priceUnit: "L",
    location: "Fatehgunj, Vadodara",
    type: "Commercial",
    area: 1400,
    areaUnit: "sq ft",
    description:
      "Prime ground-floor retail space on one of Vadodara's busiest high-street corridors in Fatehgunj. Ideal for showrooms, flagship stores, and F&B concepts. High footfall location with excellent brand visibility and established commercial surroundings.",
    features: [
      "1,400 sq ft ground floor",
      "15-ft glass storefront",
      "High vehicular & pedestrian footfall",
      "Ample street parking",
      "Commercial power connection",
      "Surrounded by anchor brands",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80&auto=format&fit=crop",
    badge: "Hot Deal",
    status: "Under Negotiation",
  },
  {
    id: "p6",
    title: "Large Format Warehouse — Logistics Hub",
    price: 14.5,
    priceUnit: "Cr",
    location: "Halol Highway, Vadodara",
    type: "Industrial",
    area: 85000,
    areaUnit: "sq ft",
    description:
      "A massive Grade-A logistics warehouse on the strategic Halol Highway corridor — the backbone of Gujarat's industrial belt. The facility is equipped for multi-tenant or single-tenant operations, with advanced fire suppression systems and automated dock management. A prime investment for logistics and e-commerce operators.",
    features: [
      "85,000 sq ft built-up area",
      "Grade-A construction standard",
      "16 automated loading docks",
      "30-ft clear height",
      "Fire suppression & safety systems",
      "Rail siding available nearby",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop",
    badge: "Featured",
    status: "Available",
  },
  {
    id: "p7",
    title: "3BHK Premium Apartment",
    price: 68,
    priceUnit: "L",
    location: "Karelibaug, Vadodara",
    type: "Residential",
    area: 1650,
    areaUnit: "sq ft",
    description:
      "A beautifully finished 3BHK apartment in a premium residential society in Karelibaug — one of Vadodara's most liveable and well-connected neighbourhoods. Close to top schools, hospitals, and commercial centres. Ready to move in with all modern amenities.",
    features: [
      "3 BHK with 2 attached baths",
      "Club house & swimming pool",
      "Children's play area",
      "Covered parking included",
      "East-facing vastu-compliant",
      "Near Sayajibaug & MS University",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80&auto=format&fit=crop",
    badge: "New",
    status: "Available",
  },
  {
    id: "p8",
    title: "Corporate IT Park — Plug & Play Office",
    price: 2.4,
    priceUnit: "Cr",
    location: "Race Course Road, Vadodara",
    type: "Commercial",
    area: 5200,
    areaUnit: "sq ft",
    description:
      "A fully-fitted plug-and-play commercial office within Vadodara's prestigious Race Course Road corporate belt. Modern open-plan layout with dedicated server room, meeting pods, and a branded lobby. Ideal for IT companies, consulting firms, and regional headquarters seeking a prime business address.",
    features: [
      "5,200 sq ft open-plan floor plate",
      "Furnished with workstations & cabins",
      "Dedicated server & utility room",
      "200 Mbps leased line fiber ready",
      "Backup generator & UPS",
      "Underground parking for 15 cars",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format&fit=crop",
    badge: "New",
    status: "Available",
  },
];

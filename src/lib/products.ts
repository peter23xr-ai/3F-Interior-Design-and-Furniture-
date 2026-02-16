import CRAWLED_DATA from "./crawled_products.json";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  features: string[];
  specs: { [key: string]: string | number };
  isNew?: boolean;
  isSale?: boolean;
  discountPrice?: number;
  arModelUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
}

export const CATEGORIES: Category[] = [
  { id: "sofas", name: "Sofas", count: 12 },
  { id: "beds", name: "Beds", count: 8 },
  { id: "chairs", name: "Chairs", count: 15 },
  { id: "coffee-tables", name: "Coffee Tables", count: 10 },
  { id: "wardrobes", name: "Wardrobes", count: 6 },
  { id: "office", name: "Office Furniture", count: 9 },
];

export const PRODUCTS: Product[] = [
  {
    id: "3f-sofa-001",
    name: "Luxe Modular Sectional Sofa",
    category: "sofas",
    price: 1250000,
    description: "Experience the ultimate in comfort and versatility with our Luxe Modular Sectional. Designed for modern living, this sofa adapts to your space and lifestyle.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800"
    ],
    features: ["Modular design", "Stain-resistant fabric", "Ergonomic support", "Eco-friendly materials"],
    specs: {
      Dimensions: "300cm x 180cm x 85cm",
      Material: "Premium Velvet & Oak Wood",
      Color: "Charcoal Gray",
      Warranty: "5 Years"
    },
    isNew: true,
    arModelUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb"
  },
  {
    id: "3f-bed-001",
    name: "Serenity Storage Bed",
    category: "beds",
    price: 850000,
    description: "Maximize your bedroom space without compromising on style. The Serenity Storage Bed features a hidden hydraulic lift system for effortless access to under-bed storage.",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800"
    ],
    features: ["Hydraulic storage", "Padded headboard", "Space-saving", "Sustainable wood"],
    specs: {
      Size: "King Size (6ft x 6ft)",
      Material: "Engineered Wood & Fabric",
      Color: "Golden Oak",
      Warranty: "3 Years"
    },
    isSale: true,
    discountPrice: 750000
  },
  {
    id: "3f-chair-001",
    name: "ErgoPro Office Chair",
    category: "chairs",
    price: 245000,
    description: "Upgrade your productivity with the ErgoPro. Specifically engineered for long hours of work with advanced lumbar support and breathable mesh.",
    images: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800"
    ],
    features: ["Adjustable lumbar support", "4D Armrests", "Breathable mesh", "Aluminum base"],
    specs: {
      Weight: "15kg",
      Material: "Mesh & Recycled Plastic",
      Color: "Midnight Black",
      Warranty: "2 Years"
    }
  },
  {
    id: "3f-table-001",
    name: "Nordic Coffee Table",
    category: "coffee-tables",
    price: 185000,
    description: "Minimalist aesthetics meet practical function. This coffee table features hidden compartments and a sleek goldenrod finish.",
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800"
    ],
    features: ["Hidden storage", "Scratch-resistant", "Compact design"],
    specs: {
      Dimensions: "100cm x 60cm x 45cm",
      Material: "MDF & Metal",
      Color: "Goldenrod / White",
      Warranty: "1 Year"
    }
  },
  ...CRAWLED_DATA
];

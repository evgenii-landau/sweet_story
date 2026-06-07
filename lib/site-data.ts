export type HeroFeature = { img: string; title: string; sub: string; cta?: string };

export type HeroStory = {
  id: string;
  word: string;
  img: string;
  features: HeroFeature[];
};

export const HERO_STORIES: HeroStory[] = [
  {
    id: "macaron",
    word: "Chic Cravings",
    img: "/assets/products/macaron.webp",
    features: [
      { img: "/assets/small_photos/berries_small.webp", title: "Classic Box", sub: "Delicate berry mix" },
      { img: "/assets/small_photos/macaron_small.webp", title: "Festive Box", sub: "Designer packaging" },
      { img: "/assets/small_photos/macaroons_small.webp", title: "Custom Box", sub: "Personalized design & flavors", cta: "See Details" },
    ],
  },
  {
    id: "croissant",
    word: "Layers of Love",
    img: "/assets/products/croissant.webp",
    features: [
      { img: "/assets/small_photos/cup_of_coffee_small.webp", title: "Classic", sub: "For a breakfast" },
      { img: "/assets/small_photos/butter_small.webp", title: "Delicate", sub: "With creamy filling" },
      { img: "/assets/small_photos/croissant_coffee_small.webp", title: "For just $6", sub: "Breakfast at our bakery", cta: "See Details" },
    ],
  },
  {
    id: "donut",
    word: "Sweet Circles",
    img: "/assets/products/donuts.webp",
    features: [
      { img: "/assets/small_photos/strawberry_small.webp", title: "Jam Session", sub: "Juicy strawberries" },
      { img: "/assets/small_photos/chocolatte_small.webp", title: "Dark Kiss", sub: "Melting chocolate" },
      { img: "/assets/small_photos/donuts_small.webp", title: "From $18", sub: "King Size Box", cta: "Buy Now" },
    ],
  },
];

export type PortfolioItem = {
  img: string;
  chip: string;
  chipGold?: boolean;
  title: string;
  desc: string;
  price: string;
  // Numeric unit price used for cart totals; `price` stays the display string.
  priceValue: number;
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    img: "/assets/products/macaron.webp",
    chip: "Chef's Pick",
    chipGold: true,
    title: "Rose Macarons",
    desc: "Almond shells, rose-petal cream, natural fruit.",
    price: "From $24",
    priceValue: 24,
  },
  {
    img: "/assets/products/croissant.webp",
    chip: "Bestseller",
    title: "Butter Croissant",
    desc: "36-hour laminated Parisian dough.",
    price: "$6",
    priceValue: 6,
  },
  {
    img: "/assets/products/donuts.webp",
    chip: "New",
    title: "Glazed Hearts",
    desc: "Brioche donuts, strawberry & dark glaze.",
    price: "From $18",
    priceValue: 18,
  },
  {
    img: "/assets/products/cake.webp",
    chip: "Custom",
    title: "Celebration Cake",
    desc: "Made to order: see the calculator below.",
    price: "From $80",
    priceValue: 80,
  },
];

// A single line in the cart — portfolio products and configured cake quotes both
// normalise to this shape so add/remove/total logic stays uniform.
export type CartLine = {
  id: string;
  title: string;
  detail?: string;
  img: string;
  unitPrice: number;
  qty: number;
};

export type CakeOption = {
  id: string;
  label: string;
  base?: number;
  serves?: string;
  add?: number;
};

export const CAKE: {
  size: Required<Pick<CakeOption, "id" | "label" | "base" | "serves">>[];
  filling: Required<Pick<CakeOption, "id" | "label" | "add">>[];
  decor: Required<Pick<CakeOption, "id" | "label" | "add">>[];
} = {
  size: [
    { id: "6", label: '6" round', base: 45, serves: "6–8" },
    { id: "8", label: '8" round', base: 70, serves: "10–14" },
    { id: "10", label: '10" round', base: 95, serves: "16–22" },
    { id: "tier", label: "Tiered", base: 160, serves: "30+" },
  ],
  filling: [
    { id: "vanilla", label: "Vanilla bean", add: 0 },
    { id: "choc", label: "Belgian chocolate", add: 12 },
    { id: "berry", label: "Berry compote", add: 15 },
    { id: "caramel", label: "Salted caramel", add: 14 },
  ],
  decor: [
    { id: "minimal", label: "Minimal", add: 0 },
    { id: "flowers", label: "Fresh flowers", add: 25 },
    { id: "gold", label: "Gold leaf", add: 35 },
    { id: "topper", label: "Custom topper", add: 20 },
  ],
};

export type QuoteResult = {
  size: string;
  tiers: number;
  filling: string;
  decor: string;
  rush: boolean;
  total: number;
  // Human-readable one-line config, e.g. '8" round · 2 tiers · Berry · rush'.
  summary: string;
};

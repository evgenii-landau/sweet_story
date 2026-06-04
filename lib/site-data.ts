export type HeroStory = {
  id: string;
  word: string;
  img: string;
  features: [title: string, sub: string][];
};

export const HERO_STORIES: HeroStory[] = [
  {
    id: "macaron",
    word: "Chic Cravings",
    img: "/assets/products/macaron-stack.jpg",
    features: [
      ["Classic Box", "Delicate berry mix"],
      ["Festive Box", "Designer packaging"],
      ["Custom Box", "Personalized design"],
    ],
  },
  {
    id: "croissant",
    word: "Layers of Love",
    img: "/assets/products/croissant.jpg",
    features: [
      ["Classic", "For a breakfast"],
      ["Delicate", "With creamy filling"],
      ["For just $6", "Breakfast at our bakery"],
    ],
  },
  {
    id: "donut",
    word: "Sweet Circles",
    img: "/assets/products/donut-heart.jpg",
    features: [
      ["Jam Session", "Juicy strawberries"],
      ["Dark Kiss", "Melting chocolate"],
      ["From $18", "King Size Box"],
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
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    img: "/assets/products/macaron-stack.jpg",
    chip: "Chef's Pick",
    chipGold: true,
    title: "Rose Macarons",
    desc: "Almond shells, rose-petal cream, natural fruit.",
    price: "From $24",
  },
  {
    img: "/assets/products/croissant.jpg",
    chip: "Bestseller",
    title: "Butter Croissant",
    desc: "36-hour laminated Parisian dough.",
    price: "$6",
  },
  {
    img: "/assets/products/donut-heart.jpg",
    chip: "New",
    title: "Glazed Hearts",
    desc: "Brioche donuts, strawberry & dark glaze.",
    price: "From $18",
  },
  {
    img: "/assets/products/macaron-stack.jpg",
    chip: "Custom",
    title: "Celebration Cake",
    desc: "Made to order — see the calculator below.",
    price: "From $80",
  },
];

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
};

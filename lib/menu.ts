export type Dish = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  note: string;
  image: string;
  category: "Rice" | "Pasta" | "Snacks" | "Yoghurt";
  badges?: string[];
};

export type Juice = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  ingredients: string;
  image: string;
  accent: string;
};

export type Combo = {
  id: string;
  name: string;
  price: number;
  was?: number;
  serves: string;
  includes: string[];
  best: string;
};

export const PROTEINS = [
  { id: "chicken", name: "Chicken", price: 4000 },
  { id: "beef", name: "Beef", price: 3000 },
  { id: "goat", name: "Goat", price: 4000 },
  { id: "fish", name: "Fish", price: 4000 },
];

export const DISHES: Dish[] = [
  {
    id: "native-pasta",
    name: "Native Pasta",
    price: 9500,
    tagline: "Our signature. Hand-rolled pasta folded through a slow, smoky pepper base.",
    note: "Served hot in a clay bowl with a side of peppered protein.",
    image: "/images/dish-native-pasta.jpg",
    category: "Pasta",
    badges: ["Signature", "Chef’s pick"],
  },
  {
    id: "asparagus-bolognese",
    name: "Spaghetti Bolognese",
    price: 6500,
    tagline: "Deep tomato and herb ragù, simmered low until it goes sweet.",
    note: "Comfort in a bowl. The one everyone orders twice.",
    image: "/images/dish-bolognese.jpg",
    category: "Pasta",
  },
  {
    id: "stir-fry-spaghetti",
    name: "Stir Fry Spaghetti",
    price: 7000,
    tagline: "Wok-tossed with peppers, spring onion and a whisper of sesame.",
    note: "Bright, smoky, a little addictive.",
    image: "/images/dish-stirfry.jpg",
    category: "Pasta",
  },
  {
    id: "asun-rice",
    name: "Asun Rice",
    price: 6500,
    tagline: "Smoked goat folded through seasoned rice with roasted pepper oil.",
    note: "For the ones who like it loud.",
    image: "/images/dish-asun-rice.jpg",
    category: "Rice",
    badges: ["Spicy"],
  },
  {
    id: "pineapple-rice",
    name: "Pineapple Rice",
    price: 7000,
    tagline: "Golden rice steamed with fresh pineapple, sweet and gently tart.",
    note: "Served in the pineapple shell when you order the full portion.",
    image: "/images/dish-pineapple-rice.jpg",
    category: "Rice",
    badges: ["Most loved"],
  },
  {
    id: "native-rice",
    name: "Native Rice",
    price: 6000,
    tagline: "Palm oil, dried fish and scent leaf. The taste of a Sunday afternoon.",
    note: "Home, on a plate.",
    image: "/images/dish-native-rice.jpg",
    category: "Rice",
  },
  {
    id: "cinnamon-rice",
    name: "Cinnamon Rice & Stew",
    price: 5000,
    tagline: "Warm cinnamon-scented rice with a rich, slow-cooked stew.",
    note: "Unexpected, then unforgettable.",
    image: "/images/dish-cinnamon-rice.jpg",
    category: "Rice",
  },
  {
    id: "rice-stew",
    name: "Rice & Stew",
    price: 5000,
    tagline: "The classic, done properly. Fried pepper stew, jollof-style rice.",
    note: "Simple never has to mean plain.",
    image: "/images/dish-rice-stew.jpg",
    category: "Rice",
  },
  {
    id: "shawarma",
    name: "Shawarma",
    price: 6500,
    tagline: "Grilled wrap, crunchy slaw, garlic sauce, house pepper.",
    note: "Wrapped in paper so the good stuff stays inside.",
    image: "/images/dish-shawarma.jpg",
    category: "Snacks",
  },
  {
    id: "burger-fries",
    name: "Burger & Fries",
    price: 8000,
    tagline: "Smashed patty, melted cheese, brioche bun, hand-cut fries.",
    note: "The weekend cure.",
    image: "/images/dish-burger.jpg",
    category: "Snacks",
  },
  {
    id: "parfait",
    name: "Parfait",
    price: 7000,
    tagline: "Thick yoghurt layered with granola, mango and berries.",
    note: "Breakfast that feels like a treat.",
    image: "/images/dish-parfait.jpg",
    category: "Yoghurt",
    badges: ["Light"],
  },
  {
    id: "plain-yoghurt",
    name: "Plain Yoghurt",
    price: 5000,
    tagline: "Cultured in-house. Clean, creamy, no added sugar.",
    note: "Good with everything, or on its own.",
    image: "/images/dish-yoghurt.jpg",
    category: "Yoghurt",
    badges: ["Sugar-free"],
  },
];

export const JUICES: Juice[] = [
  {
    id: "pineapple-twist",
    name: "Pineapple Twist",
    price: 4000,
    tagline: "Sweet, sharp, sunshine in a glass.",
    ingredients: "Fresh pineapple · ginger · lime",
    image: "/images/juice-pineapple.jpg",
    accent: "#E8A93C",
  },
  {
    id: "beetroot-detox",
    name: "Beetroot Detox",
    price: 4000,
    tagline: "Deep ruby cleanse for a heavy week.",
    ingredients: "Beetroot · apple · carrot · lemon",
    image: "/images/juice-beetroot.jpg",
    accent: "#8E3B54",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    price: 4000,
    tagline: "Cold-pressed hydration, nothing added.",
    ingredients: "Watermelon · mint",
    image: "/images/juice-watermelon.jpg",
    accent: "#D45B5B",
  },
  {
    id: "carrot",
    name: "Carrot",
    price: 4000,
    tagline: "Earthy, bright, quietly powerful.",
    ingredients: "Carrot · orange · turmeric",
    image: "/images/juice-carrot.jpg",
    accent: "#D9822B",
  },
];

export const COMBOS: Combo[] = [
  {
    id: "sunrise-duo",
    name: "The Sunrise Duo",
    price: 7500,
    was: 8000,
    serves: "2 bottles",
    includes: ["Pineapple Twist", "Carrot"],
    best: "Mornings, before the city wakes up",
  },
  {
    id: "deep-cleanse",
    name: "Deep Cleanse Trio",
    price: 11000,
    was: 12000,
    serves: "3 bottles",
    includes: ["Beetroot Detox", "Carrot", "Watermelon"],
    best: "The day after a big weekend",
  },
  {
    id: "reset-box",
    name: "3-Day Reset Box",
    price: 22000,
    was: 24000,
    serves: "6 bottles · 2 per day",
    includes: ["Rotating daily", "Delivered fresh each morning", "Detox guide card"],
    best: "A gentle reset without going hungry",
  },
  {
    id: "party-pack",
    name: "Wellness Party Pack",
    price: 36000,
    was: 40000,
    serves: "10 bottles",
    includes: ["All four flavours", "Ice-ready packaging", "Serves 8–10 guests"],
    best: "Shortlet weekends, birthdays, small gatherings",
  },
];

export type Plan = {
  id: string;
  name: string;
  days: number;
  price: number;
  perDay: number;
  highlight?: string;
  includes: string[];
};

export const PLANS: Record<"loss" | "gain", Plan[]> = {
  loss: [
    {
      id: "loss-7",
      name: "Gentle Start",
      days: 7,
      price: 45000,
      perDay: 6429,
      includes: [
        "2 meals + 1 juice daily",
        "Calorie-counted portions",
        "Morning detox juice",
        "WhatsApp check-in with the chef",
      ],
    },
    {
      id: "loss-14",
      name: "Steady Shift",
      days: 14,
      price: 85000,
      perDay: 6071,
      highlight: "Most chosen",
      includes: [
        "2 meals + 2 juices daily",
        "Rotating menu, never repeated",
        "Weekly progress call",
        "Portion containers included",
      ],
    },
    {
      id: "loss-30",
      name: "Full Reset",
      days: 30,
      price: 170000,
      perDay: 5667,
      includes: [
        "3 meals + 2 juices daily",
        "Custom portions built for you",
        "Fortnightly in-person review",
        "Free delivery across Lagos mainland",
      ],
    },
  ],
  gain: [
    {
      id: "gain-7",
      name: "Build Week",
      days: 7,
      price: 52000,
      perDay: 7429,
      includes: [
        "3 meals + 1 juice daily",
        "High-protein portions",
        "Protein of your choice daily",
        "WhatsApp check-in with the chef",
      ],
    },
    {
      id: "gain-14",
      name: "Mass Builder",
      days: 14,
      price: 98000,
      perDay: 7000,
      highlight: "Most chosen",
      includes: [
        "3 meals + 2 juices daily",
        "Double protein servings",
        "Two snacks daily",
        "Weekly progress call",
      ],
    },
    {
      id: "gain-30",
      name: "Strength Month",
      days: 30,
      price: 195000,
      perDay: 6500,
      includes: [
        "4 meals + 2 juices daily",
        "Protein and carb targets",
        "Fortnightly in-person review",
        "Free delivery across Lagos mainland",
      ],
    },
  ],
};

export const PROMISES = [
  "Fresh Ingredients",
  "Made With Love",
  "Healthy Choices",
  "Great Taste",
  "Cooked To Order",
  "Where Flavor Meets Wellness",
];

export const CONTACT = {
  instagram: "https://instagram.com/fu_sion_x",
  instagramHandle: "@fu_sion_x",
  whatsapp: "2348065913819",
  whatsappDisplay: "+234 806 591 3819",
  phone: "+2349119315839",
  phoneDisplay: "+234 911 931 5839",
};

export function naira(amount: number) {
  return "\u20A6" + amount.toLocaleString("en-NG");
}

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

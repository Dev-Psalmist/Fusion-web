export type Dish = {
  id: string;
  name: string;
  tagline: string;
  note: string;
  image?: string;
  category: "Rice" | "Pasta" | "Snacks" | "Yoghurt";
  badges?: string[];
};

export type Juice = {
  id: string;
  name: string;
  tagline: string;
  ingredients: string;
  accent: string;
  image: string;
};

export type Combo = {
  id: string;
  name: string;
  serves: string;
  includes: string[];
  best: string;
};

export const PROTEINS = [
  { id: "chicken", name: "Chicken" },
  { id: "beef", name: "Beef" },
  { id: "goat", name: "Goat" },
  { id: "fish", name: "Fish" },
];

export const DISHES: Dish[] = [
  {
    id: "native-pasta",
    name: "Native Pasta",
    tagline: "Our signature. Hand-rolled pasta folded through a slow, smoky pepper base.",
    note: "Served hot in a clay bowl with a side of peppered protein.",
    image: "/images/dish-native-pasta-b9ee5391.jpg",
    category: "Pasta",
    badges: ["Signature", "Chef’s pick"],
  },
  {
    id: "asparagus-bolognese",
    name: "Spaghetti Bolognese",
    tagline: "Deep tomato and herb ragù, simmered low until it goes sweet.",
    note: "Comfort in a bowl. The one everyone orders twice.",
    image: "/images/dish-bolognese-bc4f199d.jpg",
    category: "Pasta",
  },
  {
    id: "stir-fry-spaghetti",
    name: "Stir Fry Spaghetti",
    tagline: "Wok-tossed with peppers, spring onion and a whisper of sesame.",
    note: "Bright, smoky, a little addictive.",
    image: "/images/dish-stirfry-a4b68268.jpg",
    category: "Pasta",
  },
  {
    id: "asun-rice",
    name: "Asun Rice",
    tagline: "Smoked goat folded through seasoned rice with roasted pepper oil.",
    note: "For the ones who like it loud.",
    image: "/images/dish-asun-rice-ef8b9b2b.jpg",
    category: "Rice",
    badges: ["Spicy"],
  },
  {
    id: "pineapple-rice",
    name: "Pineapple Rice",
    tagline: "Golden rice steamed with fresh pineapple, sweet and gently tart.",
    note: "Served in the pineapple shell when you order the full portion.",
    image: "/images/dish-pineapple-rice-c3e0f790.jpg",
    category: "Rice",
    badges: ["Most loved"],
  },
  {
    id: "native-rice",
    name: "Native Rice",
    tagline: "Palm oil, dried fish and scent leaf. The taste of a Sunday afternoon.",
    note: "Home, on a plate.",
    image: "/images/dish-native-rice-624a7be4.jpg",
    category: "Rice",
  },
  {
    id: "cinnamon-rice",
    name: "Cinnamon Rice & Stew",
    tagline: "Warm cinnamon-scented rice with a rich, slow-cooked stew.",
    note: "Unexpected, then unforgettable.",
    image: "/images/dish-cinnamon-rice-37ab2976.jpg",
    category: "Rice",
  },
  {
    id: "rice-stew",
    name: "Rice & Stew",
    tagline: "The classic, done properly. Fried pepper stew, jollof-style rice.",
    note: "Simple never has to mean plain.",
    image: "/images/dish-rice-stew-c989e597.jpg",
    category: "Rice",
  },
  {
    id: "shawarma",
    name: "Shawarma",
    tagline: "Grilled wrap, crunchy slaw, garlic sauce, house pepper.",
    note: "Wrapped in paper so the good stuff stays inside.",
    image: "/images/dish-shawarma-cc3db120.jpg",
    category: "Snacks",
  },
  {
    id: "burger-fries",
    name: "Burger & Fries",
    tagline: "Smashed patty, melted cheese, brioche bun, hand-cut fries.",
    note: "The weekend cure.",
    image: "/images/dish-burger-3efaef5b.jpg",
    category: "Snacks",
  },
  {
    id: "parfait",
    name: "Parfait",
    tagline: "Thick yoghurt layered with granola, mango and berries.",
    note: "Breakfast that feels like a treat.",
    image: "/images/dish-parfait-8e2935f5.jpg",
    category: "Yoghurt",
    badges: ["Light"],
  },
  {
    id: "plain-yoghurt",
    name: "Plain Yoghurt",
    tagline: "Cultured in-house. Clean, creamy, no added sugar.",
    note: "Good with everything, or on its own.",
    image: "/images/dish-plain-yoghurt-5c92cf77.jpg",
    category: "Yoghurt",
    badges: ["Sugar-free"],
  },
];

export const JUICES: Juice[] = [
  {
    id: "pineapple-twist",
    name: "Pineapple Twist",
    tagline: "Sweet, sharp, sunshine in a glass.",
    ingredients: "Fresh pineapple · ginger · lime",
    accent: "#E8A93C",
    image: "/images/juice-pineapple-19b7b0b4.jpg",
  },
  {
    id: "beetroot-detox",
    name: "Beetroot Detox",
    tagline: "Deep ruby cleanse for a heavy week.",
    ingredients: "Beetroot · apple · carrot · lemon",
    accent: "#8E3B54",
    image: "/images/juice-beetroot-b0414dba.jpg",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    tagline: "Cold-pressed hydration, nothing added.",
    ingredients: "Watermelon · mint",
    accent: "#D45B5B",
    image: "/images/juice-watermelon-1e27d05a.jpg",
  },
  {
    id: "carrot",
    name: "Carrot",
    tagline: "Earthy, bright, quietly powerful.",
    ingredients: "Carrot · orange · turmeric",
    accent: "#D9822B",
    image: "/images/juice-carrot-d2038128.jpg",
  },
];

export const JUICE_INTRO =
  "Four bottles, pressed the morning you order and bottled cold. Nothing heated, nothing from concentrate, nothing added. Take one on its own, or let the kitchen build a set around what your week looks like.";

export const COMBOS: Combo[] = [
  {
    id: "sunrise-duo",
    name: "The Sunrise Duo",
    serves: "2 bottles",
    includes: ["Pineapple Twist", "Carrot"],
    best: "Mornings, before the city wakes up",
  },
  {
    id: "deep-cleanse",
    name: "Deep Cleanse Trio",
    serves: "3 bottles",
    includes: ["Beetroot Detox", "Carrot", "Watermelon"],
    best: "The day after a big weekend",
  },
  {
    id: "reset-box",
    name: "3-Day Reset Box",
    serves: "6 bottles · 2 per day",
    includes: ["Rotating daily", "Delivered fresh each morning", "Detox guide card"],
    best: "A gentle reset without going hungry",
  },
  {
    id: "party-pack",
    name: "Wellness Party Pack",
    serves: "10 bottles",
    includes: ["All four flavours", "Ice-ready packaging", "Serves 8–10 guests"],
    best: "Shortlet weekends, birthdays, small gatherings",
  },
];

export type Plan = {
  id: string;
  name: string;
  days: number;
  highlight?: string;
  includes: string[];
};

export const PLANS: Record<"loss" | "gain", Plan[]> = {
  loss: [
    {
      id: "loss-7",
      name: "Gentle Start",
      days: 7,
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
      includes: [
        "3 meals + 2 juices daily",
        "Custom portions built for you",
        "Fortnightly in-person review",
        "Free delivery across Jos and Plateau",
      ],
    },
  ],
  gain: [
    {
      id: "gain-7",
      name: "Build Week",
      days: 7,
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
      includes: [
        "4 meals + 2 juices daily",
        "Protein and carb targets",
        "Fortnightly in-person review",
        "Free delivery across Jos and Plateau",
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
  instagram: "https://instagram.com/fusion_bistro._",
  instagramHandle: "@fusion_bistro._",
  whatsapp: "2348065913819",
  whatsappDisplay: "+234 806 591 3819",
  phone: "+2349119315839",
  phoneDisplay: "+234 911 931 5839",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

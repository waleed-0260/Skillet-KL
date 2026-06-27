import type { Dish, SetMenu } from "@/types";

export const alaCarteMenu: { category: string; items: Dish[] }[] = [
  {
    category: "APPETISER",
    items: [
      {
        id: "alc-app-01",
        name: "Sea Bream",
        description:
          "Delicately cured sea bream with bright citrus notes and a whisper of dill, served with a silky leek velouté.",
        price: 68,
        image:
          "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=740&q=80",
        category: "Appetiser",
      },
      {
        id: "alc-app-02",
        name: "Ratatouille en Fleur",
        description:
          "Provençal vegetables layered with precision, slow-roasted and dressed with a Niçoise vinaigrette and micro herbs.",
        price: 58,
        image:
          "https://images.unsplash.com/photo-1572441713132-51c75654db73?w=740&q=80",
        category: "Appetiser",
      },
      {
        id: "alc-app-03",
        name: "Silkie Chicken Consommé",
        description:
          "A crystalline double consommé of heritage silkie chicken, truffle oil, and delicate mushroom royale.",
        price: 62,
        image:
          "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=740&q=80",
        category: "Appetiser",
      },
      {
        id: "alc-app-04",
        name: "Foie Gras",
        description:
          "Pan-seared foie gras, Sauternes gel, toasted brioche, and a compote of seasonal stone fruit.",
        price: 88,
        supplement: 88,
        supplementLabel: "Supplement",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=740&q=80",
        category: "Appetiser",
        badge: "+RM88",
      },
    ],
  },
  {
    category: "MAIN",
    items: [
      {
        id: "alc-main-01",
        name: "Confit Salmon",
        description:
          "Slow-confit Tasmanian salmon, fennel beurre blanc, compressed cucumber, and salmon roe.",
        price: 118,
        image:
          "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=740&q=80",
        category: "Main",
      },
      {
        id: "alc-main-02",
        name: "Seafood Linguine",
        description:
          "Locally sourced shellfish and premium seafood tossed with housemade linguine in a bisque-enriched sauce.",
        price: 128,
        image:
          "https://img.freepik.com/free-photo/penne-pasta-tomato-sauce-with-chicken-tomatoes-wooden-table_2829-19739.jpg?semt=ais_hybrid&w=740&q=80",
        category: "Main",
      },
      {
        id: "alc-main-03",
        name: "Dry Aged Duck Breast",
        description:
          "28-day dry-aged Muscovy duck breast, roasted beetroot, orange gel, and a robust duck jus.",
        price: 148,
        image:
          "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=740&q=80",
        category: "Main",
      },
      {
        id: "alc-main-04",
        name: "Australian Wagyu Striploin",
        description:
          "Full-blood Wagyu MB7+, bone marrow jus, charred leek, and truffle pomme purée.",
        price: 218,
        supplement: 90,
        supplementLabel: "Supplement",
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?w=740&q=80",
        category: "Main",
        badge: "+RM90",
      },
    ],
  },
  {
    category: "DESSERT",
    items: [
      {
        id: "alc-des-01",
        name: "Spring Harvest",
        description:
          "A composed dessert of seasonal spring fruit, chamomile cream, honeycomb, and elderflower sorbet.",
        price: 58,
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=740&q=80",
        category: "Dessert",
      },
      {
        id: "alc-des-02",
        name: "Texture of Chocolate",
        description:
          "Our signature interactive tableside dessert — seven expressions of single-origin chocolate, finished at your table.",
        price: 88,
        supplement: 50,
        supplementLabel: "Supplement",
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=740&q=80",
        category: "Dessert",
        badge: "+RM50",
      },
    ],
  },
];

export const signatureDishes: Dish[] = [
  {
    id: "sig-01",
    name: "Longan Bread & Beurre Noisette",
    description:
      "The bread course that guests remember long after they've left — housemade longan-infused loaf, warm from the oven, with our cultured beurre noisette.",
    price: 0,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=740&q=80",
    category: "Signature",
  },
  {
    id: "sig-02",
    name: "Texture of Chocolate",
    description:
      "Seven expressions of single-origin chocolate — hot, cold, aerated, dense — assembled tableside by your server. Theatre and technique in equal measure.",
    price: 88,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=740&q=80",
    category: "Dessert",
  },
  {
    id: "sig-03",
    name: "Australian Wagyu Striploin",
    description:
      "Full-blood MB7+ Wagyu from the Southern Highlands, rested and carved tableside, with bone marrow jus and truffle pomme purée.",
    price: 218,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=740&q=80",
    category: "Main",
  },
  {
    id: "sig-04",
    name: "Dry Aged Duck Breast",
    description:
      "28-day dry-aged Muscovy duck — a study in depth of flavour, served with roasted beetroot, orange gel, and a rich duck jus.",
    price: 148,
    image:
      "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=740&q=80",
    category: "Main",
  },
];

export const springDiscoveryMenu: SetMenu = {
  id: "set-discovery",
  name: "Spring Discovery Menu",
  pricePerPerson: 430,
  description:
    "A curated journey through the spring season — five thoughtful courses that evolve with the landscape. RM430 per person.",
  image:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=740&q=80",
  courses: [
    {
      label: "AMUSE BOUCHE",
      items: [
        {
          id: "disc-amuse-01",
          name: "Oyster, Kedondong & Torch Ginger",
          description: "A cool, bright one-bite opening — briney oyster lifted by local kedondong and torch ginger.",
          price: 0,
          image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400&q=80",
          category: "Amuse Bouche",
        },
        {
          id: "disc-amuse-02",
          name: "Quail, Artichoke & Carrot",
          description: "Tender quail with Jerusalem artichoke purée and glazed heritage carrot.",
          price: 0,
          image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=400&q=80",
          category: "Amuse Bouche",
        },
        {
          id: "disc-amuse-03",
          name: "Firefly Squid, Ponzu & Seaweed",
          description: "Seasonal Japanese firefly squid dressed with ponzu and crisp nori.",
          price: 0,
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
          category: "Amuse Bouche",
        },
      ],
    },
    {
      label: "APPETISER",
      items: [
        {
          id: "disc-app-01",
          name: "Abalone",
          description: "Braised Australian abalone, seaweed butter, and a dashi-enriched consommé.",
          price: 0,
          image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
          category: "Appetiser",
        },
      ],
    },
    {
      label: "SUPPLEMENTARY",
      items: [
        {
          id: "disc-supp-01",
          name: "Foie Gras",
          description: "Pan-seared foie gras with Sauternes gel and seasonal fruit compote.",
          price: 90,
          supplement: 90,
          supplementLabel: "Supplement",
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
          category: "Supplementary",
          badge: "+RM90",
        },
      ],
    },
    {
      label: "MAIN",
      items: [
        {
          id: "disc-main-01",
          name: "Threadfin Bream",
          description: "Whole-roasted threadfin bream, saffron beurre blanc, and herb-roasted potato.",
          price: 0,
          image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400&q=80",
          category: "Main",
        },
        {
          id: "disc-main-02",
          name: "Dry Aged Duck Breast",
          description: "28-day dry-aged Muscovy duck, roasted beetroot, and duck jus. (Alternative)",
          price: 0,
          image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=400&q=80",
          category: "Main",
        },
        {
          id: "disc-main-03",
          name: "Japanese Wagyu Striploin",
          description: "A4 Japanese Wagyu, truffle pomme purée, and bone marrow jus.",
          price: 200,
          supplement: 200,
          supplementLabel: "Supplement",
          image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80",
          category: "Main",
          badge: "+RM200",
        },
      ],
    },
    {
      label: "PRE-DESSERT & DESSERT",
      items: [
        {
          id: "disc-des-01",
          name: "Spring Harvest",
          description: "Seasonal spring fruit, chamomile cream, honeycomb, elderflower sorbet.",
          price: 0,
          image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80",
          category: "Dessert",
        },
        {
          id: "disc-des-02",
          name: "Texture of Chocolate",
          description: "Our signature tableside chocolate dessert. (Alternative)",
          price: 0,
          image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80",
          category: "Dessert",
        },
      ],
    },
  ],
  beveragePairings: [
    { label: "4-Glass Beverage Pairing", price: 280 },
  ],
};

export const springDegustationMenu: SetMenu = {
  id: "set-degustation",
  name: "Spring Degustation Menu",
  pricePerPerson: 530,
  description:
    "The full expression of Skillet KL's spring kitchen — eight considered courses for those who want to experience everything. RM530 per person.",
  image:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=740&q=80",
  courses: [
    {
      label: "AMUSE BOUCHE",
      items: [
        {
          id: "deg-amuse-01",
          name: "Oyster, Kedondong & Torch Ginger",
          description: "Briney oyster, kedondong, torch ginger.",
          price: 0,
          image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400&q=80",
          category: "Amuse Bouche",
        },
        {
          id: "deg-amuse-02",
          name: "Quail, Artichoke & Carrot",
          description: "Quail, Jerusalem artichoke, glazed carrot.",
          price: 0,
          image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=400&q=80",
          category: "Amuse Bouche",
        },
        {
          id: "deg-amuse-03",
          name: "Firefly Squid, Ponzu & Seaweed",
          description: "Seasonal firefly squid, ponzu, crisp nori.",
          price: 0,
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
          category: "Amuse Bouche",
        },
      ],
    },
    {
      label: "APPETISER",
      items: [
        {
          id: "deg-app-01",
          name: "Mr. Lee's Asparagus",
          description: "White and green asparagus from Mr. Lee's farm, mimosa egg, and almond vinaigrette.",
          price: 0,
          image: "https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400&q=80",
          category: "Appetiser",
        },
        {
          id: "deg-app-02",
          name: "Silkie Chicken",
          description: "Heritage silkie chicken consommé with truffle oil and mushroom royale.",
          price: 0,
          image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
          category: "Appetiser",
        },
        {
          id: "deg-app-03",
          name: "Abalone",
          description: "Braised Australian abalone, seaweed butter, dashi consommé.",
          price: 0,
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
          category: "Appetiser",
        },
      ],
    },
    {
      label: "SUPPLEMENTARY",
      items: [
        {
          id: "deg-supp-01",
          name: "Foie Gras",
          description: "Pan-seared foie gras, Sauternes gel, seasonal fruit compote.",
          price: 90,
          supplement: 90,
          supplementLabel: "Supplement",
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
          category: "Supplementary",
          badge: "+RM90",
        },
      ],
    },
    {
      label: "MAIN",
      items: [
        {
          id: "deg-main-01",
          name: "Threadfin Bream",
          description: "Whole-roasted threadfin bream, saffron beurre blanc, herb-roasted potato.",
          price: 0,
          image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400&q=80",
          category: "Main",
        },
        {
          id: "deg-main-02",
          name: "Dry Aged Duck Breast",
          description: "28-day dry-aged Muscovy duck, roasted beetroot, duck jus. (Alternative)",
          price: 0,
          image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=400&q=80",
          category: "Main",
        },
        {
          id: "deg-main-03",
          name: "Japanese Wagyu Striploin",
          description: "A4 Japanese Wagyu, truffle pomme purée, bone marrow jus.",
          price: 200,
          supplement: 200,
          supplementLabel: "Supplement",
          image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80",
          category: "Main",
          badge: "+RM200",
        },
      ],
    },
    {
      label: "PRE-DESSERT & DESSERT",
      items: [
        {
          id: "deg-des-01",
          name: "Spring Harvest",
          description: "Seasonal spring fruit, chamomile cream, honeycomb, elderflower sorbet.",
          price: 0,
          image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80",
          category: "Dessert",
        },
        {
          id: "deg-des-02",
          name: "Texture of Chocolate",
          description: "Our signature tableside chocolate experience. (Alternative)",
          price: 0,
          image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80",
          category: "Dessert",
        },
      ],
    },
  ],
  beveragePairings: [
    { label: "4-Glass Beverage Pairing", price: 280 },
    { label: "5-Glass Beverage Pairing", price: 300 },
  ],
};

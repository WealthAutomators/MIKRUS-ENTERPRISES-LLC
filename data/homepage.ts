import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/editorial.jpg",
    headline: "Objects for a Life Well Considered",
    description:
      "A Farmington shop of useful, well-made things — selected for design, durability, and the way they live in a contemporary home.",
    ctaText: "Explore the Shop",
    ctaLink: "/shop",
    secondaryCtaText: "The Mikrus Edit",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const brandStatement = {
  kicker: "Established in Farmington",
  title: "Considered living, beautifully simplified.",
  body: "MIKRUS is not a marketplace of everything. It is a tightly edited shop of objects that earn their place — in the kitchen, on the desk, in a bag, at the table. We look for usefulness first, then design, then the quiet confidence of good materials.",
};

export const curatedCollections = [
  {
    slug: "at-home",
    title: "At Home",
    href: "/categories/home",
    image: "/collections/at-home.jpg",
    caption: "Rooms that feel finished, not decorated.",
  },
  {
    slug: "everyday-objects",
    title: "Everyday Objects",
    href: "/categories/everyday",
    image: "/collections/everyday.jpg",
    caption: "The tools a house actually uses.",
  },
  {
    slug: "gather",
    title: "Gather",
    href: "/categories/entertaining",
    image: "/collections/gather.jpg",
    caption: "A table set without ceremony.",
  },
  {
    slug: "away",
    title: "Away",
    href: "/categories/travel",
    image: "/collections/away.jpg",
    caption: "Bags and companions for short distances.",
  },
  {
    slug: "personal",
    title: "Personal",
    href: "/categories/personal",
    image: "/collections/personal.jpg",
    caption: "Rituals that stay close to the body.",
  },
  {
    slug: "workspace",
    title: "Workspace",
    href: "/categories/workspace",
    image: "/collections/workspace.jpg",
    caption: "Instruments for unhurried work.",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Complimentary Shipping",
    description: "Free standard shipping on orders over $75, from Farmington to your door.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Encrypted, demo-ready checkout with the protections you expect.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Thirty-Day Returns",
    description: "Unused items may be returned within 30 days, simply and without theatre.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Direct Support",
    description: "Write to us Monday through Friday. We answer as a small shop does.",
  },
  {
    id: "5",
    icon: "star",
    title: "Edited Assortment",
    description: "Every product is chosen for usefulness, design, and everyday relevance.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "merino-knit-throw",
  "cast-iron-skillet",
  "leather-wallet",
  "bath-towel-set",
] as const;

export const homepageBestsellerSlugs = [
  "merino-knit-throw",
  "porcelain-mug-pair",
  "celadon-bud-jar",
  "canvas-weekender",
  "yoga-mat",
  "bath-towel-set",
  "woodwick-apothecary-candle",
  "clothbound-notebook",
] as const;

export const homepageFeaturedSlugs = [
  "tripod-floor-lamp",
  "celadon-bud-jar",
  "hammered-copper-kettle",
  "clothbound-notebook",
  "canvas-weekender",
  "stonewashed-linen-bedding",
] as const;

export const homepageNewArrivalSlugs = [
  "tripod-floor-lamp",
  "stoneware-teapot",
  "muted-art-print",
  "canvas-weekender",
  "cotton-overshirt",
  "resin-fountain-pen",
  "glass-perfume",
  "pour-over-coffee-set",
] as const;

export const mikrusEditSlugs = [
  "stonewashed-linen-bedding",
  "celadon-fluted-plate",
  "resin-fountain-pen",
  "canvas-weekender",
  "woodwick-apothecary-candle",
  "field-wristwatch",
] as const;

export const editorialFeature = {
  kicker: "In the room",
  title: "Objects that hold a surface.",
  body: "A jar, a taper, a single stem. The best still lifes are not styled — they are the residue of a house that is actually lived in. We select pieces that look inevitable on a console, a mantel, or a kitchen ledge.",
  image: "/editorial/feature-1.jpg",
  ctaText: "Shop Decor",
  ctaLink: "/categories/decor",
  productSlugs: ["celadon-bud-jar", "brass-candle-holder", "glass-bud-vase"] as const,
};

export const homeObjectsFeature = {
  kicker: "House & object",
  title: "Home, light, and the quiet work of order.",
  body: "Bedding that drapes. A lamp that finds a chair. Baskets, plates, and the kettle that lives on the stove. A contemporary Connecticut house does not need more things — it needs better ones.",
  image: "/editorial/home-objects.jpg",
  links: [
    { label: "Home", href: "/categories/home" },
    { label: "Lighting", href: "/categories/lighting" },
    { label: "Organization", href: "/categories/organization" },
    { label: "Decor", href: "/categories/decor" },
    { label: "Kitchen", href: "/categories/kitchen-dining" },
    { label: "Dining", href: "/categories/entertaining" },
  ],
  productSlugs: [
    "stonewashed-linen-bedding",
    "tripod-floor-lamp",
    "woven-storage-basket",
    "celadon-fluted-plate",
    "hammered-copper-kettle",
    "merino-knit-throw",
  ] as const,
};

export const everydayPersonalFeature = {
  kicker: "On the person",
  title: "Routines, travel, work, and the day as it is.",
  body: "A wallet that thins with use. A tumbler on the desk. A scarf for a Farmington morning. Personal objects should be as considered as the rooms they leave from.",
  image: "/editorial/everyday.jpg",
  ctaText: "Shop Personal",
  ctaLink: "/categories/personal",
  productSlugs: [
    "leather-wallet",
    "grooming-kit",
    "insulated-travel-tumbler",
    "wool-scarf",
    "safety-razor-set",
    "ceramic-jewelry-dish",
  ] as const,
};

export const secondaryCampaign = {
  kicker: "The season",
  title: "A quieter way to furnish a life.",
  body: "New pieces for the table, the desk, and the bag — selected with the same restraint as the rest of the shop.",
  image: "/editorial/campaign.jpg",
  ctaText: "See New Arrivals",
  ctaLink: "/new-arrivals",
  productSlugs: ["canvas-weekender", "stoneware-teapot", "resin-fountain-pen"] as const,
};

export const promotionalStrip = {
  text: "Complimentary standard shipping on orders over $75. Returns accepted within 30 days.",
  href: "/shipping",
};

export const brandPhilosophy = {
  kicker: "The shop",
  title: "We choose less, on purpose.",
  body: "MIKRUS ENTERPRISES LLC is built on a simple editorial idea: that contemporary living is improved by objects that are useful, well-designed, and durable enough to disappear into a routine. We are not interested in trends that expire, or in luxury that announces itself. We are interested in the kettle, the notebook, the lamp, the bag — chosen carefully, then left to do their work.",
  image: "/editorial/philosophy.jpg",
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "The Mikrus Edit",
  description:
    "A short list of pieces that represent the shop: useful, well-made, and ready to live with.",
  buttonText: "View the Edit",
  buttonLink: "/shop",
  image: "/editorial/campaign.jpg",
};

export const aboutSection = {
  title: "A Connecticut shop, edited for contemporary life.",
  description:
    "From 42 Oakland Ave in Farmington, MIKRUS ENTERPRISES LLC selects products for modern households, professionals, and gift buyers who care how things look and how they work. The assortment is broad enough to furnish a life — and narrow enough to trust.",
  checklist: [
    "Selected for usefulness, design, and everyday relevance",
    "Home, table, travel, work, and personal essentials",
    "Complimentary shipping on orders over $75",
    "Direct correspondence, Monday through Friday",
  ],
  buttonText: "The story of the shop",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "A room, assembled",
  description: "A few pieces with enough presence to set a tone — and enough restraint to live together.",
  bannerImage: "/editorial/home-objects.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Travel", slug: "travel" },
  { label: "Gifts", slug: "gifts" },
];

export const newsletter = {
  title: "Notes from the shop",
  description: "Occasional letters on new pieces, considered living, and what we are adding next. No weekly noise.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "stonewashed-linen-bedding",
    name: "Stonewashed Linen Bedding Set",
    category: "Home",
    categorySlug: "home",
    images: [
      "/products/stonewashed-linen-bedding-1.jpg"
    ],
    description: "A quietly substantial linen bedding set with a lived-in drape and a cool, breathable hand. Washed for softness from the first night, it settles into a contemporary bedroom without looking overly styled.",
    features: [
      "Stonewashed European flax linen",
      "Includes fitted sheet, duvet cover, and two pillowcases",
      "Breathable year-round weight",
      "Softens further with every wash"
    ],
    specifications: { "Material": "100% linen", "Includes": "Fitted sheet, duvet cover, 2 pillowcases", "Feel": "Relaxed, stonewashed", "Color": "Warm white" },
    price: 248.00,
    featured: true,
    bestseller: true,
    rating: 4.8,
    reviews: 186,
    stock: 42,
    sku: "MIK-HM-001",
  },
  {
    id: "p2",
    slug: "merino-knit-throw",
    name: "Merino Knit Throw",
    category: "Home",
    categorySlug: "home",
    images: [
      "/products/merino-knit-throw-1.jpg"
    ],
    description: "A heavy rib-knit throw in undyed cream wool, substantial enough for cool evenings and quiet enough to live on a sofa or the foot of a bed. The kind of object that makes a room feel finished.",
    features: [
      "Dense merino wool knit",
      "Generous lap and sofa size",
      "Natural undyed cream",
      "Hangs and folds with weight"
    ],
    specifications: { "Material": "Merino wool", "Size": "50 × 70 in", "Knit": "Heavy rib", "Color": "Natural cream" },
    price: 128.00,
    salePrice: 108.00,
    badge: "Sale",
    featured: true,
    bestseller: true,
    rating: 4.7,
    reviews: 214,
    stock: 58,
    sku: "MIK-HM-002",
  },
  {
    id: "p3",
    slug: "pale-moon-jar",
    name: "Pale Moon Jar",
    category: "Home",
    categorySlug: "home",
    images: [
      "/products/pale-moon-jar-1.jpg"
    ],
    description: "A small, quietly globular jar in pale celadon glaze, with a short neck and an unglazed foot. It holds a handful of stems, or nothing at all — an object that earns its place by proportion.",
    features: [
      "Pale celadon glaze",
      "Compact moon-jar silhouette",
      "Unglazed foot ring",
      "For a single stem or an empty shelf"
    ],
    specifications: { "Material": "Glazed ceramic", "Height": "6 in", "Finish": "Pale celadon", "Use": "Stem vase or object" },
    price: 48.00,
    rating: 4.6,
    reviews: 97,
    stock: 80,
    sku: "MIK-HM-003",
  },
  {
    id: "p4",
    slug: "elmwood-console-table",
    name: "Antique Elm Console Table",
    category: "Home",
    categorySlug: "home",
    images: [
      "/products/elmwood-console-table-1.jpg"
    ],
    description: "A slender antique elm console with a paneled top, recessed stretchers, and quietly hoofed feet. It reads as furniture with a past — useful in an entry, behind a sofa, or against a hall wall.",
    features: [
      "Warm antique elm",
      "Slim console proportions",
      "Paneled top with stretchers",
      "Useful in entry, living, or hall"
    ],
    specifications: { "Material": "Elm", "Dimensions": "42 × 14 × 30 in", "Finish": "Hand-rubbed antique", "Color": "Warm walnut tone" },
    price: 420.00,
    featured: true,
    rating: 4.9,
    reviews: 64,
    stock: 18,
    sku: "MIK-HM-004",
  },
  {
    id: "p5",
    slug: "heritage-wool-rug",
    name: "Heritage Wool Area Rug",
    category: "Home",
    categorySlug: "home",
    images: [
      "/products/heritage-wool-rug-1.jpg"
    ],
    description: "A densely patterned wool rug with a faded terracotta field and sage border. It reads as collected rather than new — the sort of textile that grounds a room without competing with furniture.",
    features: [
      "Hand-knotted wool pile",
      "Low, even surface for furniture",
      "Muted terracotta and sage palette",
      "Works under a table or in a sitting room"
    ],
    specifications: { "Material": "Wool", "Pile": "Low, dense", "Palette": "Terracotta, sage, ivory", "Origin Style": "Traditional field pattern" },
    price: 890.00,
    rating: 4.8,
    reviews: 41,
    stock: 9,
    sku: "MIK-HM-005",
  },
  {
    id: "p6",
    slug: "hammered-copper-kettle",
    name: "Hammered Copper Kettle",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    images: [
      "/products/hammered-copper-kettle-1.jpg"
    ],
    description: "A stovetop kettle in hand-hammered copper with a high-arching bail and a precise pour. It will live on the range as both a working tool and a warm, useful object.",
    features: [
      "Hand-hammered copper body",
      "Arched copper bail handle",
      "Stovetop compatible",
      "Generous everyday capacity"
    ],
    specifications: { "Material": "Copper", "Capacity": "2.0 L", "Use": "Gas or electric coil", "Finish": "Polished copper" },
    price: 96.00,
    featured: true,
    bestseller: true,
    rating: 4.7,
    reviews: 132,
    stock: 36,
    sku: "MIK-KD-001",
  },
  {
    id: "p7",
    slug: "hand-crank-coffee-mill",
    name: "Hand-Crank Coffee Mill",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    images: [
      "/products/hand-crank-coffee-mill-1.jpg"
    ],
    description: "A wooden box mill with a cast hopper, side crank, and a small drawer that catches the grind. It is slower than an electric burr — and better for a morning that is not in a rush.",
    features: [
      "Manual crank grinding",
      "Hardwood box with catch drawer",
      "Cast metal hopper",
      "Adjustable grind from espresso to press"
    ],
    specifications: { "Material": "Hardwood and cast metal", "Operation": "Manual crank", "Catch": "Front drawer", "Color": "Honey oak / nickel" },
    price: 78.00,
    featured: true,
    rating: 4.6,
    reviews: 158,
    stock: 40,
    sku: "MIK-KD-002",
  },
  {
    id: "p8",
    slug: "celadon-fluted-plate",
    name: "Celadon Fluted Dinner Plate",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    images: [
      "/products/celadon-fluted-plate-1.jpg",
      "/products/celadon-fluted-plate-2.jpg"
    ],
    description: "A scalloped celadon plate with a subtle floral well and a glaze that reads sage in daylight. Beautiful alone, better as a set for a considered table.",
    features: [
      "Celadon glaze over stoneware",
      "Fluted, scalloped rim",
      "Dishwasher safe on gentle cycle",
      "Sold individually to build a set"
    ],
    specifications: { "Material": "Glazed stoneware", "Diameter": "10.5 in", "Finish": "Celadon sage", "Care": "Dishwasher safe, gentle" },
    price: 36.00,
    bestseller: true,
    rating: 4.8,
    reviews: 203,
    stock: 96,
    sku: "MIK-KD-003",
  },
  {
    id: "p9",
    slug: "porcelain-mug-pair",
    name: "Porcelain Mug Pair",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    images: [
      "/products/porcelain-mug-pair-1.jpg",
      "/products/porcelain-mug-pair-2.jpg"
    ],
    description: "Two white porcelain mugs with a slightly tapered body and a comfortable handle. Nothing decorative — just the right weight for coffee, tea, or a late broth.",
    features: [
      "Set of two mugs",
      "Vitreous porcelain",
      "Comfortable everyday handle",
      "Microwave and dishwasher safe"
    ],
    specifications: { "Material": "Porcelain", "Set": "2 mugs", "Capacity": "12 oz each", "Color": "White" },
    price: 42.00,
    bestseller: true,
    rating: 4.7,
    reviews: 276,
    stock: 110,
    sku: "MIK-KD-004",
  },
  {
    id: "p10",
    slug: "bamboo-carving-board",
    name: "Bamboo Carving Board",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    images: [
      "/products/bamboo-carving-board-1.jpg",
      "/products/bamboo-carving-board-2.jpg"
    ],
    description: "A large, even-grain bamboo board with an integrated handle cutout. It is the board you leave on the counter because it looks as considered as it works.",
    features: [
      "Dense bamboo surface",
      "Built-in handle grip",
      "Knife-friendly end grain alternative",
      "Oil to maintain the surface"
    ],
    specifications: { "Material": "Bamboo", "Size": "18 × 12 in", "Detail": "Handle cutout", "Care": "Hand wash, oil monthly" },
    price: 54.00,
    rating: 4.5,
    reviews: 119,
    stock: 64,
    sku: "MIK-KD-005",
  },
  {
    id: "p11",
    slug: "cast-iron-skillet",
    name: "Seasoned Cast Iron Skillet",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    images: [
      "/products/cast-iron-skillet-1.jpg"
    ],
    description: "A pre-seasoned skillet with a helper pour lip and a handle that sits well in the hand. For searing, cornbread, and the kind of cooking that does not need another pan.",
    features: [
      "Pre-seasoned cast iron",
      "Even heat retention",
      "Stovetop, oven, and grill safe",
      "Improves with use"
    ],
    specifications: { "Material": "Cast iron", "Diameter": "10.25 in", "Seasoning": "Factory pre-seasoned", "Color": "Black" },
    price: 62.00,
    salePrice: 54.00,
    badge: "Sale",
    featured: true,
    bestseller: true,
    rating: 4.9,
    reviews: 341,
    stock: 52,
    sku: "MIK-KD-006",
  },
  {
    id: "p12",
    slug: "glass-storage-jar",
    name: "Lidded Glass Storage Jar",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    images: [
      "/products/glass-storage-jar-1.jpg",
      "/products/glass-storage-jar-2.jpg"
    ],
    description: "A clear glass canister with a tight lid for flour, oats, coffee, or whatever you want to see rather than hide. Simple enough to live in a row on an open shelf.",
    features: [
      "Clear glass body",
      "Airtight lid",
      "Pantry or counter use",
      "Easy to wash and restock"
    ],
    specifications: { "Material": "Glass", "Capacity": "1.5 L", "Lid": "Airtight", "Color": "Clear" },
    price: 28.00,
    rating: 4.6,
    reviews: 88,
    stock: 90,
    sku: "MIK-KD-007",
  },
  {
    id: "p13",
    slug: "stemmed-wine-glass",
    name: "Stemmed Wine Glass",
    category: "Entertaining",
    categorySlug: "entertaining",
    images: [
      "/products/stemmed-wine-glass-1.jpg"
    ],
    description: "A clear, well-balanced stemmed glass with a modest bowl — not oversized, not precious. Sold individually so you can set a table for two or twelve.",
    features: [
      "Lead-free crystal-clear glass",
      "Balanced stem and foot",
      "Dishwasher safe",
      "Sold as a single glass"
    ],
    specifications: { "Material": "Lead-free glass", "Capacity": "12 oz", "Style": "Universal stem", "Color": "Clear" },
    price: 18.00,
    rating: 4.5,
    reviews: 74,
    stock: 140,
    sku: "MIK-EN-001",
  },
  {
    id: "p14",
    slug: "stoneware-serving-bowl",
    name: "Stoneware Serving Bowl",
    category: "Entertaining",
    categorySlug: "entertaining",
    images: [
      "/products/stoneware-serving-bowl-1.jpg"
    ],
    description: "A generous serving bowl in warm stoneware, sized for a salad, roasted vegetables, or fruit left out through the afternoon.",
    features: [
      "Wide, stable profile",
      "Chip-resistant glaze",
      "Oven safe to 400°F",
      "Works from kitchen to table"
    ],
    specifications: { "Material": "Stoneware", "Diameter": "12 in", "Capacity": "3 qt", "Color": "Warm clay" },
    price: 58.00,
    featured: true,
    rating: 4.7,
    reviews: 91,
    stock: 44,
    sku: "MIK-EN-002",
  },
  {
    id: "p15",
    slug: "walnut-serving-tray",
    name: "Walnut Serving Tray",
    category: "Entertaining",
    categorySlug: "entertaining",
    images: [
      "/products/walnut-serving-tray-1.jpg"
    ],
    description: "A low wooden tray with a quiet rim, meant for coffee service, a bottle and two glasses, or the objects that gather on a coffee table.",
    features: [
      "Walnut-toned hardwood",
      "Low gallery rim",
      "Useful for serving or display",
      "Wipes clean easily"
    ],
    specifications: { "Material": "Hardwood", "Size": "18 × 12 in", "Finish": "Oil", "Color": "Walnut" },
    price: 72.00,
    rating: 4.6,
    reviews: 67,
    stock: 38,
    sku: "MIK-EN-003",
  },
  {
    id: "p16",
    slug: "stoneware-teapot",
    name: "Stoneware Teapot",
    category: "Entertaining",
    categorySlug: "entertaining",
    images: [
      "/products/stoneware-teapot-1.jpg"
    ],
    description: "A compact teapot with a settled, handmade profile. Brews two or three cups without ceremony — the piece you reach for on a slow morning.",
    features: [
      "Stoneware body that holds heat",
      "Fitted lid",
      "Comfortable pour",
      "Everyday two-to-three cup capacity"
    ],
    specifications: { "Material": "Stoneware", "Capacity": "24 oz", "Includes": "Lid", "Color": "Natural clay" },
    price: 64.00,
    newArrival: true,
    rating: 4.8,
    reviews: 112,
    stock: 33,
    sku: "MIK-EN-004",
  },
  {
    id: "p17",
    slug: "salt-pepper-shakers",
    name: "Ceramic Salt & Pepper Pair",
    category: "Entertaining",
    categorySlug: "entertaining",
    images: [
      "/products/salt-pepper-shakers-1.jpg"
    ],
    description: "A small, well-made pair of ceramic shakers. They disappear into a table setting until you need them, which is the point.",
    features: [
      "Ceramic pair",
      "Easy-fill openings",
      "Weighted bases",
      "Neutral glaze"
    ],
    specifications: { "Material": "Ceramic", "Set": "Salt and pepper", "Fill": "Top opening", "Color": "Ivory" },
    price: 32.00,
    rating: 4.4,
    reviews: 55,
    stock: 70,
    sku: "MIK-EN-005",
  },
  {
    id: "p18",
    slug: "celadon-bud-jar",
    name: "Celadon Porcelain Jar",
    category: "Decor",
    categorySlug: "decor",
    images: [
      "/products/celadon-bud-jar-1.jpg",
      "/products/celadon-bud-jar-2.jpg"
    ],
    description: "A small porcelain jar with a pale celadon glaze and a slightly irregular handmade surface. Holds a single stem, or nothing at all.",
    features: [
      "Pale celadon glaze",
      "Compact, rounded form",
      "Works as vase or object",
      "Handmade variation in the surface"
    ],
    specifications: { "Material": "Porcelain", "Height": "5 in", "Use": "Stem vase or object", "Color": "Celadon white" },
    price: 68.00,
    featured: true,
    bestseller: true,
    rating: 4.9,
    reviews: 83,
    stock: 27,
    sku: "MIK-DC-001",
  },
  {
    id: "p19",
    slug: "glass-bud-vase",
    name: "Clear Glass Bud Vase",
    category: "Decor",
    categorySlug: "decor",
    images: [
      "/products/glass-bud-vase-1.jpg",
      "/products/glass-bud-vase-2.jpg"
    ],
    description: "A slender glass vase for a single cutting from the garden or market. Transparent, light, and easy to place in a group of two or three.",
    features: [
      "Clear glass",
      "Narrow neck for a single stem",
      "Stable foot",
      "Looks considered in a pair"
    ],
    specifications: { "Material": "Glass", "Height": "7 in", "Use": "Single stem", "Color": "Clear" },
    price: 24.00,
    rating: 4.6,
    reviews: 101,
    stock: 85,
    sku: "MIK-DC-002",
  },
  {
    id: "p20",
    slug: "muted-art-print",
    name: "Studio Figure Art Print",
    category: "Decor",
    categorySlug: "decor",
    images: [
      "/products/muted-art-print-1.jpg"
    ],
    description: "A square archival print after an Arts and Crafts studio figure — a woman with a scroll, set in a geometric border. The palette is ochre, ink, and paper. Frame it simply in wood.",
    features: [
      "Archival pigment print",
      "Square composition with ornamental border",
      "Ships flat in a rigid mailer",
      "Ready for a simple wood frame"
    ],
    specifications: { "Type": "Archival print", "Size": "16 × 16 in", "Paper": "Heavyweight matte", "Frame": "Not included" },
    price: 85.00,
    newArrival: true,
    rating: 4.7,
    reviews: 59,
    stock: 46,
    sku: "MIK-DC-003",
  },
  {
    id: "p21",
    slug: "brass-candle-holder",
    name: "Cast Brass Candle Holder",
    category: "Decor",
    categorySlug: "decor",
    images: [
      "/products/brass-candle-holder-1.jpg"
    ],
    description: "A solid brass holder with a dark, slightly aged finish. Made for a standard taper — one on a table is enough; two is a setting.",
    features: [
      "Cast brass",
      "Standard taper size",
      "Weighted base",
      "Darkened, unlacquered look"
    ],
    specifications: { "Material": "Brass", "Fits": "Standard taper", "Finish": "Darkened brass", "Care": "Wipe; will patina" },
    price: 46.00,
    featured: true,
    rating: 4.8,
    reviews: 77,
    stock: 48,
    sku: "MIK-DC-004",
  },
  {
    id: "p22",
    slug: "round-wall-mirror",
    name: "Round Wall Mirror",
    category: "Decor",
    categorySlug: "decor",
    images: [
      "/products/round-wall-mirror-1.jpg"
    ],
    description: "A circular mirror with a slim, quiet frame. Hang it in an entry to catch light, or above a console where a rectangle would feel too definite.",
    features: [
      "Slim metal frame",
      "Beveled glass",
      "Ready to hang",
      "Softens a wall of right angles"
    ],
    specifications: { "Diameter": "24 in", "Frame": "Slim metal", "Glass": "Beveled", "Color": "Soft black" },
    price: 165.00,
    rating: 4.7,
    reviews: 94,
    stock: 22,
    sku: "MIK-DC-005",
  },
  {
    id: "p23",
    slug: "ceramic-plant-pot",
    name: "Matte Ceramic Planter",
    category: "Decor",
    categorySlug: "decor",
    images: [
      "/products/ceramic-plant-pot-1.jpg",
      "/products/ceramic-plant-pot-2.jpg"
    ],
    description: "A simple ceramic planter in a matte, mineral glaze. Drainage is considered; the silhouette is not trying to be a statement.",
    features: [
      "Matte ceramic",
      "Drainage hole with saucer",
      "Indoor plant use",
      "Neutral mineral glaze"
    ],
    specifications: { "Material": "Ceramic", "Size": "6 in diameter", "Drainage": "Yes, with saucer", "Color": "Stone" },
    price: 38.00,
    rating: 4.5,
    reviews: 86,
    stock: 61,
    sku: "MIK-DC-006",
  },
  {
    id: "p24",
    slug: "tripod-floor-lamp",
    name: "Tripod Floor Lamp",
    category: "Lighting",
    categorySlug: "lighting",
    images: [
      "/products/tripod-floor-lamp-1.jpg"
    ],
    description: "A tripod floor lamp in a clay-brown enamel with an angled shade that throws light onto a chair or a page. Mid-century in spirit, quiet in a contemporary room.",
    features: [
      "Enameled steel tripod",
      "Adjustable shade angle",
      "In-line switch",
      "Warm clay finish"
    ],
    specifications: { "Material": "Enameled steel", "Height": "58 in", "Bulb": "E26, 60W equivalent LED", "Color": "Clay brown" },
    price: 248.00,
    featured: true,
    bestseller: true,
    newArrival: true,
    rating: 4.8,
    reviews: 71,
    stock: 19,
    sku: "MIK-LT-001",
  },
  {
    id: "p25",
    slug: "standing-desk-lamp",
    name: "Gooseneck Desk Lamp",
    category: "Lighting",
    categorySlug: "lighting",
    images: [
      "/products/standing-desk-lamp-1.jpg"
    ],
    description: "A white gooseneck lamp with a weighted round base and a cone shade that aims light exactly where you are working. Unobtrusive on a desk, useful every evening.",
    features: [
      "Flexible gooseneck arm",
      "Weighted circular base",
      "Compact cone shade",
      "Soft white finish"
    ],
    specifications: { "Material": "Metal", "Height": "16 in adjustable", "Bulb": "E26 LED", "Color": "White" },
    price: 58.00,
    featured: true,
    rating: 4.6,
    reviews: 178,
    stock: 72,
    sku: "MIK-LT-002",
  },
  {
    id: "p26",
    slug: "minimal-wall-clock",
    name: "Minimal Wall Clock",
    category: "Home",
    categorySlug: "home",
    images: [
      "/products/minimal-wall-clock-1.jpg"
    ],
    description: "A silent wall clock with a spare face and slim hands. It keeps time without becoming decoration — or it becomes the only decoration a wall needs.",
    features: [
      "Silent quartz movement",
      "Minimal numeral-free face",
      "Easy wall mount",
      "Soft contrast hands"
    ],
    specifications: { "Movement": "Silent quartz", "Diameter": "12 in", "Power": "AA battery", "Color": "Ivory / charcoal" },
    price: 74.00,
    rating: 4.5,
    reviews: 63,
    stock: 40,
    sku: "MIK-LT-003",
  },
  {
    id: "p27",
    slug: "woven-storage-basket",
    name: "Woven Storage Basket",
    category: "Organization",
    categorySlug: "organization",
    images: [
      "/products/woven-storage-basket-1.jpg",
      "/products/woven-storage-basket-2.jpg"
    ],
    description: "A sturdy woven basket for blankets, kindling, or the things that otherwise collect on a chair. Natural fiber, open weave, useful in more than one room.",
    features: [
      "Natural fiber weave",
      "Structured sides",
      "Two-hand carry",
      "Living room or closet use"
    ],
    specifications: { "Material": "Natural fiber", "Size": "16 × 12 × 10 in", "Handles": "Integrated", "Color": "Natural" },
    price: 52.00,
    bestseller: true,
    rating: 4.7,
    reviews: 145,
    stock: 54,
    sku: "MIK-OR-001",
  },
  {
    id: "p28",
    slug: "lidded-storage-box",
    name: "Lidded Storage Box",
    category: "Organization",
    categorySlug: "organization",
    images: [
      "/products/lidded-storage-box-1.jpg"
    ],
    description: "A lidded box for papers, spare linens, or the objects you want nearby but not visible. Stacks cleanly on a shelf.",
    features: [
      "Fitted lid",
      "Rigid sides",
      "Shelf-friendly proportions",
      "Unobtrusive finish"
    ],
    specifications: { "Material": "Covered board", "Size": "14 × 10 × 8 in", "Lid": "Lift-off", "Color": "Taupe" },
    price: 44.00,
    rating: 4.4,
    reviews: 52,
    stock: 47,
    sku: "MIK-OR-002",
  },
  {
    id: "p29",
    slug: "oak-coat-hooks",
    name: "Oak Wall Hook Rail",
    category: "Organization",
    categorySlug: "organization",
    images: [
      "/products/oak-coat-hooks-1.jpg"
    ],
    description: "A short rail of wooden hooks for coats, bags, and the things that should not end up on the floor. Installs in an entry or a mudroom without looking like hardware.",
    features: [
      "Solid oak rail",
      "Rounded hooks",
      "Hidden mounting",
      "For coats, bags, and scarves"
    ],
    specifications: { "Material": "Oak", "Length": "24 in", "Hooks": "4", "Finish": "Natural oil" },
    price: 58.00,
    rating: 4.6,
    reviews: 81,
    stock: 39,
    sku: "MIK-OR-003",
  },
  {
    id: "p30",
    slug: "floating-wall-shelf",
    name: "Floating Oak Shelf",
    category: "Organization",
    categorySlug: "organization",
    images: [
      "/products/floating-wall-shelf-1.jpg"
    ],
    description: "A single oak shelf with a hidden bracket. For a row of books, a lamp, or the few objects worth looking at every day.",
    features: [
      "Solid oak",
      "Concealed hardware",
      "Holds books and objects",
      "Clean, linear profile"
    ],
    specifications: { "Material": "Oak", "Length": "36 in", "Depth": "8 in", "Mount": "Hidden bracket" },
    price: 86.00,
    rating: 4.7,
    reviews: 69,
    stock: 28,
    sku: "MIK-OR-004",
  },
  {
    id: "p31",
    slug: "entry-key-tray",
    name: "Entry Key Organizer",
    category: "Organization",
    categorySlug: "organization",
    images: [
      "/products/entry-key-tray-1.jpg"
    ],
    description: "A compact organizer for keys, a card, and the small things that otherwise scatter by the door. The last piece of a calmer arrival home.",
    features: [
      "Compact desktop or console size",
      "Dedicated key well",
      "Catches mail and coins",
      "Quiet, useful object"
    ],
    specifications: { "Material": "Wood / composite", "Use": "Entry console", "Holds": "Keys, cards, coin", "Color": "Natural" },
    price: 34.00,
    rating: 4.5,
    reviews: 48,
    stock: 66,
    sku: "MIK-OR-005",
  },
  {
    id: "p32",
    slug: "clothbound-notebook",
    name: "Clothbound Hardcover Notebook",
    category: "Workspace",
    categorySlug: "workspace",
    images: [
      "/products/clothbound-notebook-1.jpg",
      "/products/clothbound-notebook-2.jpg"
    ],
    description: "A cloth-bound notebook with a firm cover and paper that takes ink without fuss. For lists, letters, and the thinking that should not live only on a screen.",
    features: [
      "Cloth hardcover",
      "Lay-flat binding",
      "Fountain-pen friendly paper",
      "Ribbon marker"
    ],
    specifications: { "Pages": "240", "Size": "A5", "Paper": "100 gsm ivory", "Cover": "Clothbound" },
    price: 28.00,
    featured: true,
    bestseller: true,
    rating: 4.8,
    reviews: 167,
    stock: 95,
    sku: "MIK-WS-001",
  },
  {
    id: "p33",
    slug: "resin-fountain-pen",
    name: "Resin Fountain Pen",
    category: "Workspace",
    categorySlug: "workspace",
    images: [
      "/products/resin-fountain-pen-1.jpg"
    ],
    description: "A balanced fountain pen in dark resin with a steel nib that writes a reliable line. Not a collector’s object — a daily instrument.",
    features: [
      "Dark resin barrel",
      "Steel nib, fine or medium feel",
      "Cartridge or converter ready",
      "Comfortable everyday weight"
    ],
    specifications: { "Material": "Resin", "Nib": "Steel", "Fill": "Cartridge / converter", "Color": "Charcoal" },
    price: 64.00,
    newArrival: true,
    rating: 4.7,
    reviews: 92,
    stock: 41,
    sku: "MIK-WS-002",
  },
  {
    id: "p34",
    slug: "linen-weekly-planner",
    name: "Linen Weekly Planner",
    category: "Workspace",
    categorySlug: "workspace",
    images: [
      "/products/linen-weekly-planner-1.jpg"
    ],
    description: "An undated weekly planner with a linen cover and enough space to be useful rather than ornamental. Start any Monday.",
    features: [
      "Undated weekly spreads",
      "Linen wrap cover",
      "Notes pages at the back",
      "Lies reasonably flat"
    ],
    specifications: { "Format": "Weekly, undated", "Size": "B5", "Cover": "Linen", "Color": "Stone" },
    price: 32.00,
    rating: 4.6,
    reviews: 78,
    stock: 60,
    sku: "MIK-WS-003",
  },
  {
    id: "p35",
    slug: "aluminum-laptop-stand",
    name: "Angled Aluminum Laptop Stand",
    category: "Workspace",
    categorySlug: "workspace",
    images: [
      "/products/aluminum-laptop-stand-1.jpg"
    ],
    description: "A low aluminum stand that raises a laptop to a kinder height and leaves room for a proper keyboard. Quiet hardware for a calmer desk.",
    features: [
      "CNC aluminum",
      "Ergonomic viewing angle",
      "Ventilated platform",
      "Fits most 13–16 in laptops"
    ],
    specifications: { "Material": "Aluminum", "Fit": "13–16 in laptops", "Finish": "Anodized silver", "Portable": "Yes" },
    price: 78.00,
    rating: 4.7,
    reviews: 134,
    stock: 50,
    sku: "MIK-WS-004",
  },
  {
    id: "p36",
    slug: "canvas-weekender",
    name: "Camel Canvas Weekender",
    category: "Travel",
    categorySlug: "travel",
    images: [
      "/products/canvas-weekender-1.jpg"
    ],
    description: "A camel canvas duffel with leather-tone handles and enough volume for a night or three. It sits well by the door and looks considered on a train.",
    features: [
      "Heavy cotton canvas",
      "Top handles and shoulder strap",
      "Wide zip opening",
      "Unstructured, packable shape"
    ],
    specifications: { "Material": "Canvas", "Capacity": "40 L", "Carry": "Handles + strap", "Color": "Camel" },
    price: 168.00,
    featured: true,
    bestseller: true,
    newArrival: true,
    rating: 4.8,
    reviews: 121,
    stock: 34,
    sku: "MIK-TR-001",
  },
  {
    id: "p37",
    slug: "canvas-daypack",
    name: "Structured Canvas Daypack",
    category: "Travel",
    categorySlug: "travel",
    images: [
      "/products/canvas-daypack-1.jpg"
    ],
    description: "A compact canvas daypack with a clean profile for the commute, a market, or a short walk. It does not look like outdoor gear and does not try to.",
    features: [
      "Waxed-feel canvas",
      "Padded laptop sleeve",
      "Quiet hardware",
      "Comfortable all-day straps"
    ],
    specifications: { "Material": "Canvas", "Capacity": "18 L", "Laptop": "Up to 14 in", "Color": "Charcoal" },
    price: 128.00,
    rating: 4.7,
    reviews: 89,
    stock: 37,
    sku: "MIK-TR-002",
  },
  {
    id: "p38",
    slug: "crossbody-everyday-bag",
    name: "Leather Crossbody Bag",
    category: "Travel",
    categorySlug: "travel",
    images: [
      "/products/crossbody-everyday-bag-1.jpg",
      "/products/crossbody-everyday-bag-2.jpg"
    ],
    description: "A slim crossbody in smooth leather for a phone, a card case, and the things you actually need. Hands-free without looking like a technical sling.",
    features: [
      "Smooth leather",
      "Adjustable strap",
      "Secure zip",
      "Holds daily essentials"
    ],
    specifications: { "Material": "Leather", "Wear": "Crossbody", "Closure": "Zip", "Color": "Dark taupe" },
    price: 148.00,
    featured: true,
    rating: 4.8,
    reviews: 107,
    stock: 29,
    sku: "MIK-TR-003",
  },
  {
    id: "p39",
    slug: "insulated-travel-tumbler",
    name: "Insulated Travel Tumbler",
    category: "Travel",
    categorySlug: "travel",
    images: [
      "/products/insulated-travel-tumbler-1.jpg"
    ],
    description: "A double-wall tumbler that keeps coffee hot through a morning and water cold through an afternoon. The silhouette is simple enough to live on a desk.",
    features: [
      "Double-wall insulation",
      "Slide lid",
      "Fits most cup holders",
      "Does not sweat"
    ],
    specifications: { "Capacity": "16 oz", "Insulation": "Stainless double-wall", "Lid": "Slide closure", "Color": "Graphite" },
    price: 36.00,
    bestseller: true,
    rating: 4.6,
    reviews: 198,
    stock: 88,
    sku: "MIK-TR-004",
  },
  {
    id: "p40",
    slug: "leather-luggage-tag",
    name: "Leather Luggage Tag",
    category: "Travel",
    categorySlug: "travel",
    images: [
      "/products/leather-luggage-tag-1.jpg"
    ],
    description: "A leather tag with a privacy flap for a name and a number. Small, useful, and better looking than the paper loop from the airline.",
    features: [
      "Full-grain leather",
      "Privacy window",
      "Secure strap",
      "Fits any handle"
    ],
    specifications: { "Material": "Leather", "ID": "Privacy flap", "Attachment": "Strap", "Color": "Dark brown" },
    price: 22.00,
    rating: 4.5,
    reviews: 61,
    stock: 74,
    sku: "MIK-TR-005",
  },
  {
    id: "p41",
    slug: "everyday-knit-sweater",
    name: "Everyday Knit Sweater",
    category: "Apparel",
    categorySlug: "apparel",
    images: [
      "/products/everyday-knit-sweater-1.jpg"
    ],
    description: "A medium-weight knit in a classic gauge, shown in a range of quiet colors from oatmeal to navy and charcoal. The sweater you put on when the house is slightly cool.",
    features: [
      "Medium-gauge knit",
      "Ribbed cuffs and hem",
      "Relaxed, unfussy fit",
      "Available look in oatmeal, navy, charcoal"
    ],
    specifications: { "Material": "Wool blend", "Weight": "Midweight", "Fit": "Relaxed", "Care": "Hand wash cold" },
    price: 118.00,
    featured: true,
    rating: 4.7,
    reviews: 143,
    stock: 45,
    sku: "MIK-AP-001",
  },
  {
    id: "p42",
    slug: "cotton-overshirt",
    name: "White Poplin Shirt",
    category: "Apparel",
    categorySlug: "apparel",
    images: [
      "/products/cotton-overshirt-1.jpg"
    ],
    description: "A crisp white poplin shirt with a clean collar and a slightly tailored body. The shirt you wear to work, to dinner, or under a knit — useful without ceremony.",
    features: [
      "Cotton poplin",
      "Point collar",
      "Barrel cuffs",
      "Tucked or untucked"
    ],
    specifications: { "Material": "Cotton poplin", "Fit": "Slightly tailored", "Collar": "Point", "Color": "White" },
    price: 128.00,
    newArrival: true,
    rating: 4.6,
    reviews: 88,
    stock: 36,
    sku: "MIK-AP-002",
  },
  {
    id: "p43",
    slug: "cotton-trousers",
    name: "Heritage Stripe Work Trousers",
    category: "Apparel",
    categorySlug: "apparel",
    images: [
      "/products/cotton-trousers-1.jpg"
    ],
    description: "Work trousers in a fine vertical stripe with a buttoned waistband and a straight, slightly cropped leg. They have the look of a garment that was made to be worn hard and kept.",
    features: [
      "Woven cotton stripe",
      "Buttoned waistband",
      "Straight leg",
      "Workwear construction"
    ],
    specifications: { "Material": "Cotton", "Fit": "Straight", "Rise": "High", "Color": "Walnut stripe" },
    price: 138.00,
    rating: 4.5,
    reviews: 72,
    stock: 31,
    sku: "MIK-AP-003",
  },
  {
    id: "p44",
    slug: "heavyweight-tee",
    name: "Heavyweight Cotton Tee",
    category: "Apparel",
    categorySlug: "apparel",
    images: [
      "/products/heavyweight-tee-1.jpg",
      "/products/heavyweight-tee-2.jpg"
    ],
    description: "A heavyweight cotton t-shirt with a set-in sleeve and a neck that holds its shape. The base layer everything else is built on.",
    features: [
      "Heavyweight cotton jersey",
      "Ribbed neck that holds",
      "Straight hem",
      "Washes without thinning quickly"
    ],
    specifications: { "Material": "100% cotton", "Weight": "220 gsm", "Fit": "Regular", "Color": "Ivory" },
    price: 42.00,
    rating: 4.6,
    reviews: 210,
    stock: 90,
    sku: "MIK-AP-004",
  },
  {
    id: "p45",
    slug: "leather-wallet",
    name: "Bifold Leather Wallet",
    category: "Accessories",
    categorySlug: "accessories",
    images: [
      "/products/leather-wallet-1.jpg",
      "/products/leather-wallet-2.jpg"
    ],
    description: "A bifold wallet in dark leather with card slots, a bill compartment, and a coin pouch. Slim enough for a pocket, structured enough to last.",
    features: [
      "Full-grain leather",
      "Card slots and bill compartment",
      "Interior coin pouch",
      "Contrast stitching"
    ],
    specifications: { "Material": "Leather", "Style": "Bifold", "Slots": "6 card + bill + coin", "Color": "Dark brown" },
    price: 78.00,
    bestseller: true,
    rating: 4.7,
    reviews: 156,
    stock: 62,
    sku: "MIK-AC-001",
  },
  {
    id: "p46",
    slug: "leather-belt",
    name: "Full-Grain Leather Belt",
    category: "Accessories",
    categorySlug: "accessories",
    images: [
      "/products/leather-belt-1.jpg"
    ],
    description: "A simple leather belt with an unfussy buckle. Cut to be worn with trousers, not as a statement.",
    features: [
      "Full-grain leather strap",
      "Brushed metal buckle",
      "Even stitch line",
      "Ages with a quiet patina"
    ],
    specifications: { "Material": "Leather", "Width": "1.25 in", "Buckle": "Brass", "Color": "Cognac" },
    price: 68.00,
    rating: 4.6,
    reviews: 94,
    stock: 48,
    sku: "MIK-AC-002",
  },
  {
    id: "p47",
    slug: "sunglasses-classic",
    name: "Clear Acetate Sunglasses",
    category: "Accessories",
    categorySlug: "accessories",
    images: [
      "/products/sunglasses-classic-2.jpg"
    ],
    description: "A classic wayfarer in clear acetate with smoke lenses. Familiar on purpose — useful at a desk by a window or outdoors, without a loud frame.",
    features: [
      "Smoke lenses",
      "UV400 protection",
      "Clear acetate frame",
      "Includes hard case"
    ],
    specifications: { "Lens": "Smoke", "Protection": "UV400", "Frame": "Clear acetate", "Color": "Crystal / smoke" },
    price: 88.00,
    salePrice: 74.00,
    badge: "Sale",
    rating: 4.5,
    reviews: 119,
    stock: 57,
    sku: "MIK-AC-003",
  },
  {
    id: "p48",
    slug: "wool-scarf",
    name: "Cable Knit Wool Scarf",
    category: "Accessories",
    categorySlug: "accessories",
    images: [
      "/products/wool-scarf-1.jpg"
    ],
    description: "A long cable-knit wool scarf with real weight and a grey oatmeal color. Wrap it twice against a Farmington morning; it is a winter object, not a fashion extra.",
    features: [
      "Heavy cable knit",
      "Generous length",
      "Grey oatmeal wool",
      "Warm, substantial hand"
    ],
    specifications: { "Material": "Wool", "Size": "12 × 70 in", "Finish": "Fringe", "Color": "Oatmeal" },
    price: 78.00,
    rating: 4.8,
    reviews: 87,
    stock: 41,
    sku: "MIK-AC-004",
  },
  {
    id: "p49",
    slug: "field-wristwatch",
    name: "Field Wristwatch",
    category: "Accessories",
    categorySlug: "accessories",
    images: [
      "/products/field-wristwatch-1.jpg",
      "/products/field-wristwatch-2.jpg"
    ],
    description: "A clean field watch with a dark dial and a leather strap. Analog, legible, and sized for everyday wear rather than sport.",
    features: [
      "Clear analog dial",
      "Leather strap",
      "Mineral glass",
      "Everyday 40mm case"
    ],
    specifications: { "Case": "40 mm stainless", "Movement": "Quartz", "Strap": "Leather", "Water": "5 ATM" },
    price: 195.00,
    featured: true,
    rating: 4.7,
    reviews: 76,
    stock: 24,
    sku: "MIK-AC-005",
  },
  {
    id: "p50",
    slug: "grooming-kit",
    name: "Travel Grooming Kit",
    category: "Personal Essentials",
    categorySlug: "personal",
    images: [
      "/products/grooming-kit-1.jpg"
    ],
    description: "A compact grooming kit with the tools that actually get used — scissors, clippers, and a case that belongs in a drawer or a weekender.",
    features: [
      "Essential grooming tools",
      "Zippered travel case",
      "Stainless implements",
      "Fits in a Dopp kit"
    ],
    specifications: { "Includes": "Core grooming tools", "Case": "Zippered", "Material": "Stainless steel", "Use": "Home or travel" },
    price: 54.00,
    rating: 4.5,
    reviews: 68,
    stock: 43,
    sku: "MIK-PS-001",
  },
  {
    id: "p51",
    slug: "safety-razor-set",
    name: "Safety Razor Set",
    category: "Personal Essentials",
    categorySlug: "personal",
    images: [
      "/products/safety-razor-set-1.jpg"
    ],
    description: "A weighted safety razor with spare blades. A slower shave, a better object on the shelf, and far less waste than a cartridge handle.",
    features: [
      "Weighted metal handle",
      "Standard double-edge blades",
      "Includes starter blades",
      "Built to last years"
    ],
    specifications: { "Type": "Double-edge safety razor", "Handle": "Metal", "Includes": "Blade pack", "Finish": "Nickel" },
    price: 48.00,
    rating: 4.6,
    reviews: 91,
    stock: 50,
    sku: "MIK-PS-002",
  },
  {
    id: "p52",
    slug: "botanical-soap-set",
    name: "Botanical Soap Bar Set",
    category: "Personal Essentials",
    categorySlug: "personal",
    images: [
      "/products/botanical-soap-set-1.jpg"
    ],
    description: "Three botanical soap bars with a clean, unsweetened scent. Useful in a guest bath or a daily shower — and an easy, unpretentious gift.",
    features: [
      "Set of three bars",
      "Plant-based oils",
      "Quiet botanical scent",
      "Paper-wrapped"
    ],
    specifications: { "Bars": "3", "Scent": "Botanical", "Wrap": "Paper", "Use": "Face and body" },
    price: 28.00,
    rating: 4.7,
    reviews: 104,
    stock: 77,
    sku: "MIK-PS-003",
  },
  {
    id: "p53",
    slug: "glass-perfume",
    name: "Glass Flacon Perfume",
    category: "Personal Essentials",
    categorySlug: "personal",
    images: [
      "/products/glass-perfume-1.jpg"
    ],
    description: "A glass flacon of a restrained, woody-citrus scent. Not loud. Meant for people who want to smell considered rather than advertised.",
    features: [
      "Woody-citrus composition",
      "Glass flacon",
      "Lasting but quiet sillage",
      "A considered personal gift"
    ],
    specifications: { "Volume": "50 ml", "Family": "Woody citrus", "Bottle": "Glass", "Concentration": "Eau de parfum" },
    price: 92.00,
    newArrival: true,
    rating: 4.6,
    reviews: 58,
    stock: 26,
    sku: "MIK-PS-004",
  },
  {
    id: "p54",
    slug: "ceramic-jewelry-dish",
    name: "Ceramic Jewelry Dish",
    category: "Personal Essentials",
    categorySlug: "personal",
    images: [
      "/products/ceramic-jewelry-dish-1.jpg"
    ],
    description: "A small ceramic dish for rings, a watch, or the earrings that otherwise live on a windowsill. The right object for a bedside or a bath.",
    features: [
      "Glazed ceramic",
      "Shallow well",
      "Bedside or vanity use",
      "Quiet glaze"
    ],
    specifications: { "Material": "Ceramic", "Diameter": "4.5 in", "Use": "Rings, watch, earrings", "Color": "Ivory" },
    price: 22.00,
    rating: 4.5,
    reviews: 73,
    stock: 68,
    sku: "MIK-PS-005",
  },
  {
    id: "p55",
    slug: "yoga-mat",
    name: "Studio Yoga Mat",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    images: [
      "/products/yoga-mat-1.jpg",
      "/products/yoga-mat-2.jpg"
    ],
    description: "A closed-cell yoga mat in a clear aqua with a reliable grip and enough cushion for joints without feeling spongy. Rolls tightly; lives in a closet rather than a gym bag if you prefer.",
    features: [
      "Closed-cell surface",
      "Joint-friendly 5 mm cushion",
      "Carrying strap included",
      "Wipes clean"
    ],
    specifications: { "Thickness": "5 mm", "Size": "72 × 24 in", "Material": "TPE", "Color": "Aqua" },
    price: 68.00,
    bestseller: true,
    rating: 4.7,
    reviews: 389,
    stock: 70,
    sku: "MIK-FW-001",
  },
  {
    id: "p56",
    slug: "foam-roller",
    name: "High-Density Foam Roller",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    images: [
      "/products/foam-roller-1.jpg"
    ],
    description: "A firm foam roller for recovery work after walking, lifting, or sitting too long. Dense enough to be useful; not so aggressive it becomes a punishment.",
    features: [
      "High-density foam",
      "Smooth surface",
      "Full-length for back work",
      "Includes a short exercise guide"
    ],
    specifications: { "Length": "18 in", "Diameter": "6 in", "Material": "EVA foam", "Density": "Firm" },
    price: 32.00,
    rating: 4.6,
    reviews: 203,
    stock: 84,
    sku: "MIK-FW-002",
  },
  {
    id: "p57",
    slug: "cork-yoga-block",
    name: "Cork Yoga Block",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    images: [
      "/products/cork-yoga-block-1.jpg"
    ],
    description: "A cork block with weight and grip that foam does not have. Useful in a practice, and not unpleasant to leave in a corner of a room.",
    features: [
      "Natural cork",
      "Stable, non-slip faces",
      "Standard yoga proportions",
      "Better looking than foam"
    ],
    specifications: { "Material": "Cork", "Size": "9 × 6 × 4 in", "Grip": "Natural cork texture", "Color": "Natural" },
    price: 24.00,
    rating: 4.7,
    reviews: 66,
    stock: 58,
    sku: "MIK-FW-003",
  },
  {
    id: "p58",
    slug: "everyday-water-bottle",
    name: "Brushed Aluminum Bottle",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    images: [
      "/products/everyday-water-bottle-1.jpg"
    ],
    description: "A brushed aluminum bottle with a simple cap. For the desk, the car, and the walk — not a piece of gym branding.",
    features: [
      "Brushed aluminum",
      "Leak-resistant cap",
      "Light enough to carry daily",
      "Unbranded silhouette"
    ],
    specifications: { "Material": "Aluminum", "Capacity": "750 ml", "Cap": "Loop lid", "Color": "Graphite" },
    price: 28.00,
    rating: 4.5,
    reviews: 142,
    stock: 79,
    sku: "MIK-FW-004",
  },
  {
    id: "p59",
    slug: "enamel-watering-can",
    name: "Enamel Watering Can",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    images: [
      "/products/enamel-watering-can-1.jpg"
    ],
    description: "A gloss-red enamel watering can with a long rose spout for indoor plants and a small terrace. It is a garden tool that does not need to be hidden.",
    features: [
      "Enamel-coated metal",
      "Long, controlled spout",
      "Comfortable handle",
      "Indoor or terrace use"
    ],
    specifications: { "Material": "Enamel on metal", "Capacity": "2 L", "Spout": "Long rose", "Color": "Gloss red" },
    price: 48.00,
    rating: 4.6,
    reviews: 57,
    stock: 35,
    sku: "MIK-OL-001",
  },
  {
    id: "p60",
    slug: "wicker-picnic-basket",
    name: "Wicker Picnic Basket",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    images: [
      "/products/wicker-picnic-basket-1.jpg"
    ],
    description: "A traditional wicker basket with a fitted lid and a handle that sits well in the hand. For a lawn, a park, or a trunk on the way to somewhere quieter.",
    features: [
      "Wicker construction",
      "Hinged lid",
      "Centered handle",
      "Lined interior"
    ],
    specifications: { "Material": "Wicker", "Handle": "Centered", "Lid": "Hinged", "Color": "Natural" },
    price: 86.00,
    rating: 4.5,
    reviews: 44,
    stock: 22,
    sku: "MIK-OL-002",
  },
  {
    id: "p61",
    slug: "steel-fire-bowl",
    name: "Glass-Screen Fire Table",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    images: [
      "/products/steel-fire-bowl-1.jpg"
    ],
    description: "A round gas fire table with a glass wind screen and a bed of lava rock. Built for a terrace gathering — conversation-scale, not a campground.",
    features: [
      "Round fire table",
      "Tempered glass wind screen",
      "Lava rock bed",
      "Terrace-scale diameter"
    ],
    specifications: { "Material": "Powder-coated steel", "Diameter": "42 in", "Use": "Outdoor gas fire", "Finish": "Soft gray" },
    price: 220.00,
    featured: true,
    rating: 4.8,
    reviews: 39,
    stock: 14,
    sku: "MIK-OL-003",
  },
  {
    id: "p62",
    slug: "garden-hand-tools",
    name: "Garden Hand Tool Set",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    images: [
      "/products/garden-hand-tools-1.jpg"
    ],
    description: "A compact trowel and fork with polymer handles and polished heads. For pots, beds, and the work that does not need a shed full of equipment.",
    features: [
      "Trowel and hand fork",
      "Grip polymer handles",
      "Polished metal heads",
      "For pots and small beds"
    ],
    specifications: { "Includes": "Trowel and fork", "Handles": "Polymer", "Heads": "Polished steel", "Use": "Hand gardening" },
    price: 42.00,
    rating: 4.6,
    reviews: 81,
    stock: 49,
    sku: "MIK-OL-004",
  },
  {
    id: "p63",
    slug: "compact-umbrella",
    name: "Compact Stick Umbrella",
    category: "Everyday Utility",
    categorySlug: "everyday",
    images: [
      "/products/compact-umbrella-1.jpg"
    ],
    description: "A well-made umbrella with a dark canopy and a comfortable handle. New England weather is not a personality; it is a reason to own one good umbrella.",
    features: [
      "Wind-resistant frame",
      "Deep canopy",
      "Comfortable handle",
      "Reliable automatic open"
    ],
    specifications: { "Canopy": "Pongee", "Frame": "Fiberglass / steel", "Length": "Compact stick", "Color": "Charcoal" },
    price: 48.00,
    rating: 4.5,
    reviews: 99,
    stock: 56,
    sku: "MIK-EU-001",
  },
  {
    id: "p64",
    slug: "coir-doormat",
    name: "Coir Entry Doormat",
    category: "Everyday Utility",
    categorySlug: "everyday",
    images: [
      "/products/coir-doormat-1.jpg"
    ],
    description: "A coir doormat with a low, even pile. It does the unglamorous work of an entry without looking like a novelty.",
    features: [
      "Natural coir",
      "Low, dense pile",
      "Non-slip backing",
      "Standard entry size"
    ],
    specifications: { "Material": "Coir", "Size": "30 × 18 in", "Backing": "Vinyl", "Color": "Natural" },
    price: 36.00,
    rating: 4.4,
    reviews: 71,
    stock: 63,
    sku: "MIK-EU-002",
  },
  {
    id: "p65",
    slug: "compact-flashlight",
    name: "Compact Aluminum Flashlight",
    category: "Everyday Utility",
    categorySlug: "everyday",
    images: [
      "/products/compact-flashlight-1.jpg",
      "/products/compact-flashlight-2.jpg"
    ],
    description: "A compact aluminum flashlight for a drawer, a glove box, or a night walk around the house. Bright enough to be useful; small enough to keep.",
    features: [
      "Machined aluminum",
      "Multiple brightness levels",
      "Pocketable length",
      "Twist or click operation"
    ],
    specifications: { "Material": "Aluminum", "Power": "LED", "Length": "5.5 in", "Color": "Black" },
    price: 32.00,
    rating: 4.6,
    reviews: 118,
    stock: 71,
    sku: "MIK-EU-003",
  },
  {
    id: "p66",
    slug: "bath-towel-set",
    name: "Hotel Cotton Towel Set",
    category: "Everyday Utility",
    categorySlug: "everyday",
    images: [
      "/products/bath-towel-set-1.jpg"
    ],
    description: "A white cotton towel set with a gray dobby border. Heavy without being clumsy, and the sort of white that belongs in a well-kept bath.",
    features: [
      "Long-staple cotton",
      "Dobby border",
      "Quick to dry for the weight",
      "Set for a primary bath"
    ],
    specifications: { "Material": "100% cotton", "Weight": "600 GSM", "Includes": "2 bath, 2 hand, 2 washcloth", "Color": "White / gray border" },
    price: 89.00,
    salePrice: 74.00,
    badge: "Sale",
    bestseller: true,
    rating: 4.8,
    reviews: 298,
    stock: 64,
    sku: "MIK-EU-004",
  },
  {
    id: "p67",
    slug: "paperlight-ereader",
    name: "Paperlight E-Reader",
    category: "Technology",
    categorySlug: "technology",
    images: [
      "/products/paperlight-ereader-1.jpg"
    ],
    description: "A glare-free e-reader with a paper-like screen and weeks of battery. Built for novels, not notifications — the rare screen that belongs on a nightstand.",
    features: [
      "E-ink paper-like display",
      "Weeks of battery",
      "Front light for evening reading",
      "Stores a full library"
    ],
    specifications: { "Display": "6 in e-ink", "Storage": "8 GB", "Light": "Adjustable front light", "Color": "Graphite" },
    price: 139.00,
    featured: true,
    rating: 4.8,
    reviews: 211,
    stock: 28,
    sku: "MIK-TC-001",
  },
  {
    id: "p68",
    slug: "bedside-alarm-clock",
    name: "Bedside Alarm Clock",
    category: "Technology",
    categorySlug: "technology",
    images: [
      "/products/bedside-alarm-clock-1.jpg"
    ],
    description: "A small analog-digital bedside clock with a dimmable face. It tells the time at night without turning the room into an airport lounge.",
    features: [
      "Dimmable display",
      "Gentle alarm",
      "Compact footprint",
      "Backup battery"
    ],
    specifications: { "Display": "Dimmable LED / analog hybrid", "Power": "Mains + backup", "Alarm": "Gradual", "Color": "Charcoal" },
    price: 46.00,
    rating: 4.5,
    reviews: 84,
    stock: 40,
    sku: "MIK-TC-002",
  },
  {
    id: "p69",
    slug: "belt-drive-turntable",
    name: "Belt-Drive Turntable",
    category: "Technology",
    categorySlug: "technology",
    images: [
      "/products/belt-drive-turntable-1.jpg"
    ],
    description: "A belt-drive turntable with a straight tonearm and a quiet motor. Made for listening in a living room, not for a wall of equipment.",
    features: [
      "Belt-drive platter",
      "Straight tonearm",
      "Built-in preamp option",
      "Plays 33 and 45"
    ],
    specifications: { "Drive": "Belt", "Speeds": "33 / 45 RPM", "Preamp": "Switchable", "Color": "Warm gray" },
    price: 320.00,
    newArrival: true,
    rating: 4.7,
    reviews: 53,
    stock: 12,
    sku: "MIK-TC-003",
  },
  {
    id: "p70",
    slug: "shortwave-radio",
    name: "Portable Analog Radio",
    category: "Technology",
    categorySlug: "technology",
    images: [
      "/products/shortwave-radio-1.jpg"
    ],
    description: "A compact analog radio with a real tuner, a telescoping antenna, and AM, FM, and shortwave bands. For kitchens, workbenches, and rooms that do not need another screen.",
    features: [
      "Analog tuner",
      "AM / FM / shortwave",
      "Telescoping antenna",
      "Pocket-scale cabinet"
    ],
    specifications: { "Bands": "AM / FM / SW", "Power": "Battery", "Speaker": "Full-range", "Color": "Graphite" },
    price: 72.00,
    rating: 4.4,
    reviews: 47,
    stock: 21,
    sku: "MIK-TC-004",
  },
  {
    id: "p71",
    slug: "linen-gift-box",
    name: "Linen-Wrapped Gift Box",
    category: "Gifts",
    categorySlug: "gifts",
    images: [
      "/products/linen-gift-box-1.jpg",
      "/products/linen-gift-box-2.jpg"
    ],
    description: "A rigid gift box wrapped in linen-look paper with a simple ribbon. Use it as presentation, or keep it on a shelf afterward — it is not disposable packaging.",
    features: [
      "Rigid box",
      "Linen-look wrap",
      "Reusable",
      "Sized for small objects and sets"
    ],
    specifications: { "Material": "Board with linen wrap", "Size": "Medium", "Closure": "Lid", "Color": "Ivory / charcoal ribbon" },
    price: 24.00,
    rating: 4.6,
    reviews: 62,
    stock: 80,
    sku: "MIK-GF-001",
  },
  {
    id: "p72",
    slug: "woodwick-apothecary-candle",
    name: "Woodwick Apothecary Candle",
    category: "Gifts",
    categorySlug: "gifts",
    images: [
      "/products/woodwick-apothecary-candle-1.jpg",
      "/products/woodwick-apothecary-candle-2.jpg"
    ],
    description: "A soy-blend candle in a glass jar with a wood wick. The scent is resinous and quiet — cedar, not bakery. Burns evenly if you let the first melt pool reach the edge.",
    features: [
      "Soy-blend wax",
      "Crackling wood wick",
      "Reusable glass jar",
      "Cedar-forward scent"
    ],
    specifications: { "Wax": "Soy blend", "Wick": "Wood", "Burn": "45 hours", "Scent": "Cedar / amber" },
    price: 38.00,
    bestseller: true,
    rating: 4.8,
    reviews: 176,
    stock: 72,
    sku: "MIK-GF-002",
  },
  {
    id: "p73",
    slug: "pour-over-coffee-set",
    name: "Pour-Over Coffee Set",
    category: "Gifts",
    categorySlug: "gifts",
    images: [
      "/products/pour-over-coffee-set-1.jpg"
    ],
    description: "A ceramic dripper with a matching server for a slower cup. No machine, no noise — just water, grounds, and a few unhurried minutes.",
    features: [
      "Ceramic dripper",
      "Glass or ceramic server",
      "Measures for a 2-cup brew",
      "A complete gift on its own"
    ],
    specifications: { "Includes": "Dripper and server", "Brew": "Pour-over", "Capacity": "2 cups", "Material": "Ceramic / glass" },
    price: 58.00,
    featured: true,
    newArrival: true,
    rating: 4.7,
    reviews: 93,
    stock: 38,
    sku: "MIK-GF-003",
  },
  {
    id: "p74",
    slug: "travel-chess-set",
    name: "Travel Chess Set",
    category: "Gifts",
    categorySlug: "gifts",
    images: [
      "/products/travel-chess-set-1.jpg"
    ],
    description: "A compact chess set with weighted pieces and a board that belongs on a table, not in a toy chest. For evenings that do not need a screen.",
    features: [
      "Weighted pieces",
      "Folding or compact board",
      "Felted bases",
      "A lasting house gift"
    ],
    specifications: { "Pieces": "Staunton-style, weighted", "Board": "Compact", "Storage": "Included", "Players": "2" },
    price: 64.00,
    rating: 4.6,
    reviews: 51,
    stock: 27,
    sku: "MIK-GF-004",
  },
  {
    id: "p75",
    slug: "reed-diffuser",
    name: "Cedar Reed Diffuser",
    category: "Gifts",
    categorySlug: "gifts",
    images: [
      "/products/reed-diffuser-1.jpg"
    ],
    description: "A reed diffuser in a clear bottle with a cedar and fig leaf scent. It keeps a room quietly scented without flame or electricity.",
    features: [
      "Alcohol-based diffuser oil",
      "Natural rattan reeds",
      "Lasts 8–12 weeks",
      "Cedar / fig leaf scent"
    ],
    specifications: { "Volume": "200 ml", "Reeds": "Rattan", "Scent": "Cedar and fig", "Life": "8–12 weeks" },
    price: 42.00,
    rating: 4.5,
    reviews: 88,
    stock: 51,
    sku: "MIK-GF-005",
  },
  {
    id: "p76",
    slug: "essential-oil-set",
    name: "Essential Oil Trio",
    category: "Gifts",
    categorySlug: "gifts",
    images: [
      "/products/essential-oil-set-1.jpg"
    ],
    description: "Three small bottles — lavender, cedarwood, and sweet orange — for a diffuser, a bath, or a linen spray you mix yourself.",
    features: [
      "Three 10 ml bottles",
      "Lavender, cedarwood, orange",
      "Pure oils",
      "A small, useful gift"
    ],
    specifications: { "Includes": "3 × 10 ml", "Oils": "Lavender, cedarwood, orange", "Use": "Diffuser or dilution", "Origin": "Steam distilled" },
    price: 36.00,
    rating: 4.6,
    reviews: 77,
    stock: 59,
    sku: "MIK-GF-006",
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.features.some((feature) => feature.toLowerCase().includes(q))
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}

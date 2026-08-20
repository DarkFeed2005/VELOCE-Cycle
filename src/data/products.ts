--- src/data/products.ts (原始)


+++ src/data/products.ts (修改后)
export type Category = "Road" | "Gravel" | "E-Mobility" | "Urban";

export interface Product {
  id: string;
  no: string;
  name: string;
  category: Category;
  tagline: string;
  price: number;
  compareAt?: number;
  image: string;
  weight: string;
  drivetrain: string;
  material: string;
  sizes: string[];
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
  specs: { label: string; value: string }[];
}

export const CATEGORIES: Category[] = ["Road", "Gravel", "E-Mobility", "Urban"];

export const PRODUCTS: Product[] = [
  {
    id: "aeris-sl7",
    no: "01",
    name: "Aeris SL7",
    category: "Road",
    tagline: "Wind-tunnel aero road, tuned for race day",
    price: 4899,
    image:
      "https://image.qwenlm.ai/generated-images/194ef5c2-9ab8-4395-b9ad-18550be9ff22/_result.png",
    weight: "7.1 kg",
    drivetrain: "Ultegra Di2 · 12s",
    material: "T1100 carbon",
    sizes: ["49", "52", "54", "56", "58"],
    rating: 4.9,
    reviews: 132,
    badge: "Flagship",
    description:
      "Our fastest frame ever laid up. The Aeris SL7 hides every cable, tube and bolt from the wind, then gets hand-finished in the Portland atelier. Truncated-airfoil tubes, a one-piece cockpit and a BB that laughs at watts — built for the sharp end of the bunch.",
    specs: [
      { label: "Frame", value: "Toray T1100 carbon, truncated airfoil tubes" },
      { label: "Fork", value: "Aeris full-carbon, hidden routing" },
      { label: "Drivetrain", value: "Shimano Ultegra Di2, 2×12 electronic" },
      { label: "Wheels", value: "DT Swiss ARC 1400, 55 mm carbon" },
      { label: "Brakes", value: "Hydraulic disc, 160 mm rotors" },
      { label: "Tires", value: "28 mm tubeless, sealed bearings" },
      { label: "Weight", value: "7.1 kg — size 54, pedaled" },
    ],
  },
  {
    id: "cursus-ti",
    no: "02",
    name: "Cursus Ti",
    category: "Road",
    tagline: "Titanium endurance road for the long way home",
    price: 3299,
    compareAt: 3650,
    image:
      "https://image.qwenlm.ai/generated-images/ef8ab200-e2e9-47fc-b21c-fe766f099fa0/_result.png",
    weight: "8.4 kg",
    drivetrain: "Rival AXS · 12s",
    material: "3/2.5 titanium",
    sizes: ["50", "52", "54", "56", "58", "61"],
    rating: 4.8,
    reviews: 97,
    description:
      "A forever bike, TIG-welded one frame at a time. 3Al/2.5V titanium gives the Cursus that unmistakable springy, damped ride quality — compliance for 200 km days, stiffness when the road ramps up. Comes with leather bar tape and a lifetime frame warranty.",
    specs: [
      { label: "Frame", value: "3Al/2.5V titanium, hand TIG-welded" },
      { label: "Fork", value: "Carbon endurance, 12 mm thru-axle" },
      { label: "Drivetrain", value: "SRAM Rival eTap AXS, 2×12 wireless" },
      { label: "Wheels", value: "HED Belgium G, alloy, tubeless ready" },
      { label: "Brakes", value: "Hydraulic disc, 160 mm rotors" },
      { label: "Extras", value: "Leather tape, fender mounts" },
      { label: "Weight", value: "8.4 kg — size 54, pedaled" },
    ],
  },
  {
    id: "strata-grx",
    no: "03",
    name: "Strata GRX",
    category: "Gravel",
    tagline: "Carbon gravel rig with 45 mm of clearance",
    price: 2749,
    image:
      "https://image.qwenlm.ai/generated-images/69abd62f-7869-4a28-8602-c96a75f0c99c/_result.png",
    weight: "9.2 kg",
    drivetrain: "GRX 810 · 2×11",
    material: "Carbon, 45c",
    sizes: ["49", "52", "54", "56", "58"],
    rating: 4.9,
    reviews: 164,
    badge: "Best Seller",
    description:
      "Fast where it's paved, calm where it isn't. The Strata pairs a compliant carbon frame with gravel-true geometry, top-tube bags mounts and room for 45 mm rubber. A clutch-equipped GRX drivetrain keeps the chain quiet over washboard for days on end.",
    specs: [
      { label: "Frame", value: "Carbon gravel, 45 mm tire clearance" },
      { label: "Fork", value: "Carbon adventure, triple cage mounts" },
      { label: "Drivetrain", value: "Shimano GRX 810, 2×11, clutch RD" },
      { label: "Wheels", value: "WTB KOM Team i23, tubeless ready" },
      { label: "Brakes", value: "GRX hydraulic, 160 mm rotors" },
      { label: "Tires", value: "40 mm tubeless, tan-wall" },
      { label: "Weight", value: "9.2 kg — size 54, pedaled" },
    ],
  },
  {
    id: "cairn-al",
    no: "04",
    name: "Cairn AL",
    category: "Gravel",
    tagline: "Bombproof alloy gravel at a fair price",
    price: 1699,
    image:
      "https://image.qwenlm.ai/generated-images/dfd57cae-df6d-45df-89db-5621e2f6fa85/_result.png",
    weight: "10.6 kg",
    drivetrain: "Apex 1 · 11s",
    material: "6061 alloy",
    sizes: ["50", "52", "54", "56", "58"],
    rating: 4.7,
    reviews: 88,
    description:
      "The bike we recommend to anyone asking 'where do I start?'. Butted 6061 alloy, a simple 1×11 drivetrain, mounts for everything you own and geometry that stays planted on chunk. Dents are earned, not feared.",
    specs: [
      { label: "Frame", value: "Butted 6061 alloy, internal routing" },
      { label: "Fork", value: "Carbon gravel, cargo mounts" },
      { label: "Drivetrain", value: "SRAM Apex 1, 1×11, 11–42t" },
      { label: "Wheels", value: "Veloce GR25, alloy, tubeless ready" },
      { label: "Brakes", value: "Mechanical disc, 160 mm rotors" },
      { label: "Extras", value: "Rack + fender mounts, dropper ready" },
      { label: "Weight", value: "10.6 kg — size 54, pedaled" },
    ],
  },
  {
    id: "volt-urbano",
    no: "05",
    name: "Volt Urbano",
    category: "E-Mobility",
    tagline: "Featherweight e-bike with 120 km of range",
    price: 3450,
    image:
      "https://image.qwenlm.ai/generated-images/d2cdb35c-594b-4f6f-ad47-df92ddcb987f/_result.png",
    weight: "18.9 kg",
    drivetrain: "X20 hub · 9s",
    material: "Hydro alloy",
    sizes: ["S", "M", "L"],
    rating: 4.8,
    reviews: 121,
    badge: "New",
    description:
      "An e-bike that rides like a bicycle. The Mahlé X20 hub motor disappears below 25 km/h, the 360 Wh battery lives inside the downtube, and the step-through frame swallows skirts, suit trousers and grocery runs alike. Charge it in 3.5 hours from any outlet.",
    specs: [
      { label: "Frame", value: "Hydroformed alloy, step-through" },
      { label: "Motor", value: "Mahlé X20 rear hub, 55 Nm" },
      { label: "Battery", value: "360 Wh integrated, 120 km range" },
      { label: "Drivetrain", value: "MicroSHIFT 1×9, wide-range" },
      { label: "Brakes", value: "Hydraulic disc, 180 mm front" },
      { label: "Extras", value: "Integrated lights, MIK rear rack" },
      { label: "Weight", value: "18.9 kg — size M, with battery" },
    ],
  },
  {
    id: "metro-3",
    no: "06",
    name: "Metro 3",
    category: "Urban",
    tagline: "Belt-drive city classic, zero maintenance",
    price: 1180,
    image:
      "https://image.qwenlm.ai/generated-images/b7a9f576-cf84-4fb4-b7ad-b9a7c985d0af/_result.png",
    weight: "11.8 kg",
    drivetrain: "Alfine 8 + belt",
    material: "Chromoly",
    sizes: ["52", "55", "58"],
    rating: 4.9,
    reviews: 203,
    description:
      "Ten years of commuting, one wipe-down a month. The Metro 3 pairs a lugged chromoly frame with a Gates carbon belt and an Alfine 8-speed hub — no grease, no dropped chains, no excuses. Dynamo lights come on before you notice it's dark.",
    specs: [
      { label: "Frame", value: "Lugged chromoly steel, upright fit" },
      { label: "Fork", value: "Chromoly, low-rider mounts" },
      { label: "Drivetrain", value: "Gates Carbon Drive + Shimano Alfine 8" },
      { label: "Wheels", value: "32h double-wall, puncture tires" },
      { label: "Brakes", value: "Hydraulic disc, 160 mm rotors" },
      { label: "Extras", value: "Dynamo lights, fenders, rear rack" },
      { label: "Weight", value: "11.8 kg — size 55, pedaled" },
    ],
  },
];

export const TICKER_ITEMS = [
  "Free lifetime frame service",
  "Ships 95% assembled",
  "30-day test ride, return any bike",
  "Pro fit included with every build",
  "0% APR financing available",
  "Hand-built in Portland, OR",
];

export const FREE_SHIPPING_THRESHOLD = 3000;
export const FLAT_SHIPPING = 79;

export const formatUSD = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

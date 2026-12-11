import { photos } from "./photos";

// The made-up catalogue. Prices in naira. `was` = the old price for items on sale.
export const CATEGORIES = [
  { id: "clothing", label: "Clothing", band: photos.bands.clothing, tone: "#e8562a" },
  { id: "shoes", label: "Shoes", band: photos.bands.shoes, tone: "#b3261e" },
  { id: "watches", label: "Watches", band: photos.bands.watches, tone: "#8a6a2f" },
  { id: "caps", label: "Caps & Accessories", short: "Caps", band: photos.bands.caps, tone: "#2f8f3a" },
];
export const SALE = { id: "sale", label: "Sale", band: photos.bands.sale, tone: "#d43f21" };

const SIZE = {
  clothing: ["XS", "S", "M", "L", "XL", "XXL"],
  shoes: ["6", "7", "8", "9", "10", "11", "12"],
  watches: ["One size"],
  caps: ["One size"],
};

const list = [
  ["cloth-1", "clothing", "Everyday Heavy Tee", "Cotton T-shirt", 18500, null, "Bestseller", "A thick, soft cotton tee that keeps its shape wash after wash. Relaxed through the body, clean at the neck."],
  ["cloth-2", "clothing", "Sand Fleece Hoodie", "Brushed fleece hoodie", 42000, 52000, null, "Brushed inside, smooth outside. A roomy hood and a kangaroo pocket for cool Harmattan mornings."],
  ["cloth-3", "clothing", "Overshirt Jacket", "Wool-blend jacket", 68000, null, "New", "A boxy overshirt in a warm grey wool blend. Wear it open over a tee or buttoned up on its own."],
  ["cloth-4", "clothing", "Two-Tone Wide Trousers", "Cotton trousers", 39500, null, "New", "Wide-leg trousers with a colour-block hem. High rise, easy fit, made to be noticed."],
  ["shoe-1", "shoes", "Navy Court Low", "Leather sneaker", 74000, null, "Bestseller", "A clean leather court shoe with a cushioned sole. Goes with jeans, trousers and everything between."],
  ["shoe-2", "shoes", "Runner Pulse", "Running shoe", 96000, 115000, null, "Light mesh upper and a bouncy foam sole with a flash of green. Built for long days on your feet."],
  ["shoe-3", "shoes", "Buckle Chelsea Boot", "Leather boot", 88500, null, "New", "Black leather with a side buckle and a chunky lug sole. A boot that dresses up or down."],
  ["shoe-4", "shoes", "Sky Slides", "Pool slides", 16000, 21000, null, "Soft, one-piece slides in a calm sky blue. For the house, the pool and the weekend."],
  ["watch-1", "watches", "Steel Classic 40", "Stainless steel watch", 125000, null, "Bestseller", "A 40 mm steel case, a black dial and a link bracelet. The watch you reach for every day."],
  ["watch-2", "watches", "Gold Chrono Tan", "Leather-strap watch", 158000, null, "New", "A gold-tone chronograph on a tan leather strap. A little vintage, a lot of presence."],
  ["watch-3", "watches", "Mesh Smart Watch", "Smartwatch", 210000, 245000, null, "Fitness, messages and the time on a silver mesh strap. Charges in an hour, lasts the week."],
  ["watch-4", "watches", "Smart Sport White", "Smartwatch", 185000, null, null, "A bright white sport band and a crisp display. Tracks your runs and your sleep."],
  ["cap-1", "caps", "Sunny Six-Panel Cap", "Cotton cap", 12500, null, "Bestseller", "A curved-brim cap in bright yellow cotton with an adjustable strap at the back."],
  ["cap-2", "caps", "Olive Bucket Hat", "Cotton bucket hat", 14000, 18000, null, "A soft cotton bucket hat that folds into your pocket. Shade for your eyes, style for the rest."],
  ["cap-3", "caps", "Bobble Knit Beanie", "Knit beanie", 11000, null, "New", "A chunky cable knit with a big bobble on top. Warm, cheerful and a little bit playful."],
  ["cap-4", "caps", "Hand-Made Fila", "Traditional cap", 22000, null, "New", "Hand-made caps in many colours and patterns, from everyday wear to owambe ready."],
];

export const PRODUCTS = list.map(([id, cat, name, kind, price, was, tag, about]) => ({
  id, cat, name, kind, price, was, tag, about, sizes: SIZE[cat], photo: photos.products[id],
}));

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const inCategory = (cat) => (cat === "sale" ? PRODUCTS.filter((p) => p.was) : cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat));
export const naira = (n) => "₦" + n.toLocaleString("en-NG");
export const categoryLabel = (id) => (id === "sale" ? "Sale" : id === "all" ? "Everything" : CATEGORIES.find((c) => c.id === id)?.label);

// How each store product looks on the Fit Room avatar. Colours were picked from the product
// photos. `shape` picks the garment cut (made from MakeHuman's CC0 "tights" helper mesh, or
// built for watches and caps); `band` paints part of it a second colour (soles, two-tone hems).
export const SLOTS = [
  { id: "top", label: "Top" },
  { id: "bottom", label: "Bottom" },
  { id: "shoes", label: "Shoes" },
  { id: "watch", label: "Watch" },
  { id: "cap", label: "Cap" },
];

export const WEAR = {
  "cloth-1": { slot: "top", shape: "tee", color: "#ececec", rough: 0.9 },
  "cloth-2": { slot: "top", shape: "longtop", color: "#be9782", rough: 0.95, bulk: 1.25 },
  "cloth-3": { slot: "top", shape: "jacket", color: "#6c6c6c", placket: "#2b2b2b", rough: 0.85, bulk: 1.45 },
  "cloth-4": { slot: "bottom", shape: "trousers", color: "#3b3226", band: { below: -4.6, color: "#a38866" }, flare: 1, rough: 0.9 },
  "shoe-1": { slot: "shoes", shape: "sneaker", color: "#272c3d", band: { below: -8.05, color: "#f2f0ea" }, rough: 0.6 },
  "shoe-2": { slot: "shoes", shape: "sneaker", color: "#2b2c2e", band: { below: -8.05, color: "#56c27a" }, rough: 0.7 },
  "shoe-3": { slot: "shoes", shape: "boot", color: "#151515", band: { below: -8.25, color: "#2b2b2b" }, rough: 0.45 },
  "shoe-4": { slot: "shoes", shape: "slide", color: "#a9c7d6", rough: 0.7 },
  "watch-1": { slot: "watch", strap: "#c9ccd1", face: "#171717", metal: true },
  "watch-2": { slot: "watch", strap: "#8a5a2b", face: "#f4efe2", bezel: "#c9a24a" },
  "watch-3": { slot: "watch", strap: "#bfc3c8", face: "#0e0e0f", square: true, metal: true },
  "watch-4": { slot: "watch", strap: "#f2f2f2", face: "#1c1a21", square: true },
  "cap-1": { slot: "cap", shape: "cap", color: "#eca00a" },
  "cap-2": { slot: "cap", shape: "bucket", color: "#736e5f" },
  "cap-3": { slot: "cap", shape: "beanie", color: "#f5b91e" },
  "cap-4": { slot: "cap", shape: "fila", color: "#24345f", band: { color: "#c9a24a" } },
};

export const SKIN = [
  { id: "deep", label: "Deep", color: "#4a2c1d", race: { african: 1 } },
  { id: "dark", label: "Dark", color: "#6b4029", race: { african: 1 } },
  { id: "brown", label: "Brown", color: "#8d5a3b", race: { african: 0.8, asian: 0.1, caucasian: 0.1 } },
  { id: "caramel", label: "Caramel", color: "#b07a52", race: { african: 0.5, asian: 0.25, caucasian: 0.25 } },
  { id: "yellow", label: "Yellow", color: "#d9a877", race: { african: 0.3, asian: 0.4, caucasian: 0.3 } },
  { id: "fair", label: "Fair", color: "#efc9a8", race: { asian: 0.4, caucasian: 0.6 } },
];

export const AGES = [
  { id: "child", label: "Child", years: 7 },
  { id: "teen", label: "Teen", years: 15 },
  { id: "adult", label: "Adult", years: 28 },
];

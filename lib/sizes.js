export const SHOP_FOR = [
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "kids", label: "Kids" },
  { id: "everyone", label: "Everyone" },
];

export const STYLES = ["Streetwear", "Classic", "Sport", "Owambe", "Minimal", "Office", "Vintage", "Outdoor"];

// UK shoe sizes with the EU size underneath (adults), kids sizes for kids
const EU = { 3: 36, 3.5: 36.5, 4: 37.5, 4.5: 38, 5: 38.5, 5.5: 39, 6: 40, 6.5: 40.5, 7: 41, 7.5: 42, 8: 42.5, 8.5: 43, 9: 44, 9.5: 44.5, 10: 45, 10.5: 45.5, 11: 46, 12: 47.5, 13: 48.5 };
export const SHOE_ADULT = Object.entries(EU).map(([uk, eu]) => ({ uk: Number(uk), eu })).sort((a, b) => a.uk - b.uk);
export const SHOE_KIDS = [10, 11, 12, 13, 1, 2, 3, 4, 5].map((uk, i) => ({ uk, kids: i < 4, eu: [28, 29, 30.5, 32, 33, 34, 35.5, 36.5, 38][i] }));

export const CLOTH_ADULT = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];
export const CLOTH_KIDS = ["2–3 yrs", "4–5 yrs", "6–7 yrs", "8–9 yrs", "10–11 yrs", "12–13 yrs"];

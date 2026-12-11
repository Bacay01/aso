// Where ÀṢỌ delivers from, the areas you can pick, and how distance turns into a delivery fee.
// No maps service is used: each area has a rough map point, distance is worked out from the
// store to that point (or to your phone's location), so the fee and time are estimates.

export const STORE = { name: "ÀṢỌ store", area: "Bodija, Ibadan", lat: 7.4335, lng: 3.9128 };

export const AREAS = [
  // Ibadan
  { id: "bodija", name: "Bodija", city: "Ibadan", lat: 7.4352, lng: 3.9105 },
  { id: "ui", name: "University of Ibadan", city: "Ibadan", lat: 7.4443, lng: 3.8995 },
  { id: "agbowo", name: "Agbowo", city: "Ibadan", lat: 7.4436, lng: 3.909 },
  { id: "samonda", name: "Samonda", city: "Ibadan", lat: 7.432, lng: 3.9030 },
  { id: "sango", name: "Sango", city: "Ibadan", lat: 7.429, lng: 3.8942 },
  { id: "agodi", name: "Agodi GRA", city: "Ibadan", lat: 7.409, lng: 3.918 },
  { id: "mokola", name: "Mokola", city: "Ibadan", lat: 7.4045, lng: 3.895 },
  { id: "jericho", name: "Jericho", city: "Ibadan", lat: 7.399, lng: 3.865 },
  { id: "dugbe", name: "Dugbe", city: "Ibadan", lat: 7.3897, lng: 3.882 },
  { id: "ring-road", name: "Ring Road", city: "Ibadan", lat: 7.371, lng: 3.879 },
  { id: "oluyole", name: "Oluyole Estate", city: "Ibadan", lat: 7.356, lng: 3.864 },
  { id: "challenge", name: "Challenge", city: "Ibadan", lat: 7.348, lng: 3.877 },
  { id: "iwo-road", name: "Iwo Road", city: "Ibadan", lat: 7.4106, lng: 3.9506 },
  { id: "alakia", name: "Alakia", city: "Ibadan", lat: 7.383, lng: 3.975 },
  { id: "akobo", name: "Akobo", city: "Ibadan", lat: 7.447, lng: 3.959 },
  { id: "ojoo", name: "Ojoo", city: "Ibadan", lat: 7.468, lng: 3.915 },
  { id: "apete", name: "Apete", city: "Ibadan", lat: 7.459, lng: 3.867 },
  { id: "moniya", name: "Moniya", city: "Ibadan", lat: 7.531, lng: 3.914 },
  // other cities
  { id: "oyo", name: "Oyo town", city: "Oyo", lat: 7.8526, lng: 3.931 },
  { id: "ogbomoso", name: "Ogbomoso", city: "Ogbomoso", lat: 8.1335, lng: 4.2407 },
  { id: "osogbo", name: "Osogbo", city: "Osogbo", lat: 7.7827, lng: 4.5418 },
  { id: "ife", name: "Ile-Ife", city: "Ile-Ife", lat: 7.4824, lng: 4.5603 },
  { id: "abeokuta", name: "Abeokuta", city: "Abeokuta", lat: 7.1475, lng: 3.3619 },
  { id: "ago-iwoye", name: "Ago-Iwoye", city: "Ago-Iwoye", lat: 6.944, lng: 3.918 },
  { id: "ijebu-ode", name: "Ijebu-Ode", city: "Ijebu-Ode", lat: 6.8194, lng: 3.9173 },
  { id: "ikeja", name: "Ikeja", city: "Lagos", lat: 6.6018, lng: 3.3515 },
  { id: "yaba", name: "Yaba", city: "Lagos", lat: 6.5095, lng: 3.3711 },
  { id: "lekki", name: "Lekki", city: "Lagos", lat: 6.4474, lng: 3.4723 },
  { id: "abuja", name: "Wuse", city: "Abuja", lat: 9.0765, lng: 7.4986 },
];
export const areaById = (id) => AREAS.find((a) => a.id === id);

// straight-line distance between two map points, in km
function crow(a, b) {
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// roads wind, so the trip is about a third longer than the straight line
export const distanceKm = (point) => Math.round(crow(STORE, point) * 1.3 * 10) / 10;

export const nearestArea = (point) => AREAS.reduce((best, a) => (crow(a, point) < crow(best, point) ? a : best));

export const FREE_OVER = 100000; // free delivery in and around Ibadan over this
export const LOCAL_KM = 40;

// fee and time for a trip of `km`
export function deliveryQuote(km, subtotal = 0) {
  const local = km <= LOCAL_KM;
  let fee;
  if (km <= 5) fee = 1500;
  else if (local) fee = Math.round((1500 + 200 * (km - 5)) / 50) * 50;
  else fee = Math.round((8500 + 40 * (km - LOCAL_KM)) / 100) * 100;
  if (local && subtotal >= FREE_OVER) fee = 0;
  const eta = km <= 15 ? "Today, in 2–4 hours" : local ? "Today" : km <= 250 ? "In 1–2 days" : "In 2–4 days";
  return { km, fee, eta, local };
}

// the point an address is measured to: its own (from "use my location") or its area's
export const pointOf = (address) => (address?.lat != null ? address : areaById(address?.area));
export const quoteFor = (address, subtotal) => {
  const p = pointOf(address);
  return p ? deliveryQuote(distanceKm(p), subtotal) : null;
};

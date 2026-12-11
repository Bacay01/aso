// The Fit Room's photo model. AI-generated images (made in Google Gemini from one base photo,
// then one edit per product), so the same model, pose and framing in every picture.
// That lets us build an outfit in layers: each product is cut out of its picture as a
// transparent "layer" that lines up exactly with the base photo, and any mix is stacked on her.
//   photo / cut  – the base model, full picture and cut out (the cut sits above the giant "FIT")
//   layer(id)    – just that product (and the skin it shows), same size as the photo
//   layerCut(id) – the same layer for the cut-out stack (tops, trousers, watches and caps)
//   hole(id)     – a mask with that product's shape cut out, used on her cut-out
//   sil(id)      – her whole outline in a jacket's photo: a top worn under it is trimmed to it
//   hem          – her own trouser hems, drawn over any shoes when no other trousers are chosen
export const MODEL = {
  w: 864,
  h: 1152,
  photo: "/fitroom/model/base.jpg",
  cut: "/fitroom/model/base-cut.webp",
  hem: "/fitroom/model/base-hem-layer.webp",
  layer: (id) => `/fitroom/model/${id}-layer.webp`,
  layerCut: (id) => `/fitroom/model/${id}-layercut.webp`,
  hole: (id) => `/fitroom/model/${id}-hole.webp`,
  sil: (id) => `/fitroom/model/${id}-sil.webp`,
};

// the order layers are stacked in (bottom first): trousers cover shoe tops, tops cover the
// trouser waist, a jacket goes over the top, the watch sits on the wrist, the cap goes on last
export const STACK = ["shoes", "bottom", "top", "outer", "watch", "cap"];
export const IN_CUT = ["bottom", "top", "outer", "watch", "cap"];

// the studio room behind her (null = drawn with CSS until room.jpg is added)
export const ROOM = null; // "/fitroom/room.jpg"

export const TABS = [
  { id: "top", label: "Tops" },
  { id: "outer", label: "Jackets" },
  { id: "bottom", label: "Bottoms" },
  { id: "shoes", label: "Shoes" },
  { id: "watch", label: "Watches" },
  { id: "cap", label: "Caps" },
];

export const SLOT_OF = {
  "cloth-1": "top",
  "cloth-2": "top",
  "cloth-3": "outer",
  "cloth-4": "bottom",
  "shoe-1": "shoes",
  "shoe-2": "shoes",
  "shoe-3": "shoes",
  "shoe-4": "shoes",
  "watch-1": "watch",
  "watch-2": "watch",
  "watch-3": "watch",
  "watch-4": "watch",
  "cap-1": "cap",
  "cap-2": "cap",
  "cap-3": "cap",
  "cap-4": "cap",
};

// colour dots for the bottom bar
export const SWATCH = {
  "cloth-1": "#ececec", "cloth-2": "#be9782", "cloth-3": "#6c6c6c", "cloth-4": "#3b3226",
  "shoe-1": "#272c3d", "shoe-2": "#2b2c2e", "shoe-3": "#151515", "shoe-4": "#a9c7d6",
  "watch-1": "#c9ccd1", "watch-2": "#c9a24a", "watch-3": "#bfc3c8", "watch-4": "#f2f2f2",
  "cap-1": "#eca00a", "cap-2": "#736e5f", "cap-3": "#f5b91e", "cap-4": "#24345f",
};

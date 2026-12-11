// Real, licensed photos in /public/photos (Pexels and Unsplash licences, free to use).
// `pos` is the CSS object-position: which part of the photo stays in view when it's cropped.
const p = (file, alt, pos = "50% 50%") => ({ src: `/photos/${file}.jpg`, alt, pos });

export const photos = {
  welcome: p("welcome", "Man in an all-black outfit and sunglasses seated in a dark studio", "62% 50%"),
  collage: [
    p("collage-1", "Man in a cap and black outfit walking down a tree-lined street", "50% 40%"),
    p("collage-2", "White sneakers on an orange, pink and green background"),
    p("collage-3", "Silver watch on a wrist"),
    p("collage-4", "Man in a white agbada with a cap and coral beads", "50% 22%"),
    p("collage-5", "Yellow cap with sunglasses on a red background"),
  ],
  // the hero "looks": models cut out of the photos above (collage-1, collage-4, home-hero) with
  // ordinary image processing (OpenCV GrabCut + colour masks), so they can stand in front of the
  // giant headline. Transparent WebP, cropped to the person.
  looks: [
    { src: "/photos/looks/look-1.webp", w: 797, h: 1404, alt: "Woman in an all-black suit and sunglasses" },
    { src: "/photos/looks/look-2.webp", w: 614, h: 1762, alt: "Man in a black vest, cap and corduroy trousers" },
    { src: "/photos/looks/look-3.webp", w: 750, h: 1502, alt: "Man in a white agbada with a cap and coral beads" },
  ],
  homeHero: p("home-hero", "Woman in an all-black outfit against a light concrete wall", "45% 60%"),
  bands: {
    clothing: p("band-clothing", "Man in a bomber jacket and orange tee", "50% 35%"),
    shoes: p("band-shoes", "Red sneaker, side-on"),
    watches: p("band-watches", "Gold watch in warm light"),
    caps: p("band-caps", "Man in a yellow bucket hat and sunglasses", "50% 30%"),
    sale: p("band-sale", "Two friends in bucket hats and colourful tops", "50% 30%"),
  },
  products: {
    "cloth-1": p("p-cloth-1", "White T-shirt"),
    "cloth-2": p("p-cloth-2", "Beige hoodie on a hanger"),
    "cloth-3": p("p-cloth-3", "Grey jacket on a hanger"),
    "cloth-4": p("p-cloth-4", "Trousers laid flat"),
    "shoe-1": p("p-shoe-1", "Navy sneaker"),
    "shoe-2": p("p-shoe-2", "Black sneakers hanging"),
    "shoe-3": p("p-shoe-3", "Black buckle boot"),
    "shoe-4": p("p-shoe-4", "Light-blue slides"),
    "watch-1": p("p-watch-1", "Silver watch with a metal strap"),
    "watch-2": p("p-watch-2", "Gold watch with a tan leather strap"),
    "watch-3": p("p-watch-3", "Smartwatch with a mesh strap"),
    "watch-4": p("p-watch-4", "Smartwatch with a white strap"),
    "cap-1": p("p-cap-1", "Yellow baseball cap"),
    "cap-2": p("p-cap-2", "Grey bucket hat"),
    "cap-3": p("p-cap-3", "Yellow knit beanie"),
    "cap-4": p("p-cap-4", "Stall of traditional caps"),
  },
};

const px = (id) => `https://www.pexels.com/photo/${id}/`;
const us = (slug) => `https://unsplash.com/photos/${slug}`;

export const credits = [
  ["Welcome", "King Nkosy", px(32825614)],
  ["Collage 1", "Bruce Taylor", px(17436841)],
  ["Collage 2", "Lappen Fashion", px(4296075)],
  ["Collage 3", "Derrick Wandera", px(16581938)],
  ["Collage 4", "Taiye Salawu", px(37340988)],
  ["Collage 5", "Emrah", px(14868398)],
  ["Home", "BETTY", px(7331205)],
  ["Clothing", "Atef Khaled", px(1807071)],
  ["Shoes", "Mstudio", px(1261005)],
  ["Watches", "Toni Ferreira", px(17717727)],
  ["Caps", "cottonbro studio", px(9488414)],
  ["Sale", "Eze Joshua", px(3620405)],
  ["T-shirt", "Mr. Mockup", px(12025472)],
  ["Hoodie", "Artem Podrez", px(6786666)],
  ["Jacket", "Fahmi Garna", px(13094233)],
  ["Trousers", "Skylar Kang", px(6046228)],
  ["Navy sneaker", "saeed karimi", px(20755674)],
  ["Black sneakers", "Rohit Sharma", px(28375818)],
  ["Buckle boot", "José Martin Segura Benites", px(26851201)],
  ["Slides", "Denys Mikhalevych", px(9267585)],
  ["Silver watch", "Puru Raj", px(18364115)],
  ["Gold watch", "Huguenot Horology", px(10688098)],
  ["Smartwatch", "Adrian Regeci", px(11717815)],
  ["White smartwatch", "Vishven Solanki", px(2779018)],
  ["Baseball cap", "sonu kumar", us("a-yellow-baseball-cap-on-a-white-background-8XZBP38QJFM")],
  ["Bucket hat", "OTTO CAP", us("a-grey-bucket-hat-with-a-white-background-WasjFbEQy38")],
  ["Beanie", "Kerim Ayar", us("yellow-knit-bubble-cap-WWpJViNdatc")],
  ["Traditional caps", "Muhammad Ilyasa", px(13349941)],
].map(([what, by, url]) => ({ what, by, url, site: url.includes("unsplash") ? "Unsplash" : "Pexels" }));

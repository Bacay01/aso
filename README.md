# ÀṢỌ: everything you wear

A full-wear fashion store concept (clothes, shoes, watches and caps) with a **Fit Room** where you build a whole outfit on a model before you buy.

**Live demo:** https://aso-liart.vercel.app/home

> ÀṢỌ is a made-up store built as a portfolio project. No real orders, payments or deliveries happen.

![ÀṢỌ home page](docs/screenshots/home.jpg)

![ÀṢỌ on phones: home, Fit Room and the Deliver to sheet](docs/screenshots/mobile.jpg)

---

## Features

### Shopping
- Browse **without an account**. Shop, open products and fill a bag as a guest.
- An account is only asked for at **checkout**, for **favourites** and for the **profile**, and you come back to where you were after joining.
- A short **onboarding** after sign-up (who you shop for, style, shoe size, clothing size, delivery address), with sizes pre-filled later.
- Categories, sale, best sellers, product pages with sizes, bag, favourites, order history.
- Fully **responsive**, from small phones to wide laptops, with an app-style tab bar on phones.

### Fit Room (outfit builder)
- Pick pieces from **Tops, Jackets, Bottoms, Shoes, Watches and Caps** and stack them on the model, so you can wear a tee under a jacket with trousers, sneakers, a watch and a cap together.
- **Your fit** panel: a colour strip to check the pieces match, each piece with its price, the total, and **Add all** to bag.
- A glass-card carousel and a giant "FIT" in the studio.

![Fit Room: a full outfit built on the model](docs/screenshots/fit-room.jpg)

### Delivery
- A **Deliver to** button in the header, like food-delivery apps, to save and switch between addresses (Home, Work, Other).
- **Use my current location** (browser geolocation) or pick an area.

![Deliver to: saved addresses with distance, fee and arrival time](docs/screenshots/delivery.jpg)

- The **delivery fee and arrival time are worked out from the distance** between the store (Bodija, Ibadan) and the address, with free delivery over ₦100,000 within Ibadan.

### Checkout
- The chosen address with its distance, fee and arrival time.
- **Gift option**: a message for a card in the box (200 characters) and an option to leave prices off the receipt.
- **Note for the store or rider** (gate codes, delivery times).
- Order confirmation, with the order saved to the profile.

![Checkout with gift message and rider note](docs/screenshots/checkout.jpg)

---

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Styling | Tailwind CSS 4 |
| Animation | [Motion](https://motion.dev) |
| Icons | [Lucide](https://lucide.dev) |
| Fonts | Anton, Archivo (wide), Geist, Instrument Serif via `next/font` |
| Data | Client-side store in `localStorage` (no backend yet) |
| Hosting | Vercel |

---

## How the Fit Room works

The model photos were made with **Google Gemini**: one base photo of the model, then one edit per product ("change only her top to this…"), so every picture has the same pose and framing.

Each product was then cut out of its photo as its own transparent **layer** by comparing it with the base photo (OpenCV). Because the layers line up exactly, the page can stack any mix of them on the base photo:

```
shoes → trousers → top → jacket → watch → cap
```

A cut-out copy of the model sits above the giant "FIT" text so the word appears behind her. CSS masks handle the details, such as trimming a hoodie to the jacket's outline when both are worn.

The files are in `public/fitroom/model/` (`<id>-layer.webp`, `<id>-layercut.webp`, `<id>-hole.webp`) and the stacking rules are in `lib/fitroom/looks.js`.

---

## Getting started

```bash
git clone https://github.com/Bacay01/aso.git
cd aso
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run lint    # ESLint
```

---

## Project structure

```
app/
  (store)/            store pages with the header, footer and tab bar
    home/  shop/[cat]/  product/[id]/  bag/  checkout/
    favourites/  profile/  fit-room/  credits/
  welcome/  signup/  signin/  hello/  onboarding/
components/           shared UI: StoreShell, AddressSheet, DeliverTo, Summary, ProductCard…
lib/
  products.js         the catalogue
  store.js            localStorage store: account, bag, favourites, orders, addresses
  places.js           store location, delivery areas, distance → fee and time
  totals.js           bag totals including delivery
  gate.js             "join to continue" handling for guests
  fitroom/looks.js    Fit Room tabs, slots and layer order
public/
  photos/             product and lifestyle photos
  fitroom/model/      Fit Room base photo and product layers
```

---

## Roadmap

- **Admin dashboard**: add products from a form, store them in a database, and generate the Fit Room try-on layers automatically (Gemini API + server-side cut-out) with an approve/regenerate step.
- Real accounts and orders with a backend.
- Payments (Paystack / Flutterwave).

---

## Credits

- Product and lifestyle photos from [Pexels](https://www.pexels.com) and [Unsplash](https://unsplash.com). Photographers are listed on the site's **Photo credits** page (`/credits`).
- The Fit Room's model and studio are **AI-generated images** made with Google Gemini.

Built by **Bacay** (Samuel Bakare): [github.com/Bacay01](https://github.com/Bacay01)

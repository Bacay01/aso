"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, Truck, RotateCcw, Shirt } from "lucide-react";
import Photo from "@/components/Photo";
import Row from "@/components/Row";
import { FavButton, Price } from "@/components/ProductCard";
import { Button } from "@/components/ui";
import { PRODUCTS, byId, categoryLabel } from "@/lib/products";
import { addToBag, useStore } from "@/lib/store";

export default function ProductView({ id }) {
  const p = byId(id);
  const { prefs } = useStore();
  // pre-select the size from onboarding when it exists for this item
  const saved = p.cat === "clothing" ? prefs.size : p.cat === "shoes" && prefs.shoe ? String(prefs.shoe) : null;
  const [picked, setPicked] = useState(null);
  const size = picked ?? (p.sizes.length === 1 ? p.sizes[0] : p.sizes.includes(saved) ? saved : null);
  const [tried, setTried] = useState(false);
  const [added, setAdded] = useState(false);

  const add = () => {
    setTried(true);
    if (!size) return;
    addToBag(p.id, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 2600);
  };

  const more = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  return (
    <main>
      <div className="md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:px-8 md:pt-10 lg:gap-16">
        <div className="relative aspect-square bg-mist md:sticky md:top-24 md:self-start">
          <Photo photo={p.photo} priority tone="light" sizes="(min-width: 768px) 55vw, 100vw" />
        </div>

        <div className="px-5 pt-6 sm:px-8 md:px-0 md:pt-0 lg:max-w-md">
          <Link href={`/shop/${p.cat}`} className="text-[13px] text-muted hover:text-ink">
            {categoryLabel(p.cat)}
          </Link>
          {(p.tag || p.was) && <p className="mt-2 text-[13px] font-medium text-sale">{p.was ? "Sale" : p.tag}</p>}
          <h1 className="text-[26px] font-medium leading-tight tracking-tight md:text-3xl">{p.name}</h1>
          <p className="text-muted">{p.kind}</p>
          <Price p={p} className="mt-3 text-lg" />

          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <p className="font-medium">{p.sizes.length === 1 ? "Size" : "Select size"}</p>
              {p.cat === "shoes" && <p className="text-[13px] text-muted">UK sizes</p>}
            </div>
            <div className={`mt-3 grid gap-2 ${p.sizes.length === 1 ? "grid-cols-1" : "grid-cols-3"} ${tried && !size ? "rounded-xl ring-1 ring-sale ring-offset-4" : ""}`}>
              {p.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setPicked(s)}
                  aria-pressed={size === s}
                  className={`h-12 rounded-lg border text-[15px] transition ${size === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
                >
                  {p.cat === "shoes" ? `UK ${s}` : s}
                </button>
              ))}
            </div>
            {tried && !size && <p className="mt-2 text-[13px] text-sale">Please select a size</p>}
            {saved && size === saved && !picked && <p className="mt-2 text-[13px] text-muted">Your saved size is selected.</p>}
          </div>

          <div className="mt-6 space-y-3">
            <Button onClick={add} className="h-14 w-full">
              Add to bag
            </Button>
            <FavButton id={p.id} className="h-14 w-full gap-2 border border-line font-medium hover:border-ink">
              <span>Favourite</span>
            </FavButton>
            <Link href={`/fit-room?wear=${p.id}`} className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-mist font-medium text-ink transition hover:bg-line">
              <Shirt size={18} strokeWidth={1.75} /> Try it on in the Fit Room
            </Link>
          </div>

          <AnimatePresence>
            {added && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="mt-4 flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-[15px]">
                <span className="flex items-center gap-2">
                  <Check size={18} /> Added to bag
                </span>
                <Link href="/bag" className="font-medium underline underline-offset-4">
                  View bag
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-8 leading-relaxed">{p.about}</p>
          <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[15px] text-muted">
            <li className="flex gap-3">
              <Truck size={20} strokeWidth={1.75} className="shrink-0 text-ink" /> Free delivery on orders over ₦100,000
            </li>
            <li className="flex gap-3">
              <RotateCcw size={20} strokeWidth={1.75} className="shrink-0 text-ink" /> Free returns within 14 days
            </li>
          </ul>
        </div>
      </div>

      <Row title="You might also like" href={`/shop/${p.cat}`} items={more} />
    </main>
  );
}

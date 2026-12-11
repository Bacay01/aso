"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ShoppingBag } from "lucide-react";
import Photo from "../Photo";
import { FavButton } from "../ProductCard";
import { naira } from "@/lib/products";
import { addToBag } from "@/lib/store";

// Compact product card for the home page: a quick bag button adds one-size items straight
// away; items with sizes open the product page to choose one.
export default function ShopCard({ p }) {
  const router = useRouter();
  const [added, setAdded] = useState(false);
  const quick = (e) => {
    e.preventDefault();
    if (p.sizes.length > 1) return router.push(`/product/${p.id}`);
    addToBag(p.id, p.sizes[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  return (
    <Link href={`/product/${p.id}`} className="group block rounded-3xl bg-mist p-2.5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(11,29,63,0.35)]">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
        <Photo photo={p.photo} tone="light" sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw" className="transition duration-700 group-hover:scale-[1.05]" />
        <FavButton id={p.id} className="absolute right-2 top-2 h-9 w-9" />
        {p.was && <span className="absolute left-2 top-2 rounded-full bg-sale px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">Sale</span>}
      </div>
      <div className="flex items-end justify-between gap-2 px-1.5 pb-1 pt-3">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-medium text-ink">{p.name}</p>
          <p className="text-[14px] text-ink">
            {naira(p.price)}
            {p.was && <span className="ml-1.5 text-[12px] text-muted line-through">{naira(p.was)}</span>}
          </p>
        </div>
        <button type="button" onClick={quick} aria-label={p.sizes.length > 1 ? `Choose a size for ${p.name}` : `Add ${p.name} to bag`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition hover:scale-105">
          {added ? <Check size={17} /> : <ShoppingBag size={17} strokeWidth={1.75} />}
        </button>
      </div>
    </Link>
  );
}

"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import Photo from "./Photo";
import { naira } from "@/lib/products";
import { toggleFav, useStore } from "@/lib/store";
import { useNeedAccount } from "@/lib/gate";

export function Price({ p, className = "" }) {
  return (
    <p className={`font-medium ${className}`}>
      {naira(p.price)}
      {p.was && <span className="ml-2 font-normal text-muted line-through">{naira(p.was)}</span>}
    </p>
  );
}

export function FavButton({ id, className = "", children }) {
  const { favs, signedIn } = useStore();
  const need = useNeedAccount();
  const on = signedIn && favs.includes(id);
  return (
    <button
      type="button"
      aria-label={on ? "Remove from favourites" : "Add to favourites"}
      aria-pressed={on}
      onClick={(e) => {
        e.preventDefault();
        if (need("favourites", `/product/${id}`)) toggleFav(id);
      }}
      className={`flex items-center justify-center rounded-full bg-white/90 transition hover:bg-white ${className}`}
    >
      <Heart size={18} strokeWidth={1.75} className={on ? "fill-ink" : ""} />
      {children}
    </button>
  );
}

// A product tile: square photo, tag, name, kind, price. `wide` for the scrolling rows.
export default function ProductCard({ p, sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" }) {
  return (
    <Link href={`/product/${p.id}`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-mist">
        <Photo photo={p.photo} sizes={sizes} tone="light" className="transition duration-500 group-hover:scale-[1.04]" />
        <FavButton id={p.id} className="absolute right-2.5 top-2.5 h-9 w-9" />
      </div>
      <div className="pt-3 text-[15px]">
        {(p.tag || p.was) && <p className="text-[13px] font-medium text-sale">{p.was ? "Sale" : p.tag}</p>}
        <p className="font-medium">{p.name}</p>
        <p className="text-muted">{p.kind}</p>
        <Price p={p} className="mt-1" />
      </div>
    </Link>
  );
}

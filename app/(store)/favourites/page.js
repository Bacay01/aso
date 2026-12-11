"use client";

import ProductCard from "@/components/ProductCard";
import JoinPrompt from "@/components/JoinPrompt";
import { Button } from "@/components/ui";
import { byId } from "@/lib/products";
import { useHydrated, useStore } from "@/lib/store";

export default function Favourites() {
  const hydrated = useHydrated();
  const { signedIn, favs } = useStore();
  const items = favs.map(byId).filter(Boolean);

  return (
    <main className="px-5 pt-6 sm:px-8 md:pt-10">
      <h1 className="text-[28px] font-medium tracking-tight md:text-4xl">Favourites</h1>
      {!hydrated ? null : !signedIn ? (
        <JoinPrompt reason="favourites" returnTo="/favourites" title="Save what you love" text="Join us or sign in, then tap the heart on anything to keep it here." />
      ) : !items.length ? (
        <div className="mx-auto mt-14 max-w-sm text-center">
          <p className="text-lg font-medium">Nothing saved yet</p>
          <p className="mt-2 text-muted">Tap the heart on any item to save it here.</p>
          <Button href="/shop/all" className="mt-6">
            Find something
          </Button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </main>
  );
}

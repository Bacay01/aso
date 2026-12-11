"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import Photo from "@/components/Photo";
import Summary from "@/components/Summary";
import { Button } from "@/components/ui";
import { naira } from "@/lib/products";
import { setQty, useAddress, useHydrated, useStore } from "@/lib/store";
import DeliverTo from "@/components/DeliverTo";
import { totals } from "@/lib/totals";
import { useNeedAccount } from "@/lib/gate";
import { useRouter } from "next/navigation";

// The bag works for guests too. Checking out is where we ask them to join or sign in.
export default function Bag() {
  const hydrated = useHydrated();
  const { bag } = useStore();
  const need = useNeedAccount();
  const router = useRouter();
  const address = useAddress();
  const t = totals(bag, address);

  if (!hydrated) return <main className="min-h-[60vh]" />;

  if (!t.lines.length)
    return (
      <main className="px-5 pt-6 sm:px-8 md:pt-10">
        <h1 className="text-[28px] font-medium tracking-tight md:text-4xl">Bag</h1>
        <div className="mx-auto mt-16 max-w-sm text-center">
          <p className="text-lg font-medium">Your bag is empty</p>
          <p className="mt-2 text-muted">When you add something, it will show up here.</p>
          <Button href="/shop/all" className="mt-6">
            Start shopping
          </Button>
        </div>
      </main>
    );

  return (
    <main className="px-5 pt-6 sm:px-8 md:pt-10">
      <h1 className="text-[28px] font-medium tracking-tight md:text-4xl">Bag</h1>
      <p className="mt-1 text-[15px] text-muted">
        {t.count} {t.count === 1 ? "item" : "items"} · {naira(t.total)}
      </p>

      <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-12">
        <ul className="divide-y divide-line border-y border-line">
          {t.lines.map(({ p, size, qty }) => (
            <li key={p.id + size} className="flex gap-4 py-5">
              <Link href={`/product/${p.id}`} className="relative aspect-square w-24 shrink-0 bg-mist sm:w-32">
                <Photo photo={p.photo} tone="light" sizes="128px" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/product/${p.id}`} className="font-medium hover:underline">
                      {p.name}
                    </Link>
                    <p className="text-[15px] text-muted">{p.kind}</p>
                    <p className="text-[15px] text-muted">Size {p.cat === "shoes" ? `UK ${size}` : size}</p>
                  </div>
                  <p className="shrink-0 font-medium">{naira(p.price * qty)}</p>
                </div>
                <div className="mt-auto flex items-center gap-2 pt-3">
                  <div className="flex h-10 items-center rounded-full border border-line">
                    <button type="button" aria-label="Fewer" onClick={() => setQty(p.id, size, qty - 1)} className="flex h-10 w-10 items-center justify-center">
                      {qty === 1 ? <Trash2 size={16} /> : <Minus size={16} />}
                    </button>
                    <span className="w-6 text-center text-[15px]" aria-label="Quantity">
                      {qty}
                    </span>
                    <button type="button" aria-label="More" disabled={qty >= 9} onClick={() => setQty(p.id, size, qty + 1)} className="flex h-10 w-10 items-center justify-center disabled:opacity-30">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 lg:sticky lg:top-24 lg:mt-0">
          <Summary t={t}>
            <DeliverTo full className="mt-4 border border-line bg-white" />
            <Button className="mt-5 h-14 w-full" onClick={() => need("checkout", "/checkout") && router.push("/checkout")}>
              Checkout
            </Button>
          </Summary>
        </div>
      </div>
    </main>
  );
}

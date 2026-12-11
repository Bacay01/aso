"use client";

import Link from "next/link";
import { ChevronRight, Gift, Plus } from "lucide-react";
import { LabelIcon, areaText, openAddresses } from "@/components/AddressSheet";
import JoinPrompt from "@/components/JoinPrompt";
import { Button } from "@/components/ui";
import { naira } from "@/lib/products";
import { SHOP_FOR } from "@/lib/sizes";
import { setStore, useHydrated, useStore } from "@/lib/store";

export default function Profile() {
  const hydrated = useHydrated();
  const { signedIn, account, prefs, orders, favs, addresses, addressId } = useStore();

  if (!hydrated) return <main className="min-h-[60vh]" />;
  if (!signedIn || !account)
    return (
      <main className="px-5 pt-6 sm:px-8 md:pt-10">
        <h1 className="text-[28px] font-medium tracking-tight md:text-4xl">Profile</h1>
        <JoinPrompt reason="profile" returnTo="/profile" title="Your sizes, orders and favourites" text="Join us or sign in to keep them all in one place." />
      </main>
    );

  const shoe = prefs.shoe ? `UK ${String(prefs.shoe).replace("K", "")}${String(prefs.shoe).startsWith("K") ? "K" : ""}` : "Not set";
  const rows = [
    ["Shopping for", SHOP_FOR.find((s) => s.id === prefs.shopFor)?.label || "Not set"],
    ["Styles", prefs.styles.length ? prefs.styles.join(", ") : "Not set"],
    ["Shoe size", shoe],
    ["Clothing size", prefs.size || "Not set"],
  ];

  return (
    <main className="px-5 pt-6 sm:px-8 md:pt-10">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-3xl font-semibold text-white">{account.name[0]?.toUpperCase()}</span>
          <h1 className="mt-4 text-[26px] font-medium tracking-tight">{account.name}</h1>
          <p className="text-muted">{account.email}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 divide-x divide-line rounded-2xl bg-mist py-4 text-center">
          <Link href="/favourites">
            <p className="text-xl font-medium">{favs.length}</p>
            <p className="text-[13px] text-muted">Favourites</p>
          </Link>
          <div>
            <p className="text-xl font-medium">{orders.length}</p>
            <p className="text-[13px] text-muted">Orders</p>
          </div>
        </div>

        <section className="mt-10">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-medium">Your preferences</h2>
            <Link href="/onboarding" onClick={() => setStore({ returnTo: "/profile" })} className="text-[15px] text-muted hover:text-ink">
              Edit
            </Link>
          </div>
          <dl className="mt-3 divide-y divide-line border-y border-line text-[15px]">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-3.5">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-medium">Delivery addresses</h2>
            {addresses.length > 0 && (
              <button type="button" onClick={() => openAddresses(true)} className="text-[15px] text-muted hover:text-ink">
                Manage
              </button>
            )}
          </div>
          <ul className="mt-3 divide-y divide-line border-y border-line text-[15px]">
            {addresses.map((a) => {
              return (
                <li key={a.id} className="flex items-center gap-3 py-3.5">
                  <LabelIcon label={a.label} size={18} className="shrink-0 text-muted" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {a.label} {a.id === addressId && <span className="ml-1 rounded-full bg-mist px-2 py-0.5 text-[11px] font-medium text-muted">Default</span>}
                    </p>
                    <p className="truncate text-muted">
                      {a.street}, {areaText(a)}
                    </p>
                  </div>
                </li>
              );
            })}
            <li>
              <button type="button" onClick={() => openAddresses(false)} className="flex w-full items-center gap-3 py-3.5 text-left text-muted hover:text-ink">
                <Plus size={18} /> Add an address
              </button>
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-medium">Orders</h2>
          {orders.length ? (
            <ul className="mt-3 divide-y divide-line border-y border-line text-[15px]">
              {[...orders].reverse().map((o) => (
                <li key={o.ref} className="flex items-center justify-between gap-4 py-3.5">
                  <div>
                    <p className="font-medium">Order {o.ref}</p>
                    <p className="text-muted">
                      {new Date(o.at).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })} · {o.count} {o.count === 1 ? "item" : "items"}
                      {o.address && <> · to {o.address.label}</>}
                    </p>
                    {o.gift && (
                      <p className="mt-0.5 flex items-center gap-1 text-[13px] text-muted">
                        <Gift size={13} /> Gift
                      </p>
                    )}
                  </div>
                  <p className="flex items-center gap-1">
                    {naira(o.total)} <ChevronRight size={16} className="text-muted" />
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[15px] text-muted">No orders yet.</p>
          )}
        </section>

        <Button variant="outlineDark" className="mt-10 w-full" onClick={() => setStore({ signedIn: false })}>
          Sign out
        </Button>
      </div>
    </main>
  );
}

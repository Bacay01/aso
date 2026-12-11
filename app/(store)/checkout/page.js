"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, Gift, MessageSquareText } from "lucide-react";
import { AddressForm, areaText, LabelIcon, openAddresses } from "@/components/AddressSheet";
import Summary from "@/components/Summary";
import { Button } from "@/components/ui";
import { saveAddress, setStore, useAddress, useHydrated, useStore } from "@/lib/store";
import { totals } from "@/lib/totals";
import { naira } from "@/lib/products";

const PAY = [
  { id: "delivery", label: "Pay on delivery", note: "Cash or transfer when it arrives" },
  { id: "card", label: "Card", note: "Demo only, no card details needed" },
];

const GIFT_MAX = 200;
const NOTE_MAX = 240;

const newOrder = (t, address, gift, note, pay) => ({
  ref: "ASO-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
  total: t.total,
  count: t.count,
  at: Date.now(),
  address,
  delivery: t.quote,
  gift: gift.on ? { message: gift.message.trim(), hidePrices: gift.hidePrices } : null,
  note: note.trim(),
  pay,
});

// Checkout needs an account; guests are sent to join or sign in first and come back here.
export default function Checkout() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { signedIn, account, bag, addresses } = useStore();
  const address = useAddress();
  const t = totals(bag, address);
  const [pay, setPay] = useState("delivery");
  const [gift, setGift] = useState({ on: false, message: "", hidePrices: true });
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(null);

  useEffect(() => {
    if (!hydrated) return;
    if (!signedIn) {
      setStore({ returnTo: "/checkout", gate: "checkout" });
      router.replace("/welcome");
    } else if (!t.lines.length && !done) router.replace("/bag");
  }, [hydrated, signedIn, t.lines.length, done, router]);

  const errors = {
    address: !address ? "Add a delivery address" : "",
    gift: gift.on && !gift.message.trim() ? "Write a message, or untick gift" : "",
  };

  const place = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    const order = newOrder(t, address, gift, note, pay);
    setStore((s) => ({ ...s, bag: [], orders: [...s.orders, order] }));
    setDone(order);
    window.scrollTo(0, 0);
  };

  if (!hydrated || !signedIn) return <main className="min-h-[60vh]" />;

  if (done)
    return (
      <main className="px-5 pt-16 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-md text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ink text-white">
            <Check size={30} />
          </span>
          <h1 className="mt-6 text-[28px] font-medium tracking-tight md:text-4xl">Order placed</h1>
          <p className="mt-2 text-muted">
            Order {done.ref} · {naira(done.total)}
          </p>
          {done.address && (
            <div className="mt-6 rounded-2xl bg-mist p-4 text-left text-[14px]">
              <p className="font-medium">Delivering to {done.address.label}</p>
              <p className="text-muted">
                {done.address.street}, {areaText(done.address)}
              </p>
              {done.delivery && (
                <p className="mt-1 text-muted">
                  {done.delivery.km} km · {done.delivery.eta}
                </p>
              )}
              {done.gift && <p className="mt-3 border-t border-line pt-3 italic">“{done.gift.message}”</p>}
            </div>
          )}
          <p className="mt-4 text-[15px] text-muted">This is a demo store, so nothing ships and no money moves. Thanks for trying it out.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button href="/home">Keep shopping</Button>
            <Button href="/profile" variant="outlineDark">
              View orders
            </Button>
          </div>
        </motion.div>
      </main>
    );

  return (
    <main className="px-5 pt-6 sm:px-8 md:pt-10">
      <h1 className="text-[28px] font-medium tracking-tight md:text-4xl">Checkout</h1>
      <form onSubmit={place} noValidate className="mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-12">
        <div className="space-y-10">
          <section>
            <div className="flex items-baseline justify-between">
              <h2 className="text-xl font-medium">Delivery address</h2>
              {address && (
                <button type="button" onClick={() => openAddresses(true)} className="text-[15px] text-muted underline-offset-4 hover:text-ink hover:underline">
                  Change
                </button>
              )}
            </div>
            {address ? (
              <AddressCard a={address} q={t.quote} onClick={() => openAddresses(true)} />
            ) : (
              <div className="mt-1">
                <AddressForm initial={{ name: account?.name || "" }} onSave={saveAddress} saveLabel="Deliver here" subtotal={t.subtotal} />
                {tried && errors.address && <p className="mt-2 text-xs text-sale">Save the address to carry on.</p>}
              </div>
            )}
            {address && addresses.length > 1 && <p className="mt-2 text-[13px] text-muted">You have {addresses.length} saved addresses. Tap Change to pick another.</p>}
          </section>

          <section>
            <h2 className="text-xl font-medium">Gift & notes</h2>
            <div className="mt-4 space-y-4">
              <div className={`rounded-2xl border transition ${gift.on ? "border-ink" : "border-line"}`}>
                <button type="button" onClick={() => setGift((g) => ({ ...g, on: !g.on }))} aria-pressed={gift.on} className="flex w-full items-center gap-3 p-4 text-left">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${gift.on ? "bg-ink text-white" : "bg-mist"}`}>
                    <Gift size={18} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium">This order is a gift</span>
                    <span className="block text-[13px] text-muted">Add a message we&apos;ll print on a card in the box</span>
                  </span>
                  <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${gift.on ? "bg-ink" : "bg-line"}`}>
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${gift.on ? "left-[22px]" : "left-0.5"}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {gift.on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="space-y-3 px-4 pb-4">
                        <label className="block">
                          <span className="text-[13px] text-muted">Gift message</span>
                          <textarea
                            value={gift.message}
                            onChange={(e) => setGift((g) => ({ ...g, message: e.target.value.slice(0, GIFT_MAX) }))}
                            rows={3}
                            placeholder="Happy birthday! Wear it well."
                            aria-invalid={!!(tried && errors.gift)}
                            className={`mt-1.5 w-full resize-none rounded-xl border bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-[#b0b0b0] focus:border-ink ${tried && errors.gift ? "border-sale" : "border-line"}`}
                          />
                          <span className="mt-1 flex justify-between text-xs">
                            <span className="text-sale">{tried && errors.gift}</span>
                            <span className="text-muted">
                              {gift.message.length}/{GIFT_MAX}
                            </span>
                          </span>
                        </label>
                        <label className="flex cursor-pointer items-center gap-2.5 text-[14px]">
                          <input type="checkbox" checked={gift.hidePrices} onChange={(e) => setGift((g) => ({ ...g, hidePrices: e.target.checked }))} className="h-4 w-4 accent-[#0b1d3f]" />
                          Leave prices off the receipt in the box
                        </label>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <label className="block rounded-2xl border border-line p-4 transition focus-within:border-ink">
                <span className="flex items-center gap-2 font-medium">
                  <MessageSquareText size={17} /> Note for the store or rider
                  <span className="text-[13px] font-normal text-muted">(optional)</span>
                </span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value.slice(0, NOTE_MAX))}
                  rows={2}
                  placeholder="Call when you're at the gate. Please deliver after 4pm."
                  className="mt-2 w-full resize-none bg-transparent text-[15px] outline-none placeholder:text-[#b0b0b0]"
                />
                <span className="block text-right text-xs text-muted">
                  {note.length}/{NOTE_MAX}
                </span>
              </label>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-medium">Payment</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PAY.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setPay(o.id)}
                  aria-pressed={pay === o.id}
                  className={`rounded-xl border p-4 text-left transition ${pay === o.id ? "border-ink ring-1 ring-ink" : "border-line hover:border-ink"}`}
                >
                  <p className="font-medium">{o.label}</p>
                  <p className="text-[13px] text-muted">{o.note}</p>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-10 lg:sticky lg:top-24 lg:mt-0">
          <Summary t={t}>
            <ul className="mt-5 space-y-1 border-t border-line pt-4 text-[13px] text-muted">
              {t.lines.map((l) => (
                <li key={l.id + l.size} className="flex justify-between gap-3">
                  <span className="truncate">
                    {l.qty} × {l.p.name}
                  </span>
                  <span>{naira(l.p.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <Button type="submit" className="mt-5 h-14 w-full">
              Place order
            </Button>
            {tried && errors.address && <p className="mt-2 text-center text-xs text-sale">Add a delivery address first.</p>}
            <Link href="/bag" className="mt-3 block text-center text-[13px] text-muted hover:text-ink">
              Back to bag
            </Link>
          </Summary>
        </div>
      </form>
    </main>
  );
}

// the chosen address, with what it costs to get there
function AddressCard({ a, q, onClick }) {
  return (
    <button type="button" onClick={onClick} className="mt-4 flex w-full items-start gap-4 rounded-2xl border border-line p-4 text-left transition hover:border-ink">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">
        <LabelIcon label={a.label} size={19} />
      </span>
      <span className="min-w-0 flex-1 text-[15px]">
        <span className="block font-medium">{a.label}</span>
        <span className="block text-muted">
          {a.street}, {areaText(a)}
        </span>
        {a.landmark && <span className="block text-[13px] text-muted">{a.landmark}</span>}
        <span className="mt-1 block text-[13px] text-muted">
          {a.name} · {a.phone}
        </span>
      </span>
      {q && (
        <span className="shrink-0 text-right text-[13px]">
          <span className="block font-medium">{q.fee ? naira(q.fee) : "Free"}</span>
          <span className="block text-muted">{q.km} km</span>
          <span className="block text-muted">{q.eta}</span>
        </span>
      )}
    </button>
  );
}

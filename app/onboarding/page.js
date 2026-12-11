"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import Photo from "@/components/Photo";
import { Button } from "@/components/ui";
import { photos } from "@/lib/photos";
import { CLOTH_ADULT, CLOTH_KIDS, SHOE_ADULT, SHOE_KIDS, SHOP_FOR, STYLES } from "@/lib/sizes";
import { saveAddress, setStore, useHydrated, useStore } from "@/lib/store";
import { AddressForm } from "@/components/AddressSheet";
import { takeReturn } from "@/lib/gate";

const STEPS = ["intro", "shopFor", "styles", "shoe", "size", "address"];
// the photo beside each question on laptops
const SIDE = [photos.collage[3], photos.collage[0], photos.bands.sale, photos.bands.shoes, photos.bands.clothing, photos.collage[1]];

export default function Onboarding() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { account, prefs, addresses } = useStore();
  const [step, setStep] = useState(0);
  const [p, setP] = useState(prefs);

  useEffect(() => {
    if (hydrated && !account) router.replace("/welcome");
  }, [hydrated, account, router]);

  const kids = p.shopFor === "kids";
  const finish = (final = p) => {
    setStore((s) => ({ ...s, prefs: final, onboarded: true }));
    router.replace(takeReturn());
  };
  const next = () => (step < STEPS.length - 1 ? setStep(step + 1) : finish());
  const canNext = { intro: true, shopFor: !!p.shopFor, styles: p.styles.length > 0, shoe: p.shoe != null, size: !!p.size, address: true }[STEPS[step]];

  return (
    <main className="min-h-dvh bg-ink text-white lg:grid lg:grid-cols-2">
      {/* laptops and up: a photo for each question, fixed on the left */}
      <aside className="relative hidden overflow-hidden lg:sticky lg:top-0 lg:block lg:h-dvh">
        <AnimatePresence initial={false}>
          <motion.div key={step} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <Photo photo={SIDE[step]} sizes="50vw" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/40" />
      </aside>

      <div className="flex min-h-dvh flex-col px-6 pt-14 pb-10 sm:px-10 md:px-14 md:pt-16 lg:px-16 short:pt-6 short:pb-6">
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col">
          {/* story-style progress */}
          <div className="flex gap-1.5">
            {STEPS.map((_, i) => (
              <span key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/20">
                <span className="block h-full bg-white transition-[width] duration-500" style={{ width: i <= step ? "100%" : "0%" }} />
              </span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.section
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="flex flex-1 flex-col pt-10 md:pt-14 short:pt-6"
            >
          {STEPS[step] === "intro" && (
            <>
              <p className="text-[26px] font-medium leading-[1.2] tracking-tight">
                To personalise your experience and connect you to style, we&apos;ve got a few questions for you.
              </p>
              <div className="mt-8 grid flex-1 auto-rows-[minmax(7rem,1fr)] grid-cols-2 gap-2 md:gap-3">
                {photos.collage.map((photo, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                    className={`relative overflow-hidden rounded-2xl ${i === 0 ? "row-span-2" : ""}`}
                  >
                    <Photo photo={photo} sizes="(max-width: 1024px) 50vw, 200px" />
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {STEPS[step] === "shopFor" && (
            <>
              <h1 className="text-[28px] font-semibold tracking-tight md:text-4xl">Who are you shopping for?</h1>
              <div className="mt-8 space-y-3">
                {SHOP_FOR.map((o) => {
                  const on = p.shopFor === o.id;
                  return (
                    <button
                      key={o.id}
                      onClick={() => setP({ ...p, shopFor: o.id, shoe: null, size: null })}
                      aria-pressed={on}
                      className={`flex h-16 w-full items-center justify-between rounded-2xl px-5 text-left text-lg transition ${on ? "bg-white text-ink" : "bg-white/[0.07] hover:bg-white/[0.12]"}`}
                    >
                      {o.label}
                      {on && <Check size={20} />}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {STEPS[step] === "styles" && (
            <>
              <h1 className="text-[28px] font-semibold tracking-tight md:text-4xl">What&apos;s your style?</h1>
              <p className="mt-2 text-sm text-white/50">Pick as many as you like.</p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {STYLES.map((s) => {
                  const on = p.styles.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() => setP({ ...p, styles: on ? p.styles.filter((x) => x !== s) : [...p.styles, s] })}
                      aria-pressed={on}
                      className={`h-11 rounded-full px-5 text-[15px] transition ${on ? "bg-white text-ink" : "border border-white/25 hover:border-white/60"}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {STEPS[step] === "shoe" && (
            <>
              <h1 className="text-[28px] font-semibold tracking-tight md:text-4xl">What&apos;s your shoe size?</h1>
              <div className="mt-8 grid grid-cols-4 gap-2 md:grid-cols-5">
                {(kids ? SHOE_KIDS : SHOE_ADULT).map((s) => {
                  const id = `${s.kids ? "K" : ""}${s.uk}`;
                  const on = p.shoe === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setP({ ...p, shoe: id })}
                      aria-pressed={on}
                      className={`flex h-14 flex-col items-center justify-center rounded-xl text-[13px] transition ${on ? "bg-white text-ink" : "bg-white/[0.07] hover:bg-white/[0.12]"}`}
                    >
                      <span className="font-medium">UK {s.kids ? `${s.uk}K` : s.uk}</span>
                      <span className={`text-[11px] ${on ? "text-ink/60" : "text-white/40"}`}>EU {s.eu}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {STEPS[step] === "size" && (
            <>
              <h1 className="text-[28px] font-semibold tracking-tight md:text-4xl">And your clothing size?</h1>
              <div className="mt-8 grid grid-cols-3 gap-2">
                {(kids ? CLOTH_KIDS : CLOTH_ADULT).map((s) => {
                  const on = p.size === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setP({ ...p, size: s })}
                      aria-pressed={on}
                      className={`h-14 rounded-xl text-[15px] font-medium transition ${on ? "bg-white text-ink" : "bg-white/[0.07] hover:bg-white/[0.12]"}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {STEPS[step] === "address" && (
            <>
              <h1 className="text-[28px] font-semibold tracking-tight md:text-4xl">Where should we deliver?</h1>
              <p className="mt-2 text-sm text-white/50">
                {addresses.length ? "You already have an address saved. Add another, or skip." : "Save an address now and checkout is one tap. You can change it any time from “Deliver to” at the top."}
              </p>
              <AddressForm
                dark
                initial={{ name: account?.name || "" }}
                saveLabel="Save and finish"
                onSave={(a) => {
                  saveAddress(a);
                  finish();
                }}
              />
            </>
          )}

          <div className="mt-auto flex items-center gap-3 pt-8">
            <button onClick={() => (step === 0 ? finish() : next())} className="h-12 px-4 text-sm text-white/60 hover:text-white">
              {step === 0 ? "Skip for now" : "Skip"}
            </button>
            {STEPS[step] !== "address" && <Button variant="light" onClick={next} disabled={!canNext} className="flex-1">
              {step === 0 ? "Get started" : "Next"}
            </Button>}
          </div>
            </motion.section>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

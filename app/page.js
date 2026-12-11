"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import Wordmark from "@/components/Wordmark";
import { useHydrated } from "@/lib/store";

// Splash: the wordmark on white, then a line on black, then into the store.
export default function Splash() {
  const router = useRouter();
  const hydrated = useHydrated();
  const [stage, setStage] = useState(0);
  const next = "/home"; // everyone lands in the store; joining happens when they need it

  useEffect(() => {
    if (!hydrated) return;
    router.prefetch(next);
    const a = setTimeout(() => setStage(1), 1300);
    const b = setTimeout(() => router.replace(next), 2700);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [hydrated, next, router]);

  return (
    <button
      type="button"
      onClick={() => router.replace(next)}
      aria-label="Skip intro"
      className={`flex min-h-dvh w-full items-center justify-center transition-colors duration-500 ${stage ? "bg-ink" : "bg-white"}`}
    >
      <AnimatePresence mode="wait">
        {stage === 0 ? (
          <motion.div key="mark" initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
            <Wordmark className="text-7xl text-ink md:text-9xl" />
          </motion.div>
        ) : (
          <motion.p
            key="line"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="px-10 text-center font-serif text-4xl italic leading-tight text-white md:text-6xl lg:text-7xl"
          >
            Everything you wear.
          </motion.p>
        )}
      </AnimatePresence>
    </button>
  );
}

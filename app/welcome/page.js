"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { motion } from "motion/react";
import Wordmark from "@/components/Wordmark";
import Photo from "@/components/Photo";
import { Button } from "@/components/ui";
import { photos } from "@/lib/photos";
import { setStore, useStore } from "@/lib/store";
import { REASONS } from "@/lib/gate";

const rise = (d) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } });

// Tall screens (phones, tablets upright): the photo fills the screen, text on top.
// Wide screens (laptops, tablets and phones sideways): text on the left, photo on the right.
export default function Welcome() {
  const router = useRouter();
  const { gate, returnTo } = useStore();
  const keepBrowsing = () => {
    const to = returnTo && returnTo !== "/checkout" ? returnTo : returnTo === "/checkout" ? "/bag" : "/home";
    setStore({ gate: null, returnTo: null });
    router.push(to);
  };
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-ink text-white wide:grid wide:grid-cols-[1fr_minmax(0,46%)]">
      <div className="absolute inset-0 overflow-hidden wide:relative wide:order-2 wide:min-h-dvh">
        <div className="absolute inset-0 animate-kenburns">
          <Photo photo={photos.welcome} priority sizes="(min-aspect-ratio: 5/4) 46vw, 100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 wide:bg-gradient-to-r wide:from-ink wide:via-transparent wide:to-transparent" />
      </div>

      <div className="relative flex flex-1 flex-col px-6 pt-14 pb-10 sm:px-10 md:px-14 md:pt-16 md:pb-14 wide:order-1 wide:min-h-dvh lg:px-20 short:pt-6 short:pb-6">
        <motion.div {...rise(0.1)} className="flex items-center justify-between gap-6">
          <Wordmark className="text-3xl md:text-4xl" />
          <div className="flex items-center gap-5">
            <span className="hidden text-[11px] uppercase tracking-[0.2em] text-white/50 wide:block">Concept store · Portfolio project by Bacay</span>
            <button type="button" onClick={keepBrowsing} className="flex h-10 items-center gap-1.5 rounded-full bg-white/10 pl-3 pr-4 text-sm backdrop-blur transition hover:bg-white/20">
              <X size={16} /> Keep browsing
            </button>
          </div>
        </motion.div>

        <div className="mt-auto max-w-xl pt-10 short:pt-4">
          <motion.p {...rise(0.25)} className="max-w-[17rem] text-[26px] font-medium leading-[1.15] tracking-tight sm:max-w-md sm:text-4xl lg:max-w-xl lg:text-5xl xl:text-6xl short:text-2xl">
            Fits, drops and the stories behind them — all in one place.
          </motion.p>
          {gate && REASONS[gate] && (
            <motion.p {...rise(0.32)} className="mt-4 max-w-md text-[15px] text-white/75">
              {REASONS[gate]}
            </motion.p>
          )}
          <motion.div {...rise(0.4)} className="mt-7 flex gap-3 short:mt-4">
            <Button variant="light" href="/signup" className="flex-1 sm:w-44 sm:flex-none">
              Join us
            </Button>
            <Button variant="outlineLight" href="/signin" className="flex-1 sm:w-44 sm:flex-none">
              Sign in
            </Button>
          </motion.div>
          <motion.div {...rise(0.55)} className="mt-5 text-center sm:text-left">
            <Link href="/credits" className="text-xs text-white/50 underline-offset-4 hover:text-white hover:underline">
              Photo credits
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

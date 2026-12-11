"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import Wordmark from "@/components/Wordmark";
import { useHydrated, useStore } from "@/lib/store";

// The dark "Hi, name" moment after joining, then on to the questions.
export default function Hello() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { account } = useStore();

  useEffect(() => {
    if (!hydrated) return;
    if (!account) return router.replace("/welcome");
    const t = setTimeout(() => router.replace("/onboarding"), 3200);
    return () => clearTimeout(t);
  }, [hydrated, account, router]);

  const first = account?.name.split(" ")[0] ?? "";

  return (
    <main className="flex min-h-dvh flex-col bg-ink px-6 pt-14 pb-12 text-white sm:px-10 md:px-14 md:pt-16 md:pb-16 lg:px-20 short:pt-6 short:pb-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <Wordmark className="text-3xl md:text-4xl" />
      </motion.div>
      <div className="mt-auto w-full max-w-2xl pt-10">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-white/60">
          Hi
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }} className="mt-1 text-5xl font-semibold tracking-tight md:text-7xl lg:text-8xl short:text-4xl">
          {first}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.6 }} className="mt-4 max-w-[17rem] text-[15px] leading-relaxed text-white/60 md:max-w-md md:text-lg">
          We&apos;re happy you joined. Give us a minute and we&apos;ll make this feel like yours.
        </motion.p>
        <div className="mt-10 h-0.5 short:mt-5 overflow-hidden rounded-full bg-white/15">
          <motion.div className="h-full bg-white" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 3, ease: "linear" }} />
        </div>
      </div>
    </main>
  );
}

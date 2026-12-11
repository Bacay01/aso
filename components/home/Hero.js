"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { photos } from "@/lib/photos";

const EASE = [0.22, 1, 0.36, 1];
const WORD = "ÀṢỌ".split(""); // Anton has the precomposed letters

const SLIDES = [
  { look: photos.looks[0], lines: ["Dressed from", "cap to shoes"], text: "Clean shapes and everything you wear, from the cap on your head to the shoes on your feet.", href: "/shop/all" },
  { look: photos.looks[1], lines: ["Street ready,", "all day"], text: "Easy vests, soft corduroy and shoes that keep up with the city.", href: "/shop/clothing" },
  { look: photos.looks[2], lines: ["Owambe,", "done right"], text: "Caps, watches and finishing touches for the big day.", href: "/shop/caps" },
];
const TRUST = [
  { Icon: ShieldCheck, label: "Premium quality" },
  { Icon: Truck, label: "Free delivery over ₦100k" },
  { Icon: RotateCcw, label: "Easy returns" },
];
const SIDE = [
  ["Clothing", "/shop/clothing"],
  ["Shoes", "/shop/shoes"],
  ["Watches", "/shop/watches"],
  ["Caps", "/shop/caps"],
];

// The home hero: navy, a giant ÀṢỌ behind the model, three looks to flip through.
export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const lookY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const go = (d) => setI((x) => (x + d + SLIDES.length) % SLIDES.length);
  const s = SLIDES[i];

  // turn the page every 7 seconds, unless they're hovering or the tab is hidden
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      if (!document.hidden) setI((x) => (x + 1) % SLIDES.length);
    }, 7000);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <section
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate h-[calc(100svh-4rem)] max-h-[1000px] min-h-[600px] lg:h-[100svh] overflow-hidden rounded-b-[2.5rem] bg-ink text-white md:rounded-b-[4rem] short:min-h-[520px]"
      aria-roledescription="carousel"
      aria-label="New season looks"
    >
      {/* light behind the model */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_62%,#1d3f86_0%,#0b1d3f_70%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />

      {/* the giant word, behind */}
      <motion.div style={{ y: wordY }} className="pointer-events-none absolute inset-x-0 top-[17%] flex justify-center md:top-[16%] lg:top-[19%]" aria-hidden>
        <p className="flex font-display text-[44vw] leading-[0.8] tracking-[-0.01em] md:text-[38vw] lg:text-[26vw] xl:text-[min(26vw,28rem)]">
          {WORD.map((ch, k) => (
            <span key={k} className="-my-[0.26em] inline-block overflow-hidden">
              <motion.span
                className="inline-block bg-gradient-to-b from-white via-white to-sky/70 bg-clip-text px-[0.01em] pb-[0.22em] pt-[0.3em] text-transparent"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.15 + k * 0.1, ease: EASE }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </p>
      </motion.div>

      {/* the model, in front */}
      <motion.div style={{ y: lookY }} className="absolute inset-x-0 bottom-0 top-[18%] md:top-[14%] lg:top-[12%]">
        <AnimatePresence initial={true}>
          <motion.div
            key={i}
            className="absolute inset-0 flex items-end justify-center lg:justify-center lg:pl-[6%]"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.5 } }}
            transition={{ duration: 1, delay: 0.35, ease: EASE }}
          >
            <div className="relative h-full" style={{ aspectRatio: `${s.look.w} / ${s.look.h}` }}>
              <div className="absolute inset-x-[8%] bottom-0 h-8 translate-y-1/2 rounded-[100%] bg-black/45 blur-xl" />
              <Image src={s.look.src} alt={s.look.alt} fill priority sizes="(min-width: 1024px) 34vw, 70vw" className="object-contain object-bottom" />
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* phones & tablets: shade under the text */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-ink via-ink/70 to-transparent lg:hidden" />

      {/* left: the words */}
      <div className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-10 md:pb-14 lg:inset-y-0 lg:right-auto lg:flex lg:w-[42%] lg:flex-col lg:justify-end lg:px-12 lg:pb-32 xl:px-16 short:pb-6">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-sky">
          <span className="h-px w-8 bg-sky" /> New season
        </motion.p>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.7, delay: i === 0 ? 0.8 : 0.1, ease: EASE }}>
            <h1 className="mt-4 font-wide text-[2.1rem] leading-[0.95] sm:text-5xl lg:text-5xl xl:text-[3.6rem] short:text-2xl">
              {s.lines[0]}
              <br />
              {s.lines[1]}
            </h1>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75 short:hidden">{s.text}</p>
          </motion.div>
        </AnimatePresence>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7, ease: EASE }} className="mt-7 flex items-center gap-4 short:mt-4">
          <Link href={s.href} className="group inline-flex h-12 items-center gap-2 rounded-full bg-white pl-6 pr-5 text-sm font-semibold uppercase tracking-wide text-ink transition hover:bg-sky">
            Shop now <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </Link>
          {/* phone arrows */}
          <div className="flex gap-2 lg:hidden">
            <Arrow dir={-1} onClick={() => go(-1)} />
            <Arrow dir={1} onClick={() => go(1)} />
          </div>
        </motion.div>
      </div>

      {/* trust row (laptops) */}
      <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} className="absolute bottom-10 left-12 hidden items-center gap-6 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70 lg:flex xl:left-16">
        {TRUST.map(({ Icon, label }, k) => (
          <li key={label} className={`flex items-center gap-2 ${k ? "border-l border-white/20 pl-6" : ""}`}>
            <Icon size={16} strokeWidth={1.75} /> {label}
          </li>
        ))}
      </motion.ul>

      {/* right: category list, looks and arrows (laptops) */}
      <motion.nav initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.8, ease: EASE }} aria-label="Shop" className="absolute right-12 top-28 hidden text-right text-[11px] font-semibold uppercase leading-6 tracking-[0.2em] text-white/70 lg:block xl:right-16">
        {SIDE.map(([label, href]) => (
          <Link key={href} href={href} className="block transition hover:text-white">
            {label}
          </Link>
        ))}
        <span className="mt-2 ml-auto block h-px w-6 bg-sky" />
      </motion.nav>

      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.9, ease: EASE }} className="absolute bottom-24 right-12 hidden flex-col items-center gap-3 lg:flex xl:right-16">
        {SLIDES.map((sl, k) => (
          <button
            key={k}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Look ${k + 1}`}
            aria-current={k === i}
            className={`relative h-28 w-24 overflow-hidden rounded-2xl border bg-navy-2 transition duration-500 xl:h-32 xl:w-28 ${k === i ? "scale-105 border-white" : "border-white/25 opacity-60 hover:opacity-100"}`}
          >
            <Image src={sl.look.src} alt="" fill sizes="112px" className="object-cover object-top" />
            {k === i && !paused && <motion.span key={`bar${i}`} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 7, ease: "linear" }} />}
          </button>
        ))}
        <div className="mt-2 flex gap-2">
          <Arrow dir={-1} onClick={() => go(-1)} />
          <Arrow dir={1} onClick={() => go(1)} />
        </div>
      </motion.div>

      <p className="sr-only" aria-live="polite">
        Look {i + 1} of {SLIDES.length}: {s.lines.join(" ")}
      </p>
    </section>
  );
}

function Arrow({ dir, onClick }) {
  const Icon = dir < 0 ? ArrowLeft : ArrowRight;
  return (
    <button type="button" onClick={onClick} aria-label={dir < 0 ? "Previous look" : "Next look"} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white hover:text-ink">
      <Icon size={18} />
    </button>
  );
}

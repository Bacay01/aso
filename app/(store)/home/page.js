"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, RotateCcw, ShieldCheck, Truck, Wallet } from "lucide-react";
import Hero from "@/components/home/Hero";
import Reveal from "@/components/home/Reveal";
import ShopCard from "@/components/home/ShopCard";
import Photo from "@/components/Photo";
import { photos } from "@/lib/photos";
import { CATEGORIES, PRODUCTS } from "@/lib/products";

const BLURB = { clothing: "Tees, layers & trousers", shoes: "Step in style", watches: "Time, beautifully", caps: "Finish the look" };
const BEST = PRODUCTS.filter((p) => p.tag === "Bestseller");
const NEW = PRODUCTS.filter((p) => p.tag === "New");

function SectionHead({ kicker, solid, outline, href, linkText, note }) {
  return (
    <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
          {kicker} <span className="h-px w-8 bg-muted/60" />
        </p>
        <h2 className="mt-3 font-wide text-[2rem] leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
          {solid}
          {outline && (
            <>
              <br />
              <span className="text-outline">{outline}</span>
            </>
          )}
        </h2>
      </div>
      <div className="md:max-w-xs md:text-right">
        {note && <p className="text-[15px] text-muted">{note}</p>}
        {href && (
          <Link href={href} className="group mt-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-ink">
            {linkText} <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </Reveal>
  );
}

// Home: the navy hero, a slow ticker, shop by category, best sellers, the sale edit, new in.
export default function Home() {
  return (
    <main>
      <Hero />
      <div className="mx-auto max-w-[90rem]">

      {/* slow ticker */}
      <div className="overflow-hidden border-b border-line py-5" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-wide text-sm text-ink/80 md:text-base">
          {[0, 1].map((r) => (
            <div key={r} className="flex gap-10">
              {["Clothing", "Shoes", "Watches", "Caps", "Owambe ready", "New season", "Free delivery over ₦100k", "Easy returns"].map((w) => (
                <span key={w} className="flex items-center gap-10">
                  {w} <span className="h-1.5 w-1.5 rounded-full bg-sale" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* shop by category */}
      <section className="px-5 pt-16 sm:px-8 md:pt-24">
        <SectionHead kicker="Explore" solid="Shop by" outline="category" note="Designed for everyone. Quality, comfort and style, all in one place." href="/shop/all" linkText="View all collections" />
        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:gap-4 lg:grid-cols-4">
          {CATEGORIES.map((c, k) => (
            <Reveal key={c.id} delay={k * 0.08}>
              <Link href={`/shop/${c.id}`} className="group relative block h-56 overflow-hidden rounded-3xl bg-ink sm:h-72 lg:h-[26rem]">
                <Photo photo={c.band} sizes="(min-width: 1024px) 25vw, 50vw" className="transition duration-[1200ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white md:p-6">
                  <div>
                    <p className="font-wide text-lg leading-none sm:text-xl md:text-2xl">{c.short || c.label}</p>
                    <p className="mt-1.5 text-[13px] text-white/75">{BLURB[c.id]}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* best sellers */}
      <section className="px-5 pt-16 sm:px-8 md:pt-24">
        <SectionHead kicker="Loved by many" solid="Best sellers" href="/shop/all" linkText="View all" />
        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-4">
          {BEST.map((p, k) => (
            <Reveal key={p.id} delay={k * 0.08}>
              <ShopCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* the sale edit */}
      <section className="px-5 pt-16 sm:px-8 md:pt-24">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink text-white md:rounded-[2.5rem]">
          <div className="grid lg:grid-cols-[1.25fr_1fr]">
            <div className="relative min-h-[420px] overflow-hidden md:min-h-[480px]">
              <Photo photo={photos.bands.sale} sizes="(min-width: 1024px) 60vw, 100vw" className="animate-kenburns" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10 lg:to-ink" />
              <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-12">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky">Limited time</p>
                <p className="mt-3 font-serif text-5xl italic leading-[0.95] md:text-7xl">The sale edit.</p>
                <p className="mt-3 max-w-sm text-[15px] text-white/75">Up to 25% off hoodies, runners, smartwatches and more.</p>
                <Link href="/shop/sale" className="group mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white pl-6 pr-5 text-sm font-semibold uppercase tracking-wide text-ink transition hover:bg-sky">
                  Shop the sale <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-1">
              {[
                [Truck, "Free delivery", "On orders over ₦100,000"],
                [RotateCcw, "Easy returns", "14 days to change your mind"],
                [Wallet, "Pay on delivery", "Cash or transfer at your door"],
                [ShieldCheck, "Quality checked", "Every piece, before it ships"],
              ].map(([Icon, t, d], k) => (
                <li key={t} className={`flex flex-col justify-center gap-3 bg-ink p-6 md:p-8 ${k === 3 ? "lg:hidden" : ""}`}>
                  <Icon size={26} strokeWidth={1.5} className="text-sky" />
                  <div>
                    <p className="font-wide text-sm">{t}</p>
                    <p className="mt-1 text-[13px] text-white/60">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* new in */}
      <section className="px-5 pt-16 sm:px-8 md:pt-24">
        <SectionHead kicker="Just landed" solid="New this week" href="/shop/all" linkText="Shop new in" />
        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-4">
          {NEW.slice(0, 4).map((p, k) => (
            <Reveal key={p.id} delay={k * 0.08}>
              <ShopCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* fit room teaser */}
      <section className="px-5 pt-16 sm:px-8 md:pt-24">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-white md:rounded-[2.5rem] md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-10 -top-24 font-display text-[16rem] leading-none text-white/[0.04] md:text-[22rem]" aria-hidden>
            FIT
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky">New · Try-on</p>
          <p className="mt-4 max-w-xl font-wide text-3xl leading-[0.95] md:text-5xl">The Fit Room</p>
          <p className="mt-4 max-w-md text-[15px] text-white/65">Put a whole outfit together on our model: any top, jacket, trousers, shoes, watch and cap. See the colours side by side before you buy.</p>
          <Link href="/fit-room" className="group mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white pl-6 pr-5 text-sm font-semibold uppercase tracking-wide text-ink transition hover:bg-sky">
            Try it on <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
      </div>
    </main>
  );
}

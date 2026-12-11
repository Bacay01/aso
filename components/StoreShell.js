"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, Search, ShoppingBag, User } from "lucide-react";
import Wordmark from "./Wordmark";
import AddressSheet from "./AddressSheet";
import DeliverTo from "./DeliverTo";
import { useStore } from "@/lib/store";
import { BRAND } from "@/lib/brand";

const TABS = [
  { href: "/home", label: "Home", Icon: Home },
  { href: "/shop/all", label: "Shop", Icon: Search, match: "/shop" },
  { href: "/favourites", label: "Favourites", Icon: Heart },
  { href: "/bag", label: "Bag", Icon: ShoppingBag },
  { href: "/profile", label: "Profile", Icon: User },
];
const NAV = [
  { href: "/shop/all", label: "New & Featured" },
  { href: "/shop/clothing", label: "Clothing" },
  { href: "/shop/shoes", label: "Shoes" },
  { href: "/shop/watches", label: "Watches" },
  { href: "/shop/caps", label: "Caps" },
  { href: "/shop/sale", label: "Sale" },
  { href: "/fit-room", label: "Fit Room" },
];
const FOOT = [
  ["Shop", [["New & Featured", "/shop/all"], ["Clothing", "/shop/clothing"], ["Shoes", "/shop/shoes"], ["Watches", "/shop/watches"], ["Caps", "/shop/caps"], ["Sale", "/shop/sale"]]],
  ["You", [["Fit Room", "/fit-room"], ["Bag", "/bag"], ["Favourites", "/favourites"], ["Profile & orders", "/profile"], ["Join us", "/signup"]]],
  ["About", [["Photo credits", "/credits"]]],
];

function BagCount({ className = "" }) {
  const { bag } = useStore();
  const n = bag.reduce((a, b) => a + b.qty, 0);
  if (!n) return null;
  return <span className={`absolute flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${className}`}>{n}</span>;
}

// The store's frame. On the home page the bar floats see-through over the navy hero and turns
// white once you scroll; everywhere else it's white. Phones and tablets get the app's tab bar.
export default function StoreShell({ children }) {
  const path = usePathname();
  const home = path === "/home";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const clear = home && !scrolled;
  const tab = (t) => path.startsWith(t.match || t.href);

  return (
    <div className="min-h-dvh bg-white pb-20 text-ink lg:pb-0">
      <header
        className={`${home ? "fixed" : "sticky"} inset-x-0 top-0 z-40 transition-colors duration-500 ${clear ? "bg-transparent text-white" : "border-b border-line/70 bg-white/90 text-ink backdrop-blur"}`}
      >
        <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-2 px-5 sm:gap-4 xl:gap-6 sm:px-8 lg:h-20 lg:px-12 xl:px-16">
          <Link href="/home" aria-label={`${BRAND} home`} className="leading-none">
            <Wordmark className="text-[26px]" />
            <span className={`mt-0.5 hidden whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.34em] sm:block ${clear ? "text-white/60" : "text-muted"}`}>Everything you wear</span>
          </Link>
          <nav className="mx-auto hidden gap-6 text-[14px] font-medium lg:flex xl:gap-8">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition after:duration-300 ${path === n.href ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <DeliverTo clear={clear} className="ml-auto lg:ml-0" />
          <div className="flex items-center gap-1">
            {TABS.slice(2).map(({ href, label, Icon }) => (
              <Link key={href} href={href} aria-label={label} className={`relative h-10 w-10 items-center justify-center rounded-full transition ${clear ? "hover:bg-white/10" : "hover:bg-mist"} ${href === "/bag" ? "flex" : "hidden lg:flex"}`}>
                <Icon size={21} strokeWidth={1.75} />
                {href === "/bag" && <BagCount className={`right-0.5 top-0.5 ${clear ? "bg-white text-ink" : "bg-ink text-white"}`} />}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <div className={home ? "" : "mx-auto max-w-[90rem]"}>{children}</div>
      <AddressSheet />

      <footer className="mt-20 bg-ink text-white md:mt-28">
        <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-14 sm:px-8 md:pt-20 lg:px-12 xl:px-16">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <Wordmark className="text-5xl" />
              <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/60">Everything you wear, from the cap on your head to the shoes on your feet.</p>
            </div>
            {FOOT.map(([title, links]) => (
              <div key={title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sky">{title}</p>
                <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
                  {links.map(([l, h]) => (
                    <li key={h}>
                      <Link href={h} className="transition hover:text-white">
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] text-white/45 sm:flex-row sm:justify-between">
            <p>{BRAND} is a made-up concept store, a portfolio project by Bacay. No real orders or payments.</p>
            <p>Photos from Pexels &amp; Unsplash</p>
          </div>
        </div>
      </footer>

      {/* phone & tablet tab bar, like the app */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <div className="mx-auto grid h-16 max-w-xl grid-cols-5">
          {TABS.map((t) => (
            <Link key={t.href} href={t.href} className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium ${tab(t) ? "text-ink" : "text-muted"}`}>
              <span className="relative">
                <t.Icon size={22} strokeWidth={tab(t) ? 2.25 : 1.75} />
                {t.href === "/bag" && <BagCount className="-right-2 -top-1.5 bg-ink text-white" />}
              </span>
              {t.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

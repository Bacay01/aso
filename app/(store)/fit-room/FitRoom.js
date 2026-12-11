"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, ShoppingBag, X } from "lucide-react";
import { PRODUCTS, byId, naira } from "@/lib/products";
import { addToBag, useStore } from "@/lib/store";
import { IN_CUT, MODEL, ROOM, SLOT_OF, STACK, SWATCH, TABS } from "@/lib/fitroom/looks";

const EASE = [0.22, 1, 0.36, 1];
const BY_TAB = Object.fromEntries(TABS.map((t) => [t.id, PRODUCTS.filter((p) => SLOT_OF[p.id] === t.id)]));

// where each card sits around the model: s = steps away from the focused card
// (0 = right beside her, 1 = further right, last = left beside her, …)
function place(s, n, wide) {
  const left = n - s; // 1 = just left of her
  const spot =
    s === 0 ? "r1" : s === 1 && (n > 2 || !wide) ? "r2" : left === 1 ? "l1" : left === 2 && n > 3 ? "l2" : "off";
  // laptops: cards arc around her; phones: a row along the bottom, the focused one in the middle
  const P = wide
    ? {
        r1: { x: 19, scale: 1, blur: 0, opacity: 1, z: 30 },
        r2: { x: 33, scale: 0.78, blur: 1.5, opacity: 0.9, z: 20 },
        l1: { x: -20, scale: 0.84, blur: 1, opacity: 0.92, z: 25 },
        l2: { x: -34, scale: 0.7, blur: 2.5, opacity: 0.75, z: 15 },
        off: { x: 44, scale: 0.6, blur: 4, opacity: 0, z: 5 },
      }
    : {
        r1: { x: 0, scale: 1, blur: 0, opacity: 1, z: 30 },
        r2: { x: 34, scale: 0.8, blur: 1, opacity: 0.9, z: 20 },
        l1: { x: -34, scale: 0.8, blur: 1, opacity: 0.9, z: 20 },
        l2: { x: -60, scale: 0.6, blur: 3, opacity: 0, z: 10 },
        off: { x: 60, scale: 0.6, blur: 3, opacity: 0, z: 5 },
      };
  return P[spot];
}

function useWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

export default function FitRoom() {
  const params = useSearchParams();
  const { prefs } = useStore();
  const wide = useWide();
  const first = params.get("wear");
  const [tab, setTab] = useState(first && SLOT_OF[first] ? SLOT_OF[first] : "top");
  const items = BY_TAB[tab];
  const [focus, setFocus] = useState(() => {
    const i = first ? BY_TAB[SLOT_OF[first]]?.findIndex((p) => p.id === first) : 0;
    return Math.max(0, i ?? 0);
  });
  // the outfit on the model: one product per slot (top, bottom, shoes, watch, cap)
  const [outfit, setOutfit] = useState(() => (first && SLOT_OF[first] ? { [SLOT_OF[first]]: first } : {}));
  const [picked, setPicked] = useState(first && SLOT_OF[first] ? first : null); // the piece shown in the bar
  const [size, setSize] = useState({});
  const [added, setAdded] = useState(false);

  const n = items.length;
  const current = items[focus % n];
  const shown = picked ? byId(picked) : current;
  const worn = STACK.map((slot) => outfit[slot]).filter(Boolean);
  const isOn = (id) => outfit[SLOT_OF[id]] === id;

  const go = (d) => setFocus((f) => (f + d + n) % n);
  const pickTab = (id) => {
    setTab(id);
    setFocus(0);
  };
  // try a piece on (or take it off if she's already wearing it); other slots stay as they are
  const tryOn = (p) => {
    const slot = SLOT_OF[p.id];
    setOutfit((o) => ({ ...o, [slot]: o[slot] === p.id ? undefined : p.id }));
    setPicked(p.id);
  };
  const takeOff = (id) => setOutfit((o) => ({ ...o, [SLOT_OF[id]]: undefined }));
  const total = worn.reduce((t, id) => t + byId(id).price, 0);
  const [addedAll, setAddedAll] = useState(false);
  // the outfit as it was once the last fade finished (the cut-out's holes follow this, so the
  // big FIT never flashes through her while a new piece fades in)
  const [settled, setSettled] = useState(outfit);
  useEffect(() => {
    const t = setTimeout(() => setSettled(outfit), 650);
    return () => clearTimeout(t);
  }, [outfit]);

  const savedSize = (p) => (p.sizes.length === 1 ? p.sizes[0] : p.cat === "clothing" && p.sizes.includes(prefs.size) ? prefs.size : p.cat === "shoes" && p.sizes.includes(String(prefs.shoe)) ? String(prefs.shoe) : "");
  const sizeOf = (p) => size[p.id] ?? savedSize(p);
  const add = () => {
    if (!sizeOf(shown)) return;
    addToBag(shown.id, sizeOf(shown));
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  // add the whole outfit; anything still missing a size is opened in the bar to pick one
  const addAll = () => {
    const need = worn.find((id) => !sizeOf(byId(id)));
    if (need) return setPicked(need);
    worn.forEach((id) => addToBag(id, sizeOf(byId(id))));
    setAddedAll(true);
    setTimeout(() => setAddedAll(false), 2400);
  };

  // keyboard: ← → move the carousel, Enter tries the focused piece on
  useEffect(() => {
    const k = (e) => {
      if (e.target.closest?.("select, input, textarea")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const roomStyle = useMemo(
    () =>
      ROOM
        ? { backgroundImage: `url(${ROOM})`, backgroundSize: "cover", backgroundPosition: "center 60%" }
        : { background: "radial-gradient(ellipse 60% 70% at 50% 45%, #e9e9eb 0%, #e3e4e6 50%, #d7d8db 100%)" },
    [],
  );

  return (
    <main className="-mb-20 bg-[#e3e4e6] text-ink md:-mb-28">
      {/* the studio */}
      <section className="relative h-[72svh] min-h-[520px] overflow-clip lg:h-[calc(100dvh-5rem)] lg:min-h-[640px]" style={roomStyle}>
        {!ROOM && (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {/* soft window light */}
            <div className="absolute -left-[4%] top-[6%] h-[70%] w-[10%] bg-white/60 blur-3xl" />
            <div className="absolute -right-[4%] top-[20%] h-[50%] w-[8%] bg-white/40 blur-3xl" />
          </div>
        )}

        {/* the model: base photo (floor and shadow included), faded into the studio at its edges,
            with each piece of the outfit stacked on her as its own layer */}
        <ModelBox>
          <div className="absolute inset-0" style={EDGE_FADE}>
            <Image src={MODEL.photo} alt={worn.length ? `Model wearing ${worn.map((id) => byId(id).name).join(", ")}` : "Model"} fill priority sizes="(min-width: 1024px) 50vw, 90vw" className="object-contain object-bottom" />
            {STACK.map((slot) => (
              <Fragment key={slot}>
                {slot === "bottom" && !outfit.bottom && <Layers src={MODEL.hem} />}
                <Under slot={slot} outer={outfit.outer}>
                  <Layers src={outfit[slot] ? MODEL.layer(outfit[slot]) : null} />
                </Under>
              </Fragment>
            ))}
          </div>
        </ModelBox>

        {/* FIT, behind her */}
        <motion.p
          aria-hidden
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="pointer-events-none absolute inset-x-0 top-[17%] select-none text-center font-display text-[40vw] leading-[0.8] text-white lg:top-[12%] lg:text-[20vw]"
        >
          FIT
        </motion.p>

        {/* …and her again, cut out, so the word sits behind her */}
        <ModelBox>
          {/* her cut-out, with holes where the outfit layers replace her (a hoodie is wider than her top, a tee shows her arms) */}
          <div className="absolute inset-0" style={holes(IN_CUT.map((slot) => outfit[slot] && settled[slot]).filter(Boolean))}>
            <Image src={MODEL.cut} alt="" fill sizes="(min-width: 1024px) 50vw, 90vw" className="object-contain object-bottom" />
          </div>
          {IN_CUT.map((slot) => (
            <Under key={slot} slot={slot} outer={outfit.outer}>
              <Layers src={outfit[slot] ? MODEL.layerCut(outfit[slot]) : null} />
            </Under>
          ))}
        </ModelBox>

        {/* tabs */}
        <nav aria-label="Sections" className="absolute left-1/2 top-4 z-40 -translate-x-1/2 lg:top-6">
          <div className="flex gap-1 rounded-full border border-white/60 bg-white/45 p-1 shadow-[0_8px_30px_-12px_rgba(11,29,63,0.35)] backdrop-blur-xl">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => pickTab(t.id)}
                aria-pressed={tab === t.id}
                className={`h-9 rounded-full px-3 text-[12px] font-medium transition sm:px-4 sm:text-[13px] ${tab === t.id ? "bg-white text-ink shadow-sm" : "text-ink/60 hover:text-ink"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </nav>

        {/* glass product cards around her */}
        <div className="absolute inset-x-0 bottom-[3%] z-30 h-[23%] lg:bottom-auto lg:top-[24%] lg:h-[42%]">
          {items.map((p, idx) => {
            const s = (idx - (focus % n) + n) % n;
            const at = place(s, n, wide);
            const isFocus = s === 0;
            return (
              <motion.div
                key={p.id}
                className="absolute left-1/2 top-0 h-full"
                style={{ zIndex: at.z, aspectRatio: "3 / 4", pointerEvents: at.opacity ? "auto" : "none" }}
                initial={false}
                animate={{ x: `calc(-50% + ${at.x}vw)`, scale: at.scale, opacity: at.opacity, filter: `blur(${at.blur}px)` }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <button
                  type="button"
                  onClick={() => (isFocus ? tryOn(p) : setFocus(idx))}
                  aria-label={isFocus ? `Try on ${p.name}` : `Show ${p.name}`}
                  className={`group flex h-full w-full flex-col rounded-[22px] border p-3 text-left backdrop-blur-xl transition ${isFocus ? "border-white/80 bg-white/40 shadow-[0_20px_50px_-20px_rgba(11,29,63,0.45)]" : "border-white/50 bg-white/25"}`}
                >
                  <div className="relative flex-1">
                    <Image src={p.photo.src} alt="" fill sizes="220px" className="object-contain mix-blend-multiply" />
                  </div>
                  <p className="mt-2 truncate text-[11px] font-semibold text-ink lg:text-[13px]">{p.name}</p>
                  <p className="truncate text-[10px] text-ink/55 lg:text-[11px]">{p.kind}</p>
                </button>
                {isFocus && (
                  <motion.button
                    type="button"
                    onClick={() => tryOn(p)}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.35, duration: 0.4, ease: EASE }}
                    className={`absolute -top-5 left-1/2 flex h-12 w-12 -translate-x-1/2 lg:-left-6 lg:top-1/2 lg:translate-x-0 items-center justify-center rounded-full text-[10px] font-semibold uppercase tracking-wide shadow-lg transition lg:h-14 lg:w-14 lg:-translate-y-1/2 ${isOn(p.id) ? "bg-ink text-white" : "bg-white text-ink hover:scale-105"}`}
                  >
                    {isOn(p.id) ? <Check size={18} /> : "Try on"}
                  </motion.button>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* arrows */}
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous piece" className="absolute left-3 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/45 backdrop-blur-xl transition hover:bg-white lg:left-8">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next piece" className="absolute right-3 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/45 backdrop-blur-xl transition hover:bg-white lg:right-8">
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* the outfit so far (laptops) */}
        <div className="absolute bottom-5 left-6 z-40 hidden w-60 lg:block xl:left-10">
          <Outfit worn={worn} picked={picked} setPicked={setPicked} takeOff={takeOff} clear={() => setOutfit({})} total={total} addAll={addAll} addedAll={addedAll} />
        </div>

        {/* the bar at the bottom (laptops) */}
        <div className="absolute bottom-5 left-1/2 z-40 hidden -translate-x-1/2 lg:block">
          <Bar p={shown} wearing={isOn(shown.id)} sizeOf={sizeOf} setSize={(v) => setSize({ ...size, [shown.id]: v })} add={add} added={added} />
        </div>
        <p className="absolute bottom-3 right-4 z-30 hidden text-[10px] text-ink/45 lg:block">Model and studio are AI-generated images</p>
      </section>

      {/* phones & tablets: the bar under the studio */}
      <div className="space-y-3 px-4 pb-10 pt-4 lg:hidden">
        <Outfit worn={worn} picked={picked} setPicked={setPicked} takeOff={takeOff} clear={() => setOutfit({})} total={total} addAll={addAll} addedAll={addedAll} />
        <Bar p={shown} wearing={isOn(shown.id)} sizeOf={sizeOf} setSize={(v) => setSize({ ...size, [shown.id]: v })} add={add} added={added} />
        <p className="mt-3 text-center text-[11px] text-ink/45">Model and studio are AI-generated images</p>
      </div>
    </main>
  );
}

// the box both model layers sit in: same size and place, so the photo and the cut-out line up exactly
function ModelBox({ children }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[27%] top-[6%] flex justify-center lg:bottom-[10%] lg:top-[3%]">
      <div className="relative h-full" style={{ aspectRatio: `${MODEL.w} / ${MODEL.h}` }}>
        {children}
      </div>
    </div>
  );
}

// the photo's own grey background melts into the studio at the sides and top
const EDGE_FADE = {
  maskImage: "linear-gradient(to right, transparent, #000 24%, #000 76%, transparent), linear-gradient(to bottom, transparent, #000 3%, #000 95%, transparent)",
  WebkitMaskImage: "linear-gradient(to right, transparent, #000 24%, #000 76%, transparent), linear-gradient(to bottom, transparent, #000 3%, #000 95%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};

// a top worn under a jacket is trimmed to her outline in that jacket, so a wider hoodie or its
// hood doesn't poke out round the edges
function Under({ slot, outer, children }) {
  if (slot !== "top" || !outer) return children;
  const img = `url(${MODEL.sil(outer)})`;
  return (
    <div className="absolute inset-0" style={{ maskImage: img, WebkitMaskImage: img, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}>
      {children}
    </div>
  );
}

// a CSS mask that cuts each listed piece's shape out of whatever it's put on
function holes(ids) {
  if (!ids.length) return undefined;
  const img = ids.map((id) => `url(${MODEL.hole(id)})`).join(", ");
  return {
    maskImage: img,
    WebkitMaskImage: img,
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
    maskComposite: "intersect",
    WebkitMaskComposite: "source-in",
  };
}

// fades between pictures when `src` changes (src = null: nothing). The new picture fades in on
// top, and only then does the old one fade away, so the model never goes see-through halfway.
function Layers({ src }) {
  const [list, setList] = useState([{ src, k: 0 }]);
  // a new picture: add it on top (React's "adjust state while rendering" pattern)
  if (list[list.length - 1].src !== src) setList([...list, { src, k: list[list.length - 1].k + 1 }]);
  const top = list[list.length - 1];
  const drop = (k) => setList((l) => l.filter((x) => x.k !== k));
  return list.map((it) => {
    const isTop = it.k === top.k;
    if (isTop && !it.src) return null;
    return (
      <motion.div
        key={it.k}
        className="absolute inset-0"
        initial={it.k === 0 ? false : { opacity: 0 }}
        animate={{ opacity: isTop ? 1 : 0 }}
        transition={isTop ? { duration: 0.6, ease: EASE } : { delay: top.src ? 0.6 : 0, duration: top.src ? 0.25 : 0.5, ease: EASE }}
        onAnimationComplete={() => !isTop && drop(it.k)}
      >
        {it.src && <Image src={it.src} alt="" fill sizes="(min-width: 1024px) 50vw, 90vw" className="object-contain object-bottom" />}
      </motion.div>
    );
  });
}

// the outfit on the model: its colours side by side, each piece (tap to show it in the bar,
// × to take it off) and the total
function Outfit({ worn, picked, setPicked, takeOff, clear, total, addAll, addedAll }) {
  return (
    <div className="rounded-[22px] border border-white/70 bg-white/55 p-3 shadow-[0_20px_50px_-24px_rgba(11,29,63,0.5)] backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">Your fit</p>
        {worn.length > 0 && (
          <button type="button" onClick={clear} className="text-[11px] font-medium text-ink/55 underline-offset-4 hover:text-ink hover:underline">
            Clear
          </button>
        )}
      </div>
      {worn.length === 0 ? (
        <p className="mt-2 text-[12px] leading-snug text-ink/60">Tap “Try on” on a top, a jacket, trousers, shoes, a watch and a cap to put a whole outfit together.</p>
      ) : (
        <>
          {/* the colours together, to check they match */}
          <div className="mt-2 flex h-3 overflow-hidden rounded-full ring-1 ring-black/5" aria-label="Outfit colours">
            {worn.map((id) => (
              <motion.span key={id} layout className="h-full flex-1" style={{ background: SWATCH[id] }} />
            ))}
          </div>
          <ul className="mt-2 flex gap-1.5 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible">
            <AnimatePresence initial={false}>
              {worn.map((id) => {
                const p = byId(id);
                return (
                  <motion.li key={id} layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="shrink-0">
                    <div className={`flex items-center gap-2 rounded-xl p-1 pr-1.5 transition ${picked === id ? "bg-white" : "bg-white/40 hover:bg-white/70"}`}>
                      <button type="button" onClick={() => setPicked(id)} className="flex min-w-0 items-center gap-2 text-left" aria-label={`Show ${p.name}`}>
                        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-white">
                          <Image src={p.photo.src} alt="" fill sizes="32px" className="object-cover" />
                        </span>
                        <span className="min-w-0">
                          <span className="block max-w-28 truncate text-[12px] font-medium lg:max-w-32">{p.name}</span>
                          <span className="block text-[10px] text-ink/55">{naira(p.price)}</span>
                        </span>
                      </button>
                      <button type="button" onClick={() => takeOff(id)} aria-label={`Take off ${p.name}`} className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink/50 transition hover:bg-ink hover:text-white">
                        <X size={13} />
                      </button>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-[12px] text-ink/60">
              Total <span className="font-semibold text-ink">{naira(total)}</span>
            </p>
            <button type="button" onClick={addAll} className="flex h-8 items-center gap-1.5 rounded-full bg-ink px-3 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:bg-navy-2">
              {addedAll ? <Check size={14} /> : <ShoppingBag size={14} />} {addedAll ? "Added" : "Add all"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function Bar({ p, wearing, sizeOf, setSize, add, added }) {
  const s = sizeOf(p);
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[22px] border border-white/70 bg-white/55 p-2.5 pr-3 shadow-[0_20px_50px_-24px_rgba(11,29,63,0.5)] backdrop-blur-xl lg:flex-nowrap">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white">
        <Image src={p.photo.src} alt="" fill sizes="48px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1 lg:w-44 lg:flex-none">
        <p className="truncate text-[13px] font-semibold">{p.name}</p>
        <p className="truncate text-[11px] text-ink/55">{wearing ? "On the model" : p.kind}</p>
      </div>
      <span className="h-4 w-4 shrink-0 rounded-full border border-black/10" style={{ background: SWATCH[p.id] }} aria-label="Colour" />
      {p.sizes.length > 1 ? (
        <div className="flex max-w-full gap-1 overflow-x-auto [scrollbar-width:none]">
          {p.sizes.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setSize(z)}
              aria-pressed={s === z}
              className={`h-8 min-w-8 shrink-0 rounded-full px-2 text-[11px] font-medium transition ${s === z ? "bg-ink text-white" : "bg-white/70 text-ink hover:bg-white"}`}
            >
              {z}
            </button>
          ))}
        </div>
      ) : (
        <span className="text-[11px] text-ink/55">One size</span>
      )}
      <p className="shrink-0 text-[13px] font-semibold">{naira(p.price)}</p>
      <button
        type="button"
        onClick={add}
        disabled={!s}
        className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-[12px] font-semibold uppercase tracking-wide text-white transition hover:bg-navy-2 disabled:opacity-40"
      >
        {added ? <Check size={16} /> : <ShoppingBag size={16} />} {added ? "Added" : s ? "Add to bag" : "Pick a size"}
      </button>
      {added && (
        <Link href="/bag" className="flex shrink-0 items-center gap-1 text-[12px] font-medium underline-offset-4 hover:underline">
          Bag <ArrowRight size={13} />
        </Link>
      )}
    </div>
  );
}

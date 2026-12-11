"use client";

// Delivery addresses, like the food-delivery apps: a sheet that slides up (a centred card on
// laptops) listing saved addresses to deliver to, with a form to add or edit one. The form is
// also used on its own in onboarding and checkout.
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Briefcase, Check, Home, LocateFixed, Loader2, MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import { AREAS, STORE, areaById, deliveryQuote, distanceKm, nearestArea, pointOf, quoteFor } from "@/lib/places";
import { naira } from "@/lib/products";
import { pickAddress, removeAddress, saveAddress, useStore } from "@/lib/store";

// ---- open/close from anywhere -------------------------------------------------------------
let sheet = { open: false, view: "list", edit: null };
const subs = new Set();
const setSheet = (s) => {
  sheet = { ...sheet, ...s };
  subs.forEach((f) => f());
};
const useSheet = () =>
  useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => sheet,
    () => sheet,
  );
// open the sheet: the list if there are saved addresses, otherwise straight to the form
export const openAddresses = (hasSaved = true) => setSheet({ open: true, view: hasSaved ? "list" : "form", edit: null });

export const LABELS = [
  { id: "Home", Icon: Home },
  { id: "Work", Icon: Briefcase },
  { id: "Other", Icon: MapPin },
];
// the icon for an address label (Home, Work, Other)
export function LabelIcon({ label, ...props }) {
  if (label === "Home") return <Home {...props} />;
  if (label === "Work") return <Briefcase {...props} />;
  return <MapPin {...props} />;
}
export const areaText = (a) => {
  const area = areaById(a.area);
  return area ? (area.city === area.name ? area.name : `${area.name}, ${area.city}`) : "";
};

export default function AddressSheet() {
  const s = useSheet();
  const { addresses, addressId, account } = useStore();
  const close = () => setSheet({ open: false });

  useEffect(() => {
    if (!s.open) return;
    const k = (e) => e.key === "Escape" && setSheet({ open: false });
    window.addEventListener("keydown", k);
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = o;
    };
  }, [s.open]);

  return (
    <AnimatePresence>
      {s.open && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center lg:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Close" onClick={close} className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Delivery address"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-ink shadow-2xl sm:p-6 lg:max-w-lg lg:rounded-3xl"
          >
            <span className="mx-auto mb-4 block h-1 w-10 rounded-full bg-line lg:hidden" />
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-medium">{s.view === "list" ? "Deliver to" : s.edit ? "Edit address" : "New address"}</h2>
              <button type="button" onClick={close} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-mist">
                <X size={20} />
              </button>
            </div>
            <p className="mt-1 text-[13px] text-muted">
              We deliver from our store in {STORE.area}. The fee depends on how far you are.
            </p>

            {s.view === "list" ? (
              <div className="mt-5">
                <ul className="space-y-2">
                  {addresses.map((a) => {
                    const on = a.id === addressId;
                    const q = quoteFor(a, 0);
                    return (
                      <li key={a.id}>
                        <div className={`flex items-start gap-3 rounded-2xl border p-3.5 transition ${on ? "border-ink ring-1 ring-ink" : "border-line hover:border-ink/40"}`}>
                          <button type="button" onClick={() => (pickAddress(a.id), close())} className="flex min-w-0 flex-1 items-start gap-3 text-left" aria-pressed={on}>
                            <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${on ? "bg-ink text-white" : "bg-mist"}`}>
                              <LabelIcon label={a.label} size={17} />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-medium">{a.label}</span>
                              <span className="block truncate text-[13px] text-muted">
                                {a.street}, {areaText(a)}
                              </span>
                              {q && (
                                <span className="mt-0.5 block text-[12px] text-muted">
                                  {q.km} km · from {naira(q.fee)} · {q.eta}
                                </span>
                              )}
                            </span>
                          </button>
                          <div className="flex shrink-0 gap-0.5">
                            <button type="button" onClick={() => setSheet({ view: "form", edit: a })} aria-label={`Edit ${a.label} address`} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-mist hover:text-ink">
                              <Pencil size={15} />
                            </button>
                            <button type="button" onClick={() => removeAddress(a.id)} aria-label={`Delete ${a.label} address`} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-mist hover:text-ink">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <button type="button" onClick={() => setSheet({ view: "form", edit: null })} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/30 text-[15px] font-medium transition hover:border-ink">
                  <Plus size={18} /> Add a new address
                </button>
              </div>
            ) : (
              <AddressForm
                key={s.edit?.id || "new"}
                initial={s.edit || { name: account?.name || "" }}
                onSave={(a) => {
                  saveAddress(a);
                  close();
                }}
                onCancel={addresses.length ? () => setSheet({ view: "list", edit: null }) : close}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---- the form ------------------------------------------------------------------------------
const GROUPS = [...new Set(AREAS.map((a) => (a.city === "Ibadan" ? "Ibadan" : "Other cities")))];

export function AddressForm({ initial = {}, onSave, onCancel, saveLabel = "Save address", dark = false, subtotal = 0 }) {
  const [a, setA] = useState({ label: "Home", name: "", phone: "", street: "", landmark: "", area: "", ...initial });
  const [tried, setTried] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState("");
  const set = (k) => (e) => setA((x) => ({ ...x, [k]: e.target.value }));

  const errors = {
    name: a.name.trim().length < 2 ? "Enter the name of who'll receive it" : "",
    phone: !/^\+?[\d\s]{10,15}$/.test(a.phone.trim()) ? "Enter a phone number the rider can call" : "",
    street: a.street.trim().length < 5 ? "Enter the house number and street" : "",
    area: !a.area ? "Pick your area or use your location" : "",
  };
  const point = pointOf(a);
  const q = point ? deliveryQuote(distanceKm(point), subtotal) : null;

  const locate = () => {
    if (!navigator.geolocation) return setLocError("Your browser can't share its location.");
    setLocating(true);
    setLocError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const p = { lat: +pos.coords.latitude.toFixed(5), lng: +pos.coords.longitude.toFixed(5) };
        setA((x) => ({ ...x, ...p, area: nearestArea(p).id }));
        setLocating(false);
      },
      () => {
        setLocError("Couldn't get your location. Pick your area instead.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    onSave({ ...a, name: a.name.trim(), phone: a.phone.trim(), street: a.street.trim(), landmark: a.landmark.trim() });
  };

  const box = dark
    ? "border-white/15 bg-white/[0.07] text-white placeholder:text-white/35 focus:border-white"
    : "border-line bg-white placeholder:text-[#b0b0b0] focus:border-ink";
  const muted = dark ? "text-white/55" : "text-muted";
  const input = (k, label, props = {}) => (
    <label className="block">
      <span className={`text-[13px] ${muted}`}>{label}</span>
      <input value={a[k]} onChange={set(k)} aria-invalid={!!(tried && errors[k])} className={`mt-1.5 h-12 w-full rounded-xl border px-4 text-[15px] outline-none transition ${box} ${tried && errors[k] ? "!border-sale" : ""}`} {...props} />
      {tried && errors[k] && <span className="mt-1 block text-xs text-sale">{errors[k]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="mt-5 space-y-4">
      <div className="flex gap-2">
        {LABELS.map(({ id, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setA((x) => ({ ...x, label: id }))}
            aria-pressed={a.label === id}
            className={`flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] transition ${a.label === id ? (dark ? "bg-white text-ink" : "bg-ink text-white") : dark ? "border border-white/25" : "border border-line hover:border-ink"}`}
          >
            <Icon size={15} /> {id}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={locate}
        className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-medium transition ${dark ? "bg-white/10 hover:bg-white/15" : "bg-mist hover:bg-line"}`}
      >
        {locating ? <Loader2 size={17} className="animate-spin" /> : <LocateFixed size={17} />}
        {locating ? "Finding you…" : a.lat != null ? "Location found · use it again" : "Use my current location"}
      </button>
      {locError && <p className="text-xs text-sale">{locError}</p>}

      <label className="block">
        <span className={`text-[13px] ${muted}`}>Area</span>
        <select
          value={a.area}
          onChange={(e) => setA((x) => ({ ...x, area: e.target.value, lat: undefined, lng: undefined }))}
          aria-invalid={!!(tried && errors.area)}
          className={`mt-1.5 h-12 w-full rounded-xl border px-3 text-[15px] outline-none transition ${box} ${!a.area ? (dark ? "text-white/35" : "text-[#b0b0b0]") : ""} ${tried && errors.area ? "!border-sale" : ""}`}
        >
          <option value="">Pick your area</option>
          {GROUPS.map((g) => (
            <optgroup key={g} label={g}>
              {AREAS.filter((x) => (x.city === "Ibadan" ? "Ibadan" : "Other cities") === g).map((x) => (
                <option key={x.id} value={x.id}>
                  {x.city === "Ibadan" || x.city === x.name ? x.name : `${x.name}, ${x.city}`}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {tried && errors.area && <span className="mt-1 block text-xs text-sale">{errors.area}</span>}
      </label>

      {input("street", "House number and street", { placeholder: "12 Awolowo Avenue", autoComplete: "street-address" })}
      {input("landmark", "Landmark (optional)", { placeholder: "Opposite the filling station" })}
      <div className="grid gap-4 sm:grid-cols-2">
        {input("name", "Receiver's name", { autoComplete: "name" })}
        {input("phone", "Phone number", { type: "tel", placeholder: "0801 234 5678", autoComplete: "tel" })}
      </div>

      {/* what this address costs to deliver to */}
      <AnimatePresence>
        {q && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className={`flex items-center gap-3 rounded-xl p-3 text-[13px] ${dark ? "bg-white/10" : "bg-mist"}`}>
              <MapPin size={18} className="shrink-0" />
              <p>
                <span className="font-medium">{q.km} km</span> from our store
                {a.lat != null && <> (near {areaById(a.area)?.name})</>} · delivery {q.fee ? naira(q.fee) : "free"} · {q.eta}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3 pt-1">
        {onCancel && (
          <button type="button" onClick={onCancel} className={`h-12 rounded-full px-5 text-[14px] ${dark ? "text-white/60 hover:text-white" : "text-muted hover:text-ink"}`}>
            Cancel
          </button>
        )}
        <button type="submit" className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-[14px] font-semibold uppercase tracking-wide transition ${dark ? "bg-white text-ink hover:bg-sky" : "bg-ink text-white hover:bg-navy-2"}`}>
          <Check size={17} /> {saveLabel}
        </button>
      </div>
    </form>
  );
}

"use client";

// A tiny client-side store (no backend in this demo): the account, onboarding answers,
// bag, favourites and orders live in this device's localStorage. Guests can browse and
// fill a bag; an account is only needed to check out, save favourites or see a profile.
import { useSyncExternalStore } from "react";

const KEY = "aso:v1";
export const EMPTY = {
  account: null, // { name, email, password }
  signedIn: false,
  onboarded: false,
  prefs: { shopFor: null, styles: [], shoe: null, size: null },
  bag: [], // { id, size, qty }
  favs: [], // product ids (needs an account)
  orders: [], // { ref, total, count, at, address, delivery, gift, note }
  addresses: [], // { id, label, name, phone, street, landmark, area, lat?, lng? }
  addressId: null, // the address orders go to (picked from the "Deliver to" button)
  returnTo: null, // where to go back to after joining or signing in
};

let state = EMPTY;
let loaded = false;
const listeners = new Set();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved) state = { ...EMPTY, ...saved, prefs: { ...EMPTY.prefs, ...saved.prefs } };
  } catch {}
}

export function setStore(update) {
  load();
  state = typeof update === "function" ? update(state) : { ...state, ...update };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => EMPTY;

export const useStore = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

// true once the browser has read localStorage (so we don't redirect on the server snapshot)
const hydratedSub = () => () => {};
export const useHydrated = () => useSyncExternalStore(hydratedSub, () => true, () => false);

// bag helpers
export const addToBag = (id, size) =>
  setStore((s) => {
    const hit = s.bag.find((b) => b.id === id && b.size === size);
    return { ...s, bag: hit ? s.bag.map((b) => (b === hit ? { ...b, qty: Math.min(b.qty + 1, 9) } : b)) : [...s.bag, { id, size, qty: 1 }] };
  });
export const setQty = (id, size, qty) =>
  setStore((s) => ({ ...s, bag: qty < 1 ? s.bag.filter((b) => !(b.id === id && b.size === size)) : s.bag.map((b) => (b.id === id && b.size === size ? { ...b, qty } : b)) }));
export const toggleFav = (id) => setStore((s) => ({ ...s, favs: s.favs.includes(id) ? s.favs.filter((f) => f !== id) : [...s.favs, id] }));

// delivery addresses (anyone can save these; they stay on this device)
export const saveAddress = (a) =>
  setStore((s) => {
    const id = a.id || "a" + Date.now().toString(36);
    const list = s.addresses.some((x) => x.id === id) ? s.addresses.map((x) => (x.id === id ? { ...a, id } : x)) : [...s.addresses, { ...a, id }];
    return { ...s, addresses: list, addressId: id };
  });
export const removeAddress = (id) =>
  setStore((s) => {
    const list = s.addresses.filter((x) => x.id !== id);
    return { ...s, addresses: list, addressId: s.addressId === id ? list[0]?.id || null : s.addressId };
  });
export const pickAddress = (id) => setStore({ addressId: id });
export const useAddress = () => {
  const { addresses, addressId } = useStore();
  return addresses.find((a) => a.id === addressId) || null;
};

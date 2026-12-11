"use client";

import { useRouter } from "next/navigation";
import { setStore, useStore } from "./store";

// Guests can browse and fill a bag freely. These need an account: checking out, saving
// favourites and the profile. `need(reason, returnTo)` sends a guest to join or sign in,
// remembering where to bring them back to; it returns true when they're already signed in.
export const REASONS = {
  checkout: "Join us or sign in to check out. Your bag is saved.",
  favourites: "Join us or sign in to save favourites.",
  profile: "Join us or sign in to see your profile and orders.",
};

export function useNeedAccount() {
  const router = useRouter();
  const { signedIn } = useStore();
  return (reason, returnTo) => {
    if (signedIn) return true;
    setStore({ returnTo, gate: reason });
    router.push("/welcome");
    return false;
  };
}

// after joining / signing in / onboarding: back to where they were
export function takeReturn(fallback = "/home") {
  let to = fallback;
  setStore((s) => {
    to = s.returnTo || fallback;
    return { ...s, returnTo: null, gate: null };
  });
  return to;
}

"use client";

import { Button } from "./ui";
import { setStore } from "@/lib/store";

// Shown to guests on screens that need an account (favourites, profile).
export default function JoinPrompt({ reason, returnTo, title, text }) {
  const go = () => setStore({ returnTo, gate: reason });
  return (
    <div className="mx-auto mt-14 max-w-sm text-center">
      <p className="text-lg font-medium">{title}</p>
      <p className="mt-2 text-muted">{text}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button href="/signup" onClick={go}>
          Join us
        </Button>
        <Button href="/signin" variant="outlineDark" onClick={go}>
          Sign in
        </Button>
      </div>
    </div>
  );
}

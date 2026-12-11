"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import AuthLayout from "@/components/AuthLayout";
import Field from "@/components/Field";
import { photos } from "@/lib/photos";
import SocialButtons from "@/components/SocialButtons";
import { BackButton, Button } from "@/components/ui";
import { setStore, useStore } from "@/lib/store";
import { BRAND } from "@/lib/brand";
import { takeReturn } from "@/lib/gate";

export default function SignIn() {
  const router = useRouter();
  const { account, onboarded } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    // demo accounts live on this device only
    if (!account || account.email !== email.trim().toLowerCase()) return setError("No account with this email on this device. Join us first.");
    if (account.password !== password) return setError("That password doesn't match.");
    setStore({ signedIn: true });
    router.push(onboarded ? takeReturn() : "/onboarding");
  };

  return (
    <AuthLayout photo={photos.homeHero} line="Good to see you again.">
      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
      <BackButton />
      <h1 className="mt-6 text-[28px] font-semibold tracking-tight md:text-4xl">Welcome back</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">Sign in to pick up where you left off.</p>

      <form onSubmit={submit} noValidate className="mt-7">
        <SocialButtons />
        <div className="space-y-4">
          <Field label="Email address" type="email" value={email} onChange={(v) => { setEmail(v); setError(""); }} placeholder="you@example.com" autoComplete="email" />
          <Field label="Password" type="password" value={password} onChange={(v) => { setPassword(v); setError(""); }} placeholder="Your password" autoComplete="current-password" />
        </div>
        {error && <p role="alert" className="mt-4 rounded-xl bg-[#fdecea] px-4 py-3 text-[13px] text-sale">{error}</p>}
        <Button type="submit" className="mt-7 w-full">
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-muted">
        New to {BRAND}?{" "}
        <Link href="/signup" className="font-medium text-ink">
          Join us
        </Link>
      </p>
      </motion.div>
    </AuthLayout>
  );
}

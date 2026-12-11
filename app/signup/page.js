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
import { setStore } from "@/lib/store";

const EMAIL = /^\S+@\S+\.\S+$/;

export default function SignUp() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));

  const errors = {
    name: f.name.trim().length < 2 ? "Enter your full name" : "",
    email: !EMAIL.test(f.email.trim()) ? "Enter a valid email" : "",
    password: f.password.length < 8 ? "At least 8 characters" : "",
  };
  const ok = !errors.name && !errors.email && !errors.password && agree;

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (!ok) return;
    setStore((s) => ({ ...s, account: { name: f.name.trim(), email: f.email.trim().toLowerCase(), password: f.password }, signedIn: true, onboarded: false }));
    router.push("/hello");
  };

  return (
    <AuthLayout photo={photos.collage[0]} line="Everything you wear, in one place.">
      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
      <BackButton />
      <h1 className="mt-6 text-[28px] font-semibold tracking-tight md:text-4xl">Create your account</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">Your name, email and a password, and you&apos;re in. Your fits, sizes and bag stay with you.</p>

      <form onSubmit={submit} noValidate className="mt-7">
        <SocialButtons />
        <div className="space-y-4">
          <Field label="Full name" value={f.name} onChange={set("name")} placeholder="Your name" autoComplete="name" error={tried && errors.name} />
          <Field label="Email address" type="email" value={f.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" error={tried && errors.email} />
          <Field label="Password" type="password" value={f.password} onChange={set("password")} placeholder="At least 8 characters" autoComplete="new-password" error={tried && errors.password} />
        </div>

        <label className="mt-5 flex items-center gap-3 text-[13px] text-muted">
          <button
            type="button"
            role="switch"
            aria-checked={agree}
            onClick={() => setAgree((a) => !a)}
            className={`relative h-5 w-9 shrink-0 rounded-full transition ${agree ? "bg-ink" : "bg-line"}`}
          >
            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${agree ? "left-[18px]" : "left-0.5"}`} />
          </button>
          <span>
            I agree to the <span className="font-medium text-ink">Terms &amp; Privacy Policy</span>
          </span>
        </label>
        {tried && !agree && <p className="mt-1 text-xs text-sale">Please agree to continue</p>}

        <Button type="submit" className="mt-7 w-full">
          Sign up
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-muted">
        Already have an account?{" "}
        <Link href="/signin" className="font-medium text-ink">
          Sign in
        </Link>
      </p>
      </motion.div>
    </AuthLayout>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

const base = "inline-flex items-center justify-center gap-2 rounded-full px-6 font-medium transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40";
const variants = {
  dark: "bg-ink text-white hover:bg-navy-2",
  light: "bg-white text-ink hover:bg-white/90",
  outlineDark: "border border-line bg-white text-ink hover:border-ink",
  outlineLight: "border border-white/60 text-white hover:border-white",
};

export function Button({ variant = "dark", href, className = "", size = "md", ...props }) {
  const cls = `${base} ${variants[variant]} ${size === "sm" ? "h-10 text-sm" : "h-12"} ${className}`;
  return href ? <Link href={href} className={cls} {...props} /> : <button className={cls} {...props} />;
}

export function BackButton({ dark = false, href }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => (href ? router.push(href) : router.back())}
      aria-label="Back"
      className={`flex h-10 w-10 items-center justify-center rounded-full transition ${dark ? "bg-white/10 text-white hover:bg-white/20" : "bg-mist text-ink hover:bg-line"}`}
    >
      <ChevronLeft size={20} />
    </button>
  );
}


// The ÀṢỌ wordmark is plain type, not a drawn logo. Geist has no ready-made "Ṣ", so it is
// written as S + a combining dot below (U+0323), which Geist positions itself.
import { BRAND } from "@/lib/brand";

export default function Wordmark({ className = "" }) {
  return (
    <span className={`font-sans font-black tracking-[-0.06em] ${className}`} aria-label="ÀṢỌ">
      {BRAND}
    </span>
  );
}

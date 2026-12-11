"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Field({ label, type = "text", value, onChange, placeholder, autoComplete, error }) {
  const [show, setShow] = useState(false);
  const isPw = type === "password";
  return (
    <label className="block">
      <span className="text-[13px] text-muted">{label}</span>
      <div className="relative mt-1.5">
        <input
          type={isPw && show ? "text" : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          className={`h-12 w-full rounded-xl border bg-white px-4 text-[15px] outline-none transition placeholder:text-[#b0b0b0] focus:border-ink ${error ? "border-sale" : "border-line"} ${isPw ? "pr-12" : ""}`}
        />
        {isPw && (
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink">
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <span className="mt-1 block text-xs text-sale">{error}</span>}
    </label>
  );
}

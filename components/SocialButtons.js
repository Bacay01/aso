"use client";

import { useState } from "react";

// Shown for the look of a real sign-up; this demo only supports email.
export default function SocialButtons() {
  const [note, setNote] = useState(false);
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {["Google", "Apple"].map((p) => (
          <button key={p} type="button" onClick={() => setNote(true)} className="h-12 rounded-full border border-line text-[15px] font-medium transition hover:border-ink">
            {p}
          </button>
        ))}
      </div>
      {note && <p className="mt-2 text-center text-xs text-muted">This demo uses email sign-up only.</p>}
      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}

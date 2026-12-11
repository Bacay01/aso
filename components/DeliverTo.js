"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { areaById } from "@/lib/places";
import { useAddress, useHydrated, useStore } from "@/lib/store";
import { openAddresses } from "./AddressSheet";

// The "Deliver to" button in the header (like the food apps): shows where orders go and opens
// the address sheet to change it.
export default function DeliverTo({ clear = false, full = false, className = "" }) {
  const hide = full ? "" : "lg:hidden xl:block";
  const hydrated = useHydrated();
  const { addresses } = useStore();
  const a = useAddress();
  const area = a && areaById(a.area);
  return (
    <button
      type="button"
      onClick={() => openAddresses(addresses.length > 0)}
      aria-label={hydrated && a ? `Deliver to ${a.label}, ${area?.name || ""}. Change address` : "Add a delivery address"}
      className={`flex items-center gap-1.5 pl-2.5 pr-2 text-left transition ${full ? "h-12 w-full rounded-xl" : "h-10 max-w-[11rem] rounded-full sm:max-w-[15rem]"} ${clear ? "hover:bg-white/10" : "hover:bg-mist"} ${className}`}
    >
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${clear ? "bg-white/15" : "bg-mist"}`}>
        <MapPin size={15} strokeWidth={2} />
      </span>
      <span className={`min-w-0 leading-tight ${hide}`}>
        <span className={`block text-[10px] font-medium uppercase tracking-[0.12em] ${clear ? "text-white/60" : "text-muted"}`}>Deliver to</span>
        <span className="block truncate text-[13px] font-semibold">{hydrated && a ? `${a.label} · ${area?.name || ""}` : "Add address"}</span>
      </span>
      <ChevronDown size={15} className={`shrink-0 opacity-60 ${full ? "ml-auto" : ""} ${hide}`} />
    </button>
  );
}

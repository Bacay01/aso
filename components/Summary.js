import { naira } from "@/lib/products";
import { FREE_OVER } from "@/lib/totals";

// t.quote is null until there's a delivery address, so the fee shows as "Add address"
export default function Summary({ t, children }) {
  const q = t.quote;
  return (
    <div className="rounded-2xl bg-mist p-5 md:p-6">
      <h2 className="text-xl font-medium">Summary</h2>
      <dl className="mt-4 space-y-2 text-[15px]">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{naira(t.subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt>
            Delivery
            {q && <span className="block text-[12px] text-muted">{q.km} km · {q.eta}</span>}
          </dt>
          <dd className={q ? "" : "text-muted"}>{!q ? "Add address" : q.fee ? naira(q.fee) : "Free"}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
          <dt>Total</dt>
          <dd>{naira(t.total)}</dd>
        </div>
      </dl>
      {q?.local && q.fee > 0 && t.subtotal < FREE_OVER && <p className="mt-3 text-[13px] text-muted">Add {naira(FREE_OVER - t.subtotal)} more for free delivery in Ibadan.</p>}
      {children}
    </div>
  );
}

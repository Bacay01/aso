import { byId } from "./products";
import { FREE_OVER, quoteFor } from "./places";

export { FREE_OVER };

// bag totals; delivery depends on how far the chosen address is from the store
export function totals(bag, address) {
  const lines = bag.map((b) => ({ ...b, p: byId(b.id) })).filter((l) => l.p);
  const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
  const quote = subtotal ? quoteFor(address, subtotal) : null;
  const delivery = quote ? quote.fee : 0;
  return { lines, subtotal, quote, delivery, total: subtotal + delivery, count: lines.reduce((a, l) => a + l.qty, 0) };
}

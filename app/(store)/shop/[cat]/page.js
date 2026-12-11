import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, categoryLabel, inCategory } from "@/lib/products";

const IDS = ["all", ...CATEGORIES.map((c) => c.id), "sale"];
const CHIPS = [{ id: "all", label: "All" }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.short || c.label })), { id: "sale", label: "Sale" }];

export const generateStaticParams = () => IDS.map((cat) => ({ cat }));

export async function generateMetadata({ params }) {
  const { cat } = await params;
  return { title: `${categoryLabel(cat)} — ÀṢỌ` };
}

export default async function Shop({ params }) {
  const { cat } = await params;
  if (!IDS.includes(cat)) notFound();
  const items = inCategory(cat);

  return (
    <main className="px-5 pt-6 sm:px-8 md:pt-10">
      <h1 className="text-[28px] font-medium tracking-tight md:text-4xl">{categoryLabel(cat)}</h1>
      <p className="mt-1 text-[15px] text-muted">{items.length} items</p>

      <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {CHIPS.map((c) => (
          <Link
            key={c.id}
            href={`/shop/${c.id}`}
            className={`h-10 shrink-0 rounded-full px-5 text-[15px] leading-10 transition ${c.id === cat ? "bg-ink text-white" : "border border-line hover:border-ink"} ${c.id === "sale" && c.id !== cat ? "text-sale" : ""}`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </main>
  );
}

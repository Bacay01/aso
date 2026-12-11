import Link from "next/link";
import ProductCard from "./ProductCard";

// A titled row of products: swipes sideways on phones, a neat grid on bigger screens.
export default function Row({ title, href, items }) {
  return (
    <section className="mt-12 md:mt-16">
      <div className="flex items-end justify-between px-5 sm:px-8">
        <h2 className="text-xl font-medium md:text-2xl">{title}</h2>
        {href && (
          <Link href={href} className="text-[15px] text-muted hover:text-ink">
            Shop all
          </Link>
        )}
      </div>
      <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-8 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible [&::-webkit-scrollbar]:hidden">
        {items.map((p) => (
          <div key={p.id} className="w-[62%] shrink-0 snap-start sm:w-[40%] md:w-auto">
            <ProductCard p={p} sizes="(min-width: 768px) 25vw, 62vw" />
          </div>
        ))}
      </div>
    </section>
  );
}

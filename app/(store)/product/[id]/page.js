import { notFound } from "next/navigation";
import ProductView from "./ProductView";
import { PRODUCTS, byId } from "@/lib/products";

export const generateStaticParams = () => PRODUCTS.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = byId(id);
  return { title: p ? `${p.name} — ÀṢỌ` : "ÀṢỌ" };
}

export default async function Product({ params }) {
  const { id } = await params;
  if (!byId(id)) notFound();
  return <ProductView id={id} />;
}

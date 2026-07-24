import { notFound } from "next/navigation";
import { PRODUCTS, productById } from "@/lib/products";
import { ProductDetail } from "@/components/product/product-detail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}

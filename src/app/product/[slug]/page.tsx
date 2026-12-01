import { notFound } from "next/navigation";
import ProductDetailView from "./ProductDetailView";
import { getProduct, relatedProducts } from "@/lib/products";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return <ProductDetailView product={product} related={relatedProducts(product)} />;
}

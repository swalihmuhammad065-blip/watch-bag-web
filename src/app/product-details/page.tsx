import { notFound, redirect } from "next/navigation";
import { getProduct } from "@/lib/products";

export default async function ProductDetailsPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; slug?: string }>;
}) {
  const { id, slug } = await searchParams;
  const selectedSlug = slug ?? id;

  if (!selectedSlug) redirect("/shop");

  const product = getProduct(selectedSlug);
  if (!product) notFound();

  redirect(`/product/${product.slug}`);
}

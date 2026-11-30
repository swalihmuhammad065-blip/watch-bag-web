import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { getProduct, products } from "@/lib/products";
import AddToBag from "./AddToBag";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product ? { title: `${product.name} — Axon`, description: product.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <Shell back eyebrow={product.line} title={product.name}>
      <article className="grid gap-8 px-margin py-8 md:grid-cols-2 md:gap-12 md:py-12">
        <div className="space-y-3">
          <div className="overflow-hidden bg-surface-container-low">
            <img alt={product.alt} className="aspect-square w-full object-cover" src={product.image} />
          </div>
          {product.gallery && product.gallery.length > 1 && (
            <div aria-label={`${product.name} image gallery`} className="grid grid-cols-4 gap-2">
              {product.gallery.map((image, index) => (
                <img
                  alt={`${product.name}, view ${index + 1}`}
                  className="aspect-square w-full object-cover bg-surface-container-low"
                  key={image}
                  src={image}
                />
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center">
          <p className="font-label-caps text-label-caps uppercase tracking-widest text-secondary">
            {product.line}
          </p>
          <h2 className="mt-3 font-headline-lg text-headline-lg text-on-surface">{product.name}</h2>
          <p className="mt-3 text-on-surface-variant">{product.detail}</p>
          <p className="mt-6 font-price-lg text-price-lg text-primary">${product.price.toLocaleString("en-US")}</p>
          <p className="mt-6 leading-relaxed text-on-surface-variant">{product.description}</p>

          {product.specs && product.specs.length > 0 && (
            <dl className="mt-6 divide-y divide-outline-variant border-y border-outline-variant">
              {product.specs.map((spec) => (
                <div className="flex justify-between gap-4 py-3" key={spec.label}>
                  <dt className="text-on-surface-variant">{spec.label}</dt>
                  <dd className="text-right text-on-surface">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8">
            <AddToBag name={product.name} slug={product.slug} />
          </div>
          <Link className="mt-5 text-center text-sm text-on-surface-variant underline underline-offset-4 hover:text-primary" href="/shop">
            Continue browsing
          </Link>
        </div>
      </article>
    </Shell>
  );
}

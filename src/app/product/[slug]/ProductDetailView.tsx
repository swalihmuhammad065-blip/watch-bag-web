"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import CartQuantityControl from "@/components/CartQuantityControl";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import WishlistToggleButton from "@/components/WishlistToggleButton";
import type { Product } from "@/lib/products";

export default function ProductDetailView({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const images = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <Shell title={product.name} eyebrow={product.line} back>
      <div className="px-margin py-space-md">
        <nav aria-label="Breadcrumb" className="mb-space-md font-label-caps text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
          <Link className="hover:text-primary" href="/shop">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-on-surface">{product.name}</span>
        </nav>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg lg:gap-12 items-start">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
              <Image alt={product.alt} className="object-cover" fill priority quality={80} sizes="(min-width: 1024px) 50vw, 100vw" src={activeImage} />
            </div>
            {images.length > 1 && (
              <div aria-label="Product image gallery" className="mt-3 grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <button
                    aria-label={`View product image ${index + 1}`}
                    aria-pressed={activeImage === image}
                    className={`relative aspect-square overflow-hidden border ${activeImage === image ? "border-primary" : "border-transparent"}`}
                    key={image}
                    onClick={() => setActiveImage(image)}
                    type="button"
                  >
                    <Image alt="" className="object-cover" fill loading="lazy" quality={65} sizes="100px" src={image} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-24">
            <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">{product.line}</span>
            <div className="mt-2 flex items-start justify-between gap-4">
              <h1 className="font-headline-sm text-3xl sm:text-4xl leading-tight text-on-surface">{product.name}</h1>
              <WishlistToggleButton
                slug={product.slug}
                name={product.name}
                className="shrink-0 h-11 w-11 border border-surface-container-high flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              />
            </div>

            <p className="mt-2 font-body-md text-on-surface-variant">{product.detail}</p>
            <div className="mt-4 flex items-center gap-2" aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}>
              <span className="flex text-secondary">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Icon className="text-[17px]" fill={product.rating - star >= 1 ? 1 : product.rating - star >= 0.5 ? 0.5 : 0} key={star} name={product.rating - star >= 1 ? "star" : "star_half"} />
                ))}
              </span>
              <span className="font-caption text-[12px] text-on-surface-variant">{product.rating.toFixed(1)} · {product.reviews} reviews</span>
            </div>

            <p className="mt-6 font-price-lg text-2xl text-primary">${product.price.toLocaleString("en-US")}</p>
            <p className="mt-1 font-caption text-[12px] text-on-surface-variant">{product.footnote}</p>
            <div className="mt-6 max-w-sm">
              <CartQuantityControl product={product} className="w-full text-[11px]" />
            </div>

            <div className="mt-8 border-t border-surface-container-high pt-6">
              <h2 className="font-headline-sm text-xl text-on-surface">A closer look</h2>
              <p className="mt-3 font-body-md leading-7 text-on-surface-variant">{product.description}</p>
            </div>

            <div className="mt-7 border-t border-surface-container-high pt-6">
              <h2 className="font-headline-sm text-xl text-on-surface">Specifications</h2>
              <dl className="mt-3 divide-y divide-surface-container-high">
                <div className="flex justify-between gap-4 py-3 font-body-md text-body-md">
                  <dt className="text-on-surface-variant">Material</dt>
                  <dd className="text-right text-on-surface capitalize">{product.material}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3 font-body-md text-body-md">
                  <dt className="text-on-surface-variant">Finish</dt>
                  <dd className="text-right text-on-surface capitalize">{product.color}</dd>
                </div>
                {product.size && <div className="flex justify-between gap-4 py-3 font-body-md text-body-md"><dt className="text-on-surface-variant">Size</dt><dd className="text-right text-on-surface">{product.size}</dd></div>}
                {product.specs?.map((spec) => (
                  <div className="flex justify-between gap-4 py-3 font-body-md text-body-md" key={spec.label}>
                    <dt className="text-on-surface-variant">{spec.label}</dt>
                    <dd className="text-right text-on-surface">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-space-2xl border-t border-surface-container-high pt-space-lg">
            <div className="mb-space-md flex items-end justify-between gap-4">
              <div>
                <span className="font-label-caps text-[9px] uppercase tracking-[0.18em] text-on-surface-variant">The Atelier Edit</span>
                <h2 className="mt-1 font-headline-sm text-2xl text-on-surface">You may also appreciate</h2>
              </div>
              <Link className="font-label-caps text-[10px] uppercase tracking-wider text-primary hover:opacity-75" href="/shop">Back to Shop</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm">
              {related.map((item) => (
                <Link className="group" href={`/product/${item.slug}`} key={item.slug}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
                    <Image alt={item.alt} className="object-cover transition-transform duration-500 group-hover:scale-105" fill loading="lazy" quality={75} sizes="(min-width: 640px) 25vw, 50vw" src={item.image} />
                  </div>
                  <span className="mt-2 block font-label-caps text-[9px] uppercase tracking-wider text-on-surface-variant">{item.line}</span>
                  <span className="mt-1 block font-headline-sm text-sm text-on-surface">{item.name}</span>
                  <span className="mt-1 block font-price-lg text-sm text-primary">${item.price.toLocaleString("en-US")}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </Shell>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import CartQuantityControl from "@/components/CartQuantityControl";
import { getProduct } from "@/lib/products";
import { useWishlist } from "@/lib/wishlist";

export default function SavedPage() {
  const wishlist = useWishlist();
  const products = wishlist.items.map(getProduct).filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <Shell title="Saved Items" eyebrow="Your Curation">
      <section className="px-margin py-space-lg">
        <div className="mb-space-md text-center">
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface-variant">Axon Atelier</span>
          <h2 className="mt-1 font-headline-sm text-headline-sm text-on-surface">Your Saved Pieces</h2>
          <p className="mt-1 font-body-md text-body-md text-on-surface-variant">A private collection of pieces you would like to revisit.</p>
        </div>

        {!wishlist.hydrated ? (
          <p className="py-space-xl text-center font-body-md text-on-surface-variant">Loading your saved pieces…</p>
        ) : products.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-lg p-space-lg shadow-sm flex flex-col items-center text-center gap-3">
            <Icon className="text-[34px] text-on-surface-variant" name="bookmark_border" />
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Nothing saved yet</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Use the bookmark on any piece to keep it here.</p>
            <Link className="mt-1 bg-primary text-on-primary px-6 py-3 font-label-caps text-label-caps uppercase tracking-[0.16em] hover:opacity-90 transition-[transform,opacity]" href="/shop">Explore the Collection</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
            {products.map((product) => (
              <article className="bg-surface-container-lowest shadow-sm flex flex-col" key={product.slug}>
                <Link aria-label={`View ${product.name}`} className="relative block aspect-[4/3] overflow-hidden bg-surface-container-low" href={`/product/${product.slug}`}>
                  <Image alt={product.alt} className="object-cover hover:scale-105 transition-transform duration-500" fill loading="lazy" quality={75} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src={product.image} />
                </Link>
                <div className="p-space-md flex flex-col flex-1 gap-3">
                  <Link className="block cursor-pointer rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" href={`/product/${product.slug}`}>
                    <span className="font-label-caps text-[9px] uppercase tracking-widest text-on-surface-variant">{product.line}</span>
                    <span className="block mt-1 font-headline-sm text-title text-on-surface">{product.name}</span>
                    <span className="mt-1 block font-price-lg text-on-surface">${product.price.toLocaleString("en-US")}</span>
                  </Link>
                  <div className="mt-auto flex gap-2">
                    <CartQuantityControl product={product} className="text-[10px]" />
                    <button aria-label={`Remove ${product.name} from saved items`} className="w-11 border border-surface-container-high text-on-surface-variant hover:text-primary flex items-center justify-center" onClick={() => wishlist.remove(product.slug)} type="button"><Icon name="delete" className="text-[18px]" /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </Shell>
  );
}

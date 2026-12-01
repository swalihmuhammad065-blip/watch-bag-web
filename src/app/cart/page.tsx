"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { waLink } from "@/lib/assets";
import { useCart, type CartLine } from "@/lib/cart";
import { getProduct, money, type Product } from "@/lib/products";

const FREE_SHIPPING_THRESHOLD = 7500;

type CartEntry = { line: CartLine; product: Product };

export default function CartPage() {
  const { lines, hydrated, count, setQty, remove } = useCart();
  const [giftPackaging, setGiftPackaging] = useState(true);
  const [certificate, setCertificate] = useState(true);

  const items: CartEntry[] = lines
    .map((line) => {
      const product = getProduct(line.slug);
      return product ? { line, product } : null;
    })
    .filter((entry): entry is CartEntry => entry !== null);

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.line.qty, 0);
  const gap = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <Shell title="Cart">
      <div className="flex flex-col w-full px-margin pb-space-xl">
        {/* Brand Epigraph & Micro Header */}
        <div className="pt-space-md pb-space-sm flex flex-col items-center text-center">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-[0.22em] mb-1">
            Geneve • Paris
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
            Your Atelier Bag
          </h2>
          <span className="font-caption text-caption text-on-surface-variant mt-1">
            {hydrated
              ? `${count} Timeless ${count === 1 ? "Creation" : "Creations"} Reserved for You`
              : "Reserving your selections"}
          </span>
        </div>

        {hydrated && items.length === 0 ? (
          <div className="mt-4 bg-surface-container-lowest rounded-lg p-space-lg shadow-sm flex flex-col items-center text-center gap-3">
            <Icon className="text-[34px] text-on-surface-variant" name="shopping_bag" />
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Your bag is empty</h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              Every reservation is held privately for 60 minutes. Begin with a chronograph or a
              piece of maroquinerie.
            </p>
            <Link
              className="mt-1 bg-primary text-on-primary px-6 py-3 font-label-caps text-label-caps uppercase tracking-[0.16em] hover:opacity-90 active:scale-[0.99] transition-[transform,opacity]"
              href="/shop"
            >
              Explore the Collection
            </Link>
          </div>
        ) : (
          hydrated && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 xl:gap-6 items-start">
              {/* Primary column — bag, services, voucher */}
              <div className="lg:col-span-2 flex flex-col min-w-0">
                {/* VIP Courier Delivery Tier Status */}
                <div className="bg-surface-container-low rounded-lg p-space-md mt-space-sm shadow-sm flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="text-[18px] text-secondary" name="flight_takeoff" />
                      <span className="font-caption text-caption uppercase tracking-wider font-semibold text-on-surface">
                        VIP Armored Courier Tier
                      </span>
                    </div>
                    <span className="font-label-caps text-label-caps uppercase text-secondary">
                      {gap > 0 ? `$${gap.toLocaleString("en-US")} Away` : "Unlocked"}
                    </span>
                  </div>
                  <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full origin-left transition-transform duration-500 ease-out"
                      style={{ transform: `scaleX(${progress / 100})` }}
                    />
                  </div>
                  <p className="font-caption text-caption text-on-surface-variant leading-relaxed">
                    {gap > 0
                      ? `Add $${gap.toLocaleString("en-US")} to unlock complimentary Hand-Carried White-Glove VIP Courier Delivery.`
                      : "Complimentary Hand-Carried White-Glove VIP Courier Delivery is unlocked for this bag."}
                  </p>
                </div>

                {/* Cart Item List */}
                <div className="flex flex-col gap-space-md mt-space-md">
                  {items.map(({ line, product }) => (
                    <div
                      className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm flex gap-space-md relative group"
                      key={line.key}
                    >
                      <div className="w-24 h-28 sm:w-28 sm:h-32 flex-shrink-0 bg-surface-container-low rounded overflow-hidden relative">
                        <Image
                          alt={product.alt}
                          className="object-cover"
                          fill
                          loading="lazy"
                          quality={70}
                          sizes="112px"
                          src={product.image}
                        />
                        {product.badge && (
                          <span
                            className={`absolute px-1 py-0.5 rounded text-[8px] font-label-caps uppercase tracking-wider ${product.badge.className}`}
                          >
                            {product.badge.text}
                          </span>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="font-label-caps text-[9px] uppercase tracking-widest text-on-surface-variant">
                              {product.line}
                            </span>
                            <h3 className="font-title text-title text-on-surface truncate">
                              {product.name}
                            </h3>
                            <p className="font-caption text-caption text-on-surface-variant truncate mt-0.5">
                              {product.detail}
                            </p>
                          </div>
                          <button
                            aria-label={`Remove ${product.name}`}
                            className="text-on-surface-variant hover:text-error transition-colors p-1 -mr-1"
                            onClick={() => remove(line.key)}
                            type="button"
                          >
                            <Icon className="text-[18px]" name="close" />
                          </button>
                        </div>

                        <div className="flex items-end justify-between mt-3">
                          <div className="flex items-center bg-surface-container-low rounded px-2 py-1 gap-3">
                            <button
                              aria-label={`Decrease ${product.name} quantity`}
                              className="text-on-surface hover:text-primary transition-opacity disabled:opacity-40"
                              disabled={line.qty <= 1}
                              onClick={() => setQty(line.key, line.qty - 1)}
                              type="button"
                            >
                              <Icon className="text-[14px]" name="remove" />
                            </button>
                            <span className="font-label-caps text-label-caps text-on-surface font-semibold">
                              {line.qty}
                            </span>
                            <button
                              aria-label={`Increase ${product.name} quantity`}
                              className="text-on-surface hover:text-primary transition-opacity"
                              onClick={() => setQty(line.key, line.qty + 1)}
                              type="button"
                            >
                              <Icon className="text-[14px]" name="add" />
                            </button>
                          </div>
                          <span className="font-title text-title text-on-surface font-semibold tracking-tight">
                            {money(product.price * line.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Complimentary Concierge & Gifting Options */}
                <div className="bg-surface-container-low rounded-lg p-space-md mt-space-md shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className="text-[18px] text-primary" name="card_giftcard" />
                    <h4 className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface">
                      Complimentary Atelier Services
                    </h4>
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <span className="relative flex items-center justify-center mt-0.5">
                        <input
                          checked={giftPackaging}
                          className="peer sr-only"
                          id="gift-packaging"
                          onChange={(e) => setGiftPackaging(e.target.checked)}
                          type="checkbox"
                        />
                        <span
                          className={`w-4 h-4 rounded-none transition-colors flex items-center justify-center ${
                            giftPackaging ? "bg-primary" : "bg-surface-container-high"
                          }`}
                        >
                          {giftPackaging && <Icon className="text-on-primary text-[13px]" fill={1} name="check" />}
                        </span>
                      </span>
                      <span className="flex-1">
                        <span className="font-body-md text-[13px] font-medium text-on-surface block leading-tight">
                          Bespoke Gift Packaging & Calligraphy Note
                        </span>
                        <span className="font-caption text-[11px] text-on-surface-variant block mt-0.5">
                          Hand-dipped seal, embossed gift box with personalised letter.
                        </span>
                      </span>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <span className="relative flex items-center justify-center mt-0.5">
                        <input
                          checked={certificate}
                          className="peer sr-only"
                          id="certificate-auth"
                          onChange={(e) => setCertificate(e.target.checked)}
                          type="checkbox"
                        />
                        <span
                          className={`w-4 h-4 rounded-none transition-colors flex items-center justify-center ${
                            certificate ? "bg-primary" : "bg-surface-container-high"
                          }`}
                        >
                          {certificate && <Icon className="text-on-primary text-[13px]" fill={1} name="check" />}
                        </span>
                      </span>
                      <span className="flex-1">
                        <span className="font-body-md text-[13px] font-medium text-on-surface block leading-tight">
                          Registered Certificate of Authenticity
                        </span>
                        <span className="font-caption text-[11px] text-on-surface-variant block mt-0.5">
                          Recorded in the Atelier Geneve Ledger with mastercraft stamp.
                        </span>
                      </span>
                    </label>
                  </div>
                </div>

                {/* Promo Code Collapsible */}
                <div className="mt-space-md">
                  <details className="group bg-surface-container-lowest rounded-lg p-space-md shadow-sm">
                    <summary className="flex items-center justify-between cursor-pointer list-none">
                      <div className="flex items-center gap-2">
                        <Icon className="text-[18px] text-on-surface-variant" name="loyalty" />
                        <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface">
                          Voucher or Private Collector Code
                        </span>
                      </div>
                      <Icon
                        className="text-[18px] text-on-surface-variant transition-transform group-open:rotate-180"
                        name="expand_more"
                      />
                    </summary>
                    <div className="pt-space-sm mt-space-xs flex gap-2">
                      <input
                        className="flex-1 min-w-0 bg-surface-container-low px-3 py-2 text-[12px] font-label-caps tracking-wider uppercase text-on-surface placeholder:text-on-surface-variant/60 rounded focus:outline-none focus:bg-surface-container"
                        placeholder="ENTER CODE (E.G. ATELIER-VIP)"
                        type="text"
                      />
                      <button
                        className="bg-primary text-on-primary font-label-caps text-label-caps uppercase px-4 py-2 rounded hover:opacity-90 active:scale-[0.98] transition-[transform,opacity]"
                        type="button"
                      >
                        Apply
                      </button>
                    </div>
                  </details>
                </div>
              </div>

              {/* Summary column — totals, actions, guarantees */}
              <aside className="flex flex-col gap-0 lg:sticky lg:top-28">
                {/* Order Financial Summary */}
                <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm flex flex-col gap-2.5">
                  <h4 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mb-1">
                    Acquisition Overview
                  </h4>
                  <div className="flex items-center justify-between font-body-md text-[13px] text-on-surface">
                    <span>Subtotal ({count} pieces)</span>
                    <span className="font-medium">{money(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between font-body-md text-[13px] text-on-surface">
                    <span className="flex items-center gap-1.5">
                      Insured White-Glove Shipping
                      <span className="bg-secondary-container text-on-secondary-container px-1 py-[2px] rounded font-label-caps text-[9px] uppercase font-bold">
                        Complimentary
                      </span>
                    </span>
                    <span className="font-medium line-through text-on-surface-variant text-[11px] mr-1">
                      $150.00
                    </span>
                    <span className="font-medium text-secondary">$0.00</span>
                  </div>
                  <div className="flex items-center justify-between font-body-md text-[13px] text-on-surface-variant">
                    <span>Estimated Duties & Taxes</span>
                    <span className="font-caption text-caption text-on-surface-variant">
                      Calculated at Order
                    </span>
                  </div>
                  <div className="h-[1px] bg-surface-container-high my-1" />
                  <div className="flex items-baseline justify-between pt-1">
                    <div className="flex flex-col">
                      <span className="font-title text-title text-on-surface font-bold uppercase tracking-tight">
                        Total
                      </span>
                      <span className="font-caption text-[11px] text-on-surface-variant">
                        Includes full maritime & air transit insurance
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-headline-sm text-headline-sm font-semibold text-on-surface tracking-tight">
                        {money(subtotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary & Direct Actions */}
                <div className="flex flex-col gap-2.5 mt-space-md">
                  <Link
                    className="w-full bg-primary text-on-primary py-3.5 px-4 rounded text-center flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-[transform,opacity] shadow-md"
                    href="/order"
                  >
                    <span className="font-label-caps text-[12px] uppercase tracking-[0.16em] font-medium">
                      Proceed to Order
                    </span>
                    <Icon className="text-[16px]" name="arrow_forward" />
                  </Link>

                  <a
                    className="w-full bg-surface-container-lowest text-on-surface py-3 px-4 rounded text-center flex items-center justify-center gap-2 hover:bg-surface-container-low active:scale-[0.99] transition-[transform,opacity] shadow-sm"
                    href={waLink(`Hello Atelier, I would like to reserve my bag items totaling ${money(subtotal)}.`)}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Icon className="text-[18px] text-secondary" name="chat" />
                    <span className="font-label-caps text-[11px] uppercase tracking-[0.12em] font-semibold">
                      Reserve via Private Concierge (WhatsApp)
                    </span>
                  </a>
                </div>

                {/* Guarantee & Trust Signatures */}
                <div className="grid grid-cols-3 gap-2 mt-space-md py-space-sm text-center">
                  {[
                    { icon: "lock", title: "256-Bit Encrypted", sub: "Swiss Vault Security" },
                    { icon: "published_with_changes", title: "30-Day Returns", sub: "Global Return Service" },
                    { icon: "verified_user", title: "5-Year Warranty", sub: "Caliber & Atelier Care" },
                  ].map((badge) => (
                    <div className="flex flex-col items-center" key={badge.title}>
                      <Icon className="text-[20px] text-on-surface-variant mb-1" name={badge.icon} />
                      <span className="font-label-caps text-[9px] uppercase tracking-wider text-on-surface font-semibold">
                        {badge.title}
                      </span>
                      <span className="font-caption text-[9px] text-on-surface-variant">{badge.sub}</span>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          )
        )}
      </div>
    </Shell>
  );
}

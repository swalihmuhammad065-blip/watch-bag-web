"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { waLink } from "@/lib/assets";
import { useCart, type CartLine } from "@/lib/cart";
import { getProduct, money, type Product } from "@/lib/products";

type CartEntry = { line: CartLine; product: Product };

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

function buildWhatsAppMessage(
  items: CartEntry[],
  total: number,
  name: string,
  phone: string,
  address: string,
): string {
  const lines = items.map(
    (entry, index) =>
      `${index + 1}. ${entry.product.name} — Qty ${entry.line.qty} × ${money(
        entry.product.price,
      )} = ${money(entry.product.price * entry.line.qty)}`,
  );

  return [
    "NEW ORDER — ATELIER GENÈVE • PARIS",
    "",
    "Items:",
    ...lines,
    "",
    `Total: ${money(total)}`,
    "",
    `Customer Name: ${name}`,
    `Phone Number: ${phone}`,
    `Delivery Address: ${address || "Not provided"}`,
  ].join("\n");
}

export default function OrderPage() {
  const { lines, hydrated, count } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const items: CartEntry[] = lines
    .map((line) => {
      const product = getProduct(line.slug);
      return product ? { line, product } : null;
    })
    .filter((entry): entry is CartEntry => entry !== null);

  const total = items.reduce((sum, entry) => sum + entry.product.price * entry.line.qty, 0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hydrated || items.length === 0) return;
    const message = buildWhatsAppMessage(items, total, name.trim(), phone.trim(), address.trim());
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <Shell back eyebrow="Atelier" nav={false} showBag={false} title="Order">
      <section className="w-full px-margin py-5 sm:py-8">
        <div className="mx-auto max-w-[740px] bg-surface-container-lowest p-4 shadow-xl sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 bg-secondary-container px-2.5 py-1 font-label-caps text-[9px] uppercase tracking-wider text-on-secondary-container sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              Fastest Order via WhatsApp
            </span>
            <span className="shrink-0 font-caption text-[10px] tracking-wider text-on-surface-variant sm:text-xs">
              GENÈVE · PARIS
            </span>
          </div>

          <div className="mt-4">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Direct Atelier Concierge
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
              Review your selection, share your details, and our private salon verifies your
              acquisition instantly via WhatsApp.
            </p>
          </div>

          {!hydrated ? (
            <div className="mt-5 border border-outline-variant bg-surface p-6 text-center text-sm text-on-surface-variant">
              Reserving your selections…
            </div>
          ) : items.length === 0 ? (
            <div className="mt-5 flex flex-col items-center gap-3 border border-outline-variant bg-surface p-6 text-center">
              <Icon className="text-[34px] text-on-surface-variant" name="shopping_bag" />
              <h3 className="font-title text-title text-on-surface">Your bag is empty</h3>
              <p className="max-w-sm text-sm leading-relaxed text-on-surface-variant">
                Add a chronograph or a piece of maroquinerie to your bag before placing an order.
              </p>
              <Link
                className="bg-primary px-6 py-3 font-label-caps text-label-caps uppercase tracking-[0.16em] text-on-primary transition-[transform,opacity] hover:opacity-90 active:scale-[0.99]"
                href="/shop"
              >
                Explore the Collection
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Bag Dossier */}
              <div className="mt-5 border border-outline-variant bg-surface p-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="block font-label-caps text-[10px] uppercase tracking-wider text-on-surface-variant">
                    Bag Dossier ({count} {count === 1 ? "Piece" : "Pieces"})
                  </span>
                  <Link
                    className="font-label-caps text-[10px] uppercase tracking-wider text-primary hover:underline"
                    href="/cart"
                  >
                    Edit Bag
                  </Link>
                </div>

                <div className="mt-3 space-y-2">
                  {items.map(({ line, product }) => (
                    <div className="flex items-center gap-3 bg-surface-container-low p-2" key={line.key}>
                      <Image
                        alt={product.alt}
                        className="h-12 w-12 shrink-0 object-cover"
                        height={48}
                        src={product.image}
                        width={48}
                        quality={65}
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-medium text-on-surface">
                          {product.name}
                        </h3>
                        <p className="truncate text-xs text-on-surface-variant">
                          Qty {line.qty} × {money(product.price)}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-on-surface">
                        {money(product.price * line.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 border-t border-outline-variant pt-3">
                  <span className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface-variant sm:text-xs">
                    Total Investment
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface">
                    {money(total)} USD
                  </span>
                </div>
              </div>

              {/* Customer Details */}
              <div className="mt-5 space-y-4">
                <span className="block font-label-caps text-[10px] uppercase tracking-wider text-on-surface-variant sm:text-xs">
                  Delivery Details
                </span>

                <label className="block" htmlFor="order-name">
                  <span className="mb-1.5 block font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                    Customer Name <span className="text-secondary">*</span>
                  </span>
                  <input
                    autoComplete="name"
                    className="h-12 w-full border border-outline-variant bg-surface px-4 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    id="order-name"
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    required
                    type="text"
                    value={name}
                  />
                </label>

                <label className="block" htmlFor="order-phone">
                  <span className="mb-1.5 block font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                    Phone Number <span className="text-secondary">*</span>
                  </span>
                  <input
                    autoComplete="tel"
                    className="h-12 w-full border border-outline-variant bg-surface px-4 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    id="order-phone"
                    inputMode="tel"
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    required
                    type="tel"
                    value={phone}
                  />
                </label>

                <label className="block" htmlFor="order-address">
                  <span className="mb-1.5 block font-label-caps text-[10px] uppercase tracking-wider text-on-surface">
                    Delivery Address <span className="text-on-surface-variant">(optional)</span>
                  </span>
                  <textarea
                    autoComplete="street-address"
                    className="min-h-[96px] w-full resize-none border border-outline-variant bg-surface px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    id="order-address"
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, city, postal code"
                    rows={3}
                    value={address}
                  />
                </label>
              </div>

              <button
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-4 py-3 text-center font-label-caps text-xs uppercase tracking-wider text-on-primary shadow-md transition-colors hover:bg-primary-container active:scale-[0.99] sm:text-sm sm:tracking-wider"
                type="submit"
              >
                <WhatsAppIcon />
                <span>Order via WhatsApp • +91 8848407135</span>
              </button>

              <p className="mt-2 text-center text-[10px] tracking-wide text-on-surface-variant">
                Opens WhatsApp in a new tab with your order summary pre-filled.
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-outline-variant pt-3 text-center text-[9px] tracking-wide text-on-surface-variant sm:flex-nowrap sm:gap-x-3 sm:text-[10px]">
                <span>Dedicated Specialist (&lt; 2 mins)</span>
                <span aria-hidden="true" className="text-secondary">
                  •
                </span>
                <span>Complimentary Certificate of Provenance</span>
                <span aria-hidden="true" className="text-secondary">
                  •
                </span>
                <span>Atelier Genève</span>
              </div>
            </form>
          )}
        </div>
      </section>
    </Shell>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import WishlistToggleButton from "@/components/WishlistToggleButton";
import { gallery } from "@/lib/gallery";
import { productSlug } from "@/lib/products";

const filters = [
  { key: "all", label: "All Pieces" },
  { key: "watches", label: "Watches" },
  { key: "bags", label: "Bags" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("all");

  const visible = gallery.filter((item) => filter === "all" || item.category === filter);

  return (
    <Shell title="Gallery" eyebrow="Lookbook">
      <div className="flex flex-col w-full">
        {/* Gallery Introduction */}
        <section className="px-margin pt-space-md pb-space-sm">
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant block">
            The Full Archive
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1">
            Every Piece, Named & Catalogued
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            A complete visual index of the atelier floor — from haute horlogerie to hand-shaped
            leather goods.
          </p>
        </section>

        {/* Category Filter Chips */}
        <section className="px-margin pb-space-sm">
          <div className="flex items-center space-x-space-xs overflow-x-auto no-scrollbar py-1">
            {filters.map((item) => {
              const active = filter === item.key;
              const count =
                item.key === "all"
                  ? gallery.length
                  : gallery.filter((piece) => piece.category === item.key).length;
              return (
                <button
                  className={`category-chip shrink-0 px-space-md py-2 font-label-caps text-label-caps uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                  }`}
                  key={item.key}
                  onClick={() => setFilter(item.key)}
                  type="button"
                >
                  {item.label}{" "}
                  <span className={`${active ? "opacity-80" : "opacity-60"} text-[10px] ml-1`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="px-margin py-space-xs">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-space-sm gap-y-space-lg">
            {visible.map((item) => (
              <article className="group flex flex-col" key={item.name}>
                <div className="relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden">
                  <div className="block h-full w-full">
                    <Image
                      alt={item.alt}
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      fill
                      loading="lazy"
                      quality={75}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      src={item.src}
                    />
                  </div>
                  <WishlistToggleButton
                    slug={productSlug(item.name)}
                    name={item.name}
                    className="absolute top-2 right-2 z-20 w-9 h-9 rounded-full bg-surface-container-lowest/90 text-on-surface hover:text-primary flex items-center justify-center shadow-sm"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-surface-container-lowest/95 font-label-caps text-[9px] uppercase tracking-widest text-on-surface">
                    {item.category === "watches" ? "Timepiece" : "Leather"}
                  </span>
                </div>
                <div className="pt-space-xs flex flex-col">
                  <span className="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-widest">
                    {item.category === "watches" ? "Horology" : "Maroquinerie"}
                  </span>
                  <h3 className="font-headline-sm text-[1.05rem] text-on-surface font-normal line-clamp-1 mt-0.5">
                    {item.name}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <div className="py-space-xl flex flex-col items-center text-center px-margin">
              <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center text-on-surface-variant mb-space-sm">
                <Icon className="text-[24px]" name="image_not_supported" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">No pieces here</h3>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mt-1">
                This section of the archive is empty. Try viewing the full collection.
              </p>
              <button
                className="mt-space-md px-space-md py-2 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider"
                onClick={() => setFilter("all")}
                type="button"
              >
                Show All Pieces
              </button>
            </div>
          )}
        </section>

        {/* Archive Counter */}
        <section className="px-margin pt-space-lg pb-space-2xl flex flex-col items-center text-center">
          <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
            Displaying {visible.length} of {gallery.length} Archive Photographs
          </span>
        </section>
      </div>
    </Shell>
  );
}

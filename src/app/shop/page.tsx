"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { gallery } from "@/lib/gallery";
import { productSlug } from "@/lib/products";

type Product = {
  name: string;
  meta: string;
  price: number;
  priceLabel: string;
  footnote: string;
  categories: string[];
  material: string;
  badge?: { text: string; className: string };
  image: string;
  alt: string;
  sales: number;
  added: number;
};

const baseProducts: Product[] = [
  {
    name: "Chrono Royal 41mm",
    meta: "41mm • Titanium / Slate",
    price: 5200,
    priceLabel: "$5,200",
    footnote: "Geneva Atelier",
    categories: ["watches", "limited"],
    material: "titanium",
    badge: { text: "Limited Run", className: "bg-primary text-on-primary" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDrxyiKfeQiKZNvah-BOzDe279qFpMQPeXD6d5qHVg-rO_47ecb6f61VWNemNHCJGCrfW_kPes7bwTxBzH9pIYwC2sbds9dVV2RN25w8gP2aPZzIwaN-4NHmvq6quTw-9zYTBFOS063W2MSgfCje6q6zxc-1lKj5G0OsQz_N67QYy--nscGofCRUj3LRo1iuFg8yg64D4fCwrqpjIC0nE3XkJn8QmfcOpcNyyM1My36",
    alt: "Exquisite minimalist luxury chronograph wristwatch with brushed titanium 41mm case and deep slate sunburst dial with micro-markers on neutral background studio lighting",
    sales: 92,
    added: 3,
  },
  {
    name: "Grand Tourer Duffel",
    meta: "Full-Grain Leather",
    price: 2100,
    priceLabel: "$2,100",
    footnote: "Paris Salon",
    categories: ["bags"],
    material: "calfskin",
    badge: { text: "Bestseller", className: "bg-surface-container-lowest text-on-surface shadow-xs" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhesN9RXmBc-XML0xlrffeeflirs57As1JREmqd7hyikLP1Z3Lq2BbLD5VKyot3Pbqy3MTtruygPjgL4TiPZbw9IoftnhDAg9EsIpPrWW2grW63cYpAxTxBnJojubU7ToxcXPLko6E15cKtfVN42v79c3iqjqxiMy1qtDZwyWbfqi2XMRZ18mC3-P2yHB2pqSv1u6WtO9-iAeMEFGEUj-uyOwIiU-U3iyU-uyMnRut",
    alt: "Editorial luxury espresso dark brown grained leather weekender duffel bag with brushed brass hardware resting on polished architectural travertine podium",
    sales: 98,
    added: 2,
  },
  {
    name: "Heritage Submariner",
    meta: "39mm • Ceramic / Steel",
    price: 4150,
    priceLabel: "$4,150",
    footnote: "Caliber 312",
    categories: ["watches"],
    material: "steel",
    badge: undefined,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQDrNFKcEksZLf_1edOzPBmWnMX-JWCZr6UWlqQK1EdCF5x5dYmkQgRrZFpc-v-MZnY0Xg2sAbn740cOdI9F38k0THleoquLt6hRaAqzFdeN4Dxbsj-j_-ShTbFWZnrbvdJ3bE_DYVwzoh3fwqpmUtnJrerNu0BN6aEvB8LscpxwKFHH23Obn7vd9q-Arge8XuxjTESbNLgAG9IvyiT4DV_HW7lEumU74yigUZFMPg",
    alt: "Close up architectural capture of stainless steel luxury diving watch with pitch black ceramic bezel and geometric hour indices on warm gray backdrop",
    sales: 74,
    added: 5,
  },
  {
    name: "Palazzo Minimalist Tote",
    meta: "Noir Calfskin",
    price: 1350,
    priceLabel: "$1,350",
    footnote: "Florence Cut",
    categories: ["bags", "new"],
    material: "calfskin",
    badge: { text: "New", className: "bg-secondary-container text-on-secondary-container" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBDHFw4lJO2QmQ3I96TSyp0ATyiMSm2YO6LfJ1bf_lbGiaKkNSUxa_aiSadAPq2xeFjcQQ4XBS9s-6UcpiTaXPZwBJVONGIEVhZwM7L8xVbuHzFBSIkQRMTWFr1AtbBcZ7mIB9LoA7eZvBNm_nlcS7ukgcLd09Nivmt_RlCqCDIpzF7mIZKUHR2s302qiKaNIzYPUH15PgDXxf6ymTa5JyOizA9mjvkGrwKUeoE3MyP",
    alt: "Artisanal unstructured jet-black calfskin tote bag with pristine edge paint and hand-stitched handles displayed in soft warm gallery light",
    sales: 55,
    added: 7,
  },
  {
    name: "Skeleton Tourbillon",
    meta: "Manual • 18k Rose",
    price: 8900,
    priceLabel: "$8,900",
    footnote: "No. 04/10",
    categories: ["watches", "limited"],
    material: "gold",
    badge: { text: "Piece Unique", className: "bg-primary text-on-primary" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvpoFnrhjx1BFm6_2qg6MrcgWFrGWSNT6aUI6z5KI5SxqcOIGXwsGK1gDoB0QOqGp08RKpGt7VMZQVydP4s1uaxFXRqXbn1BcaNiZ5MsQgpXBdVFazCmHCEIMbrPwFrfvmvZge8u2dvnFZXkTtci279_jxkzoit3t-qIvcJkez4mnsWt5NU4-ZHvNMuf1McwpfxPMpfjeQJo7vLlFizoVyZcMW0UEFl-5bHeqnIvBW",
    alt: "Macro photography of open-worked haute horlogerie skeleton watch movement with sapphire bridges and rose gold gearing bathed in gentle dramatic shadows",
    sales: 41,
    added: 6,
  },
  {
    name: "Vendôme Crossbody",
    meta: "Caramel Tone",
    price: 1100,
    priceLabel: "$1,100",
    footnote: "Signature",
    categories: ["bags"],
    material: "calfskin",
    badge: undefined,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDNQtQAyZtqgAn2iuPWvluakM0YkjxTSqdJlWv22LC8K3mWCHEj_1lMZeumfp2ikQ2W9WiH63rKqWk6w9ukhJurfR3ARrbbiHM9XVbE092HSpS519cQurIdJBJkPNIDsOQhXSKePcxhs-rxBW5ED_HUC1mGX9WAAAwuGZmfTEsPe7mrkYqGQ6aJ4M59vaLLrQYiNwBgnH8sZ8fEHwVCsAxEuLSqt2SiBAXqSrw0LLZ_",
    alt: "Warm caramel saddle leather small crossbody bag with matte brushed brass buckle closure placed on minimalist light sandstone block",
    sales: 63,
    added: 4,
  },
  {
    name: "Classic Dress 38mm",
    meta: "38mm • Porcelain Dial",
    price: 2850,
    priceLabel: "$2,850",
    footnote: "Alligator Band",
    categories: ["watches"],
    material: "alligator",
    badge: undefined,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWz1G1nvj4QvxKiZNJZCmE7OSI-x9Bht56IzFFVuu9lTG-mLkFQL1P3m6zopT8sTpoBMzMpM9ss5VC9Cw1j-MNnCEzMqKqNH71LSwhjEchkGjCE8d1Nazypi6ZxJbeY1bo8aQieJ6P8T2pCtveX4yW_BPRxdYf-cqJtDC1JQtF3pqwQ0hoFRZOTFDPNwL2kdSF3bh7AB7sdJiJPDPt0masOoU12fysG9R8g6BXXEQY",
    alt: "Ultra slim 38mm dress watch with pure white enamel dial delicate Roman numerals and dark brown genuine alligator leather strap studio lighting",
    sales: 70,
    added: 1,
  },
  {
    name: "Executive Briefcase",
    meta: "Structured Pebble",
    price: 1800,
    priceLabel: "$1,800",
    footnote: "Bespoke Fit",
    categories: ["bags", "new"],
    material: "calfskin",
    badge: { text: "New", className: "bg-secondary-container text-on-secondary-container" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCI5K-rsGQPHVsIvgIXbsLoTlJez1qOZWiuShe6jT_yI_48DBXHkO5_Wg-4tR47JMdkXdRRMc7W2GAmwzaztIOR_8RzNTa8AKyXqlzPQBfWEtyV9KOmAFJr89rrX2y5fqHq61W14DHrQTqIxOpAN9kqJRI3rVopM-K4W7XyWnNVTKQUUp0BgUDl8Rlw7aFwpvwV_veV47PvHq9t2eR3hlpCKxfiblP45vdOT65uNJqm",
    alt: "Architecturally structured deep charcoal pebble grained leather executive briefcase with concealed lock and hand-rolled handles on concrete plinth",
    sales: 58,
    added: 8,
  },
];

type ArchiveEntry = {
  name: string;
  price: number;
  meta: string;
  material: string;
  footnote: string;
  extra?: string[];
  sales: number;
  added: number;
  badge?: { text: string; className: string };
};

const archiveEntries: ArchiveEntry[] = [
  {
    name: "Brown Leather Weekender",
    price: 2400,
    meta: "Weekender • Brass Hardware",
    material: "calfskin",
    footnote: "Salon Exclusive",
    sales: 96,
    added: 14,
    badge: { text: "Bestseller", className: "bg-surface-container-lowest text-on-surface shadow-xs" },
  },
  {
    name: "Richard Mille Panda",
    price: 48500,
    meta: "Tonneau • Green Sapphire",
    material: "titanium",
    footnote: "Edition 1/50",
    extra: ["limited"],
    sales: 47,
    added: 18,
    badge: { text: "Limited Run", className: "bg-primary text-on-primary" },
  },
  {
    name: "Coach Burgundy Shoulder Bag",
    price: 1150,
    meta: "Crescent • Gold Hardware",
    material: "calfskin",
    footnote: "Gift Boxed",
    sales: 88,
    added: 11,
  },
  {
    name: "Gold Roman Dial Watch",
    price: 3900,
    meta: "36mm • Gold Bracelet",
    material: "gold",
    footnote: "Roman Index",
    sales: 71,
    added: 6,
  },
  {
    name: "Sabyasachi Panther Handbag",
    price: 3200,
    meta: "Top Handle • Panther",
    material: "calfskin",
    footnote: "Maison Atelier",
    sales: 64,
    added: 16,
    badge: { text: "Archive", className: "bg-secondary-container text-on-secondary-container" },
  },
  {
    name: "Burker Gold Watch",
    price: 4600,
    meta: "Tonneau • Slate Dial",
    material: "gold",
    footnote: "Gold Bracelet",
    sales: 59,
    added: 9,
  },
  {
    name: "Tommy Hilfiger Chronograph",
    price: 2750,
    meta: "Skeleton • Gunmetal",
    material: "steel",
    footnote: "Chronograph",
    sales: 77,
    added: 13,
  },
  {
    name: "Richard Mille Ruby Skeleton",
    price: 62000,
    meta: "Skeleton • Rubies",
    material: "gold",
    footnote: "Edition 1/50",
    extra: ["limited"],
    sales: 38,
    added: 19,
    badge: { text: "Piece Unique", className: "bg-primary text-on-primary" },
  },
  {
    name: "Orlisse Shoulder Bag",
    price: 1450,
    meta: "Crescent • Ring Clasp",
    material: "calfskin",
    footnote: "New Arrival",
    extra: ["new"],
    sales: 52,
    added: 17,
    badge: { text: "New", className: "bg-secondary-container text-on-secondary-container" },
  },
  {
    name: "Patek Philippe Annual Calendar",
    price: 24500,
    meta: "Rose Gold • Alligator",
    material: "gold",
    footnote: "Geneve Seal",
    sales: 44,
    added: 10,
  },
  {
    name: "LunaBelle Tweed Duffle",
    price: 1980,
    meta: "Herringbone Tweed",
    material: "calfskin",
    footnote: "Paris Salon",
    sales: 69,
    added: 12,
  },
  {
    name: "Rolex Datejust Green",
    price: 12400,
    meta: "41mm • Jubilee Bracelet",
    material: "steel",
    footnote: "Fluted Bezel",
    sales: 83,
    added: 15,
    badge: { text: "Bestseller", className: "bg-surface-container-lowest text-on-surface shadow-xs" },
  },
  {
    name: "Green Leather Travel Duffle",
    price: 1760,
    meta: "Travel • Brass Buckles",
    material: "calfskin",
    footnote: "New Arrival",
    extra: ["new"],
    sales: 57,
    added: 17,
  },
  {
    name: "Gold Chocolate Dial Watch",
    price: 3450,
    meta: "Square • Crystal Bracelet",
    material: "gold",
    footnote: "Chocolat Cadran",
    sales: 61,
    added: 7,
  },
  {
    name: "Olive Canvas Field Bag",
    price: 980,
    meta: "Field • Canvas & Leather",
    material: "calfskin",
    footnote: "Atelier Field",
    sales: 49,
    added: 5,
  },
  {
    name: "Michael Kors Rose Gold Watch",
    price: 1250,
    meta: "Rose Gold • Crystal",
    material: "gold",
    footnote: "Gift Boxed",
    sales: 91,
    added: 8,
  },
  {
    name: "Poedagar Sapphire Watch",
    price: 1890,
    meta: "Black Dial • Leather",
    material: "steel",
    footnote: "Sapphire Crystal",
    sales: 66,
    added: 11,
  },
  {
    name: "Richard Mille Phoenix and Dragon",
    price: 88000,
    meta: "RM 57-01 • Hand-Engraved",
    material: "gold",
    footnote: "Edition 1/50",
    extra: ["limited"],
    sales: 31,
    added: 20,
    badge: { text: "Piece Unique", className: "bg-primary text-on-primary" },
  },
  {
    name: "Richard Mille Chronograph",
    price: 34000,
    meta: "Tonneau • Rubber Strap",
    material: "steel",
    footnote: "Edition 1/50",
    extra: ["limited"],
    sales: 42,
    added: 18,
  },
  {
    name: "Patek Philippe Nautilus Green",
    price: 42000,
    meta: "Green Dial • Steel",
    material: "steel",
    footnote: "Geneve Seal",
    sales: 53,
    added: 19,
    badge: { text: "Archive", className: "bg-secondary-container text-on-secondary-container" },
  },
  {
    name: "Brown Leather Car Duffel",
    price: 2650,
    meta: "Barrel • Buckle Straps",
    material: "calfskin",
    footnote: "Salon Exclusive",
    sales: 74,
    added: 4,
  },
];

const galleryProducts: Product[] = gallery.map((item) => {
  const entry = archiveEntries.find((candidate) => candidate.name === item.name);
  const isWatch = item.category === "watches";
  const price = entry?.price ?? (isWatch ? 4500 : 1800);

  return {
    name: item.name,
    meta: entry?.meta ?? (isWatch ? "Automatic • Swiss Movement" : "Full-Grain Leather"),
    price,
    priceLabel: `$${price.toLocaleString("en-US")}`,
    footnote: entry?.footnote ?? "Gallery Archive",
    categories: [item.category, ...(entry?.extra ?? [])],
    material: entry?.material ?? (isWatch ? "steel" : "calfskin"),
    badge: entry?.badge,
    image: item.src,
    alt: item.alt,
    sales: entry?.sales ?? 50,
    added: entry?.added ?? 9,
  };
});

const products: Product[] = [...baseProducts, ...galleryProducts];

function countCategory(key: string) {
  return String(products.filter((product) => product.categories.includes(key)).length);
}

const categories = [
  { key: "all", label: "All Pieces", count: String(products.length) },
  { key: "watches", label: "Chronographs & Watches", count: countCategory("watches") },
  { key: "bags", label: "Artisanal Bags", count: countCategory("bags") },
  { key: "limited", label: "Limited Edition", count: countCategory("limited"), accent: true },
  { key: "new", label: "New Arrivals", count: countCategory("new") },
];

const materials = [
  { key: "calfskin", label: "Full-Grain Calfskin" },
  { key: "titanium", label: "Titanium Grade 5" },
  { key: "steel", label: "Surgical Steel" },
  { key: "gold", label: "18k Rose Gold" },
  { key: "alligator", label: "Bespoke Alligator" },
];

const sortLabels: Record<string, string> = {
  curator: "Curator’s Pick",
  "price-desc": "Price: High to Low",
  "price-asc": "Price: Low to High",
  newest: "Newest Release",
  bestsellers: "Best Sellers",
};

export default function ShopPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [material, setMaterial] = useState<string | null>(null);
  const [sort, setSort] = useState("curator");
  const [sortOpen, setSortOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [bouncing, setBouncing] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }

  const visibleProducts = products
    .filter((product) => {
      const haystack = `${product.name} ${product.meta} ${product.footnote}`.toLowerCase();
      const matchesQuery = query.trim() === "" || haystack.includes(query.trim().toLowerCase());
      const matchesCategory = category === "all" || product.categories.includes(category);
      const matchesMaterial = !material || product.material === material;
      return matchesQuery && matchesCategory && matchesMaterial;
    })
    .sort((a, b) => {
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "newest") return b.added - a.added;
      if (sort === "bestsellers") return b.sales - a.sales;
      return 0;
    });

  function resetCatalogue() {
    setQuery("");
    setCategory("all");
    setMaterial(null);
    setSort("curator");
    setSortOpen(false);
  }

  return (
    <Shell title="Shop">
      <div className="flex flex-col w-full">
        {/* Search & Atelier Context Bar */}
        <section className="px-margin pt-space-md pb-space-sm">
          <div className="relative flex items-center bg-surface-container-low rounded-lg p-space-xs transition-all focus-within:bg-surface-container">
            <Icon className="text-[20px] text-on-surface-variant ml-space-xs mr-space-xs select-none" name="search" />
            <input
              autoComplete="off"
              className="w-full bg-transparent text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none py-1"
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chronographs, calfskin, editions..."
              type="text"
              value={query}
            />
            <button
              aria-label="Clear Search"
              className={`${query ? "flex" : "hidden"} w-7 h-7 rounded-full bg-surface-container-highest text-on-surface-variant items-center justify-center mr-1 hover:text-primary transition-colors`}
              onClick={() => setQuery("")}
              type="button"
            >
              <Icon className="text-[16px]" name="close" />
            </button>
          </div>

          <div className="flex items-center space-x-space-xs overflow-x-auto py-space-sm scrollbar-none no-scrollbar">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase shrink-0 mr-1">
              Trending:
            </span>
            {["Tourbillon", "Weekender", "Automatic", "Crossbody"].map((suggestion) => (
              <button
                className="quick-pill shrink-0 px-space-sm py-1 bg-surface-container-low hover:bg-surface-container text-on-surface font-caption text-caption rounded-full transition-colors"
                key={suggestion}
                onClick={() => setQuery(suggestion)}
                type="button"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </section>

        {/* Interactive Category Horizontal Strip */}
        <section className="px-margin pb-space-sm">
          <div className="flex items-center space-x-space-xs overflow-x-auto no-scrollbar py-1">
            {categories.map((item) => {
              const active = category === item.key;
              return (
                <button
                  className={`category-chip shrink-0 px-space-md py-2 font-label-caps text-label-caps uppercase tracking-wider rounded-none transition-all ${
                    active
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                  }`}
                  key={item.key}
                  onClick={() => setCategory(item.key)}
                  type="button"
                >
                  {item.label}{" "}
                  {item.count && (
                    <span className={`${item.accent ? "text-secondary font-bold" : "opacity-60"} text-[10px] ml-1`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Filter & Sort Control Bar */}
        <section className="px-margin py-space-sm flex items-center justify-between bg-surface-container-lowest shadow-sm mb-space-sm">
          <div className="flex items-center space-x-space-sm">
            <button
              className="flex items-center space-x-1 py-1.5 px-space-sm bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors rounded-none"
              onClick={() => setDrawerOpen(true)}
              type="button"
            >
              <Icon className="text-[18px]" name="tune" />
              <span className="font-label-caps text-label-caps uppercase">Filter</span>
              <span
                className={`w-1.5 h-1.5 rounded-full bg-secondary ml-1 ${material ? "" : "hidden"}`}
              />
            </button>

            <div className="relative" ref={sortRef}>
              <button
                className="flex items-center space-x-1 py-1.5 px-space-sm text-on-surface hover:text-primary transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setSortOpen((open) => !open);
                }}
                type="button"
              >
                <span className="font-caption text-caption text-on-surface-variant">Sort:</span>
                <span className="font-label-caps text-label-caps uppercase font-semibold text-primary">
                  {sortLabels[sort]}
                </span>
                <Icon className="text-[16px]" name="expand_more" />
              </button>

              {sortOpen && (
                <div className="absolute left-0 top-full mt-2 w-52 bg-surface-container-lowest shadow-xl z-30 py-1">
                  {Object.entries(sortLabels).map(([key, label]) => (
                    <button
                      className="sort-option w-full text-left px-space-md py-2 text-on-surface hover:bg-surface-container-low font-body-md text-body-md flex items-center justify-between"
                      key={key}
                      onClick={() => {
                        setSort(key);
                        setSortOpen(false);
                      }}
                      type="button"
                    >
                      <span>{label}</span>
                      {sort === key && <Icon className="text-[16px] text-primary" name="check" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <span className="font-caption text-caption text-on-surface-variant">
            {visibleProducts.length} {visibleProducts.length === 1 ? "Timepiece" : "Timepieces"} &
            Leather
          </span>
        </section>

        {/* Luxury Product Grid */}
        <section className="px-margin py-space-xs">
          <div className="grid grid-cols-2 gap-x-space-sm gap-y-space-lg">
            {visibleProducts.map((product) => (
              <article className="product-item flex flex-col group" key={product.name}>
                <div className="relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden">
                  <Link className="block w-full h-full" href={`/product/${productSlug(product.name)}`}>
                    <img
                      alt={product.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src={product.image}
                    />
                    {product.badge && (
                      <div className="absolute top-2 left-2">
                        <span
                          className={`px-2 py-0.5 font-label-caps text-[9px] uppercase tracking-widest ${product.badge.className}`}
                        >
                          {product.badge.text}
                        </span>
                      </div>
                    )}
                  </Link>
                  <button
                    aria-label={`Add ${product.name} to Bag`}
                    className={`quick-add-btn absolute bottom-2 right-2 w-9 h-9 bg-surface-container-lowest/90 backdrop-blur-md text-on-surface flex items-center justify-center hover:bg-primary hover:text-on-primary shadow-sm transition-all ${
                      bouncing === product.name ? "scale-125 bg-primary text-on-primary" : ""
                    }`}
                    onClick={() => {
                      setBouncing(product.name);
                      setTimeout(() => setBouncing(null), 220);
                      showToast("Added to Collection Bag");
                    }}
                    type="button"
                  >
                    <Icon className="text-[18px]" name="add" />
                  </button>
                </div>

                <div className="pt-space-xs flex flex-col flex-1">
                  <span className="font-label-caps text-[9px] text-on-surface-variant uppercase tracking-widest">
                    {product.meta}
                  </span>
                  <h2 className="font-headline-sm text-[1.05rem] text-on-surface font-normal line-clamp-1 mt-0.5">
                    {product.name}
                  </h2>
                  <div className="mt-auto pt-1 flex items-baseline justify-between">
                    <span className="font-price-lg text-title font-medium text-on-surface">
                      {product.priceLabel}
                    </span>
                    <span
                      className={`font-caption text-[11px] ${
                        product.categories.includes("limited")
                          ? "text-secondary font-medium"
                          : "text-on-surface-variant"
                      }`}
                    >
                      {product.footnote}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Empty Search State */}
          {visibleProducts.length === 0 && (
            <div className="py-space-xl flex flex-col items-center text-center px-margin">
              <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center text-on-surface-variant mb-space-sm">
                <Icon className="text-[24px]" name="search_off" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">No pieces uncovered</h3>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mt-1">
                Our master craftsmen haven’t shaped a piece matching this query yet. Adjust your
                search or browse our catalog.
              </p>
              <button
                className="mt-space-md px-space-md py-2 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider"
                onClick={resetCatalogue}
                type="button"
              >
                Reset Catalogue View
              </button>
            </div>
          )}
        </section>

        {/* Load More / Infinite Scroll Museum Indicator */}
        <section className="px-margin pt-space-lg pb-space-2xl flex flex-col items-center text-center">
          <div className="w-8 h-8 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant animate-spin mb-space-xs">
            <Icon className="text-[16px]" name="sync" />
          </div>
          <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
            Displaying {visibleProducts.length} of {products.length} Archive Creations
          </span>
          <button
            className="mt-space-sm px-space-lg py-2.5 bg-surface-container-lowest hover:bg-surface-container text-primary font-label-caps text-label-caps uppercase tracking-widest shadow-sm transition-colors"
            onClick={() => showToast("Extended archive request sent to the curator.")}
            type="button"
          >
            Request Archive Extended Catalog
          </button>
        </section>

        {/* Filter Drawer Modal Overlay */}
        <div
          className={`fixed inset-0 bg-primary/40 backdrop-blur-xs z-50 transition-opacity duration-300 ${
            drawerOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            className={`absolute bottom-0 inset-x-0 bg-surface-container-lowest max-h-[85vh] overflow-y-auto flex flex-col rounded-t-xl transform transition-transform duration-300 ${
              drawerOpen ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <div className="sticky top-0 bg-surface-container-lowest px-margin py-space-md flex items-center justify-between border-b border-surface-container-high z-10">
              <div>
                <span className="font-label-caps text-[9px] uppercase tracking-widest text-on-surface-variant">
                  Atelier Curations
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Refine Selection</h3>
              </div>
              <button
                aria-label="Close filters"
                className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface"
                onClick={() => setDrawerOpen(false)}
                type="button"
              >
                <Icon className="text-[20px]" name="close" />
              </button>
            </div>

            <div className="p-margin space-y-space-md">
              <div>
                <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider mb-2">
                  Noble Material
                </label>
                <div className="grid grid-cols-2 gap-space-xs">
                  {materials.map((option) => {
                    const active = material === option.key;
                    return (
                      <button
                        className={`filter-pill-opt px-space-sm py-2 font-caption text-caption flex items-center justify-between active:scale-95 transition-all ${
                          active ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface"
                        }`}
                        key={option.key}
                        onClick={() => setMaterial(active ? null : option.key)}
                        type="button"
                      >
                        <span>{option.label}</span>
                        <Icon
                          className={`text-[14px] checkmark ${active ? "opacity-100" : "opacity-0"}`}
                          name="check"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider mb-2">
                  Watch Case Proportions
                </label>
                <div className="flex items-center space-x-space-xs">
                  {["38mm", "39mm", "41mm", "43mm+"].map((size) => (
                    <button
                      className={`flex-1 py-1.5 font-caption text-caption text-center ${
                        size === "39mm"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                      }`}
                      key={size}
                      type="button"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider mb-2">
                  Atelier Palette
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    aria-label="Noir Deep Black"
                    className="w-8 h-8 rounded-full bg-black ring-2 ring-primary ring-offset-2"
                    type="button"
                  />
                  <button
                    aria-label="Espresso Brown"
                    className="w-8 h-8 rounded-full bg-[#5C4033] ring-1 ring-surface-container"
                    type="button"
                  />
                  <button
                    aria-label="Caramel Tan"
                    className="w-8 h-8 rounded-full bg-[#C68B59] ring-1 ring-surface-container"
                    type="button"
                  />
                  <button
                    aria-label="Slate Titanium"
                    className="w-8 h-8 rounded-full bg-[#708090] ring-1 ring-surface-container"
                    type="button"
                  />
                  <button
                    aria-label="Ivory Porcelain"
                    className="w-8 h-8 rounded-full bg-[#E5E0D8] ring-1 ring-surface-container"
                    type="button"
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-surface-container-lowest p-margin border-t border-surface-container-high flex items-center space-x-space-sm z-10">
              <button
                className="flex-1 py-3 bg-surface-container-low hover:bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-wider text-center"
                onClick={() => setMaterial(null)}
                type="button"
              >
                Reset
              </button>
              <button
                className="flex-1 py-3 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider text-center"
                onClick={() => setDrawerOpen(false)}
                type="button"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Toast Micro-Interaction Notification */}
        <aside
          className={`fixed bottom-20 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-space-md py-2 rounded-full shadow-2xl flex items-center space-x-2 z-50 pointer-events-none transition-opacity duration-300 ${
            toast ? "opacity-100" : "opacity-0"
          }`}
        >
          <Icon className="text-[16px] text-secondary-fixed" name="check_circle" />
          <span className="font-caption text-caption uppercase tracking-wider">{toast}</span>
        </aside>
      </div>
    </Shell>
  );
}

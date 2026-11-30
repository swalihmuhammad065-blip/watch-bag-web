"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { useToast } from "@/components/Toast";
import { useCart } from "@/lib/cart";
import { products, moneyShort, type Product } from "@/lib/products";

const pills = [
  { key: "all", label: "All Editions" },
  { key: "watches", label: "Chronographs" },
  { key: "bags", label: "Leatherwork" },
  { key: "limited", label: "Limited (1/50)" },
];

export default function HomePage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [lookbookOpen, setLookbookOpen] = useState(false);
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [activePill, setActivePill] = useState("all");
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();
  const { add } = useCart();

  const curated = useMemo(() => {
    const base = products;
    if (activePill === "watches") return base.filter((product) => product.category === "watches");
    if (activePill === "bags") return base.filter((product) => product.category === "bags");
    if (activePill === "limited") return base.filter((product) => product.tags.includes("limited"));
    return base;
  }, [activePill]);

  useEffect(() => {
    if (!lookbookOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLookbookOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lookbookOpen]);

  function scrollCarousel(direction: number) {
    trackRef.current?.scrollBy({ left: direction * 290, behavior: "smooth" });
  }

  return (
    <Shell title="Home">
      <div className="flex flex-col w-full selection:bg-primary selection:text-on-primary">
        {/* Brand Epigraph & Announcement Scrim */}
        <section className="w-full bg-surface-container-low px-margin py-3 text-center flex items-center justify-center space-x-2">
          <Icon className="text-[14px] text-secondary" name="workspace_premium" />
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
            Genève • Paris • Complimentary Bespoke White-Glove Delivery
          </span>
        </section>

        {/* Editorial Hero Section */}
        <section className="relative w-full overflow-hidden bg-primary text-on-primary">
          <div className="relative w-full h-[520px] sm:h-[600px] flex flex-col justify-end p-margin pb-10">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-55 scale-100 transition-transform duration-1000 ease-out"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBsdFfzQasnkPkzS0JaD48FIRZvXhvbHa2r0zn6mtXpW9ujfPVKTtWLUyHDVcKA-B_pTVnIBQX-BeD2TkpQGgM7zyasEBnRuyLAa91NqgrjvldQERdM5xxrbgigHcY72irbADSmgEcY4Hcu8-qaHzBIQ_oSUIRqSUndl8TBT5OVI7jTfK6o14ajd35k3H-ctjpD9vjwGl10C-QYsITZd3LFl-GJaVtffe_0CSonr8h7')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
            <div className="relative z-10 flex flex-col max-w-xl space-y-4">
              <div className="flex items-center space-x-2">
                <span className="inline-block w-6 h-[1px] bg-secondary-fixed" />
                <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-[0.22em]">
                  Automne / Hiver 2024
                </span>
              </div>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile tracking-tight text-on-primary leading-tight font-light">
                The Timeless Collection
              </h2>
              <p className="font-body-md text-body-md text-on-primary-container max-w-sm font-light leading-relaxed">
                Mechanical precision harmonized with hand-stitched Florentine calfskin. Instruments
                made to outlive generations.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  className="h-12 px-7 bg-on-primary text-primary font-label-caps text-label-caps uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 hover:bg-surface-dim active:scale-95 shadow-lg"
                  href="/shop"
                >
                  <span>Explore Collection</span>
                  <Icon className="text-[16px]" name="arrow_forward" />
                </Link>
                <button
                  className="h-12 px-6 bg-transparent text-on-primary font-label-caps text-label-caps uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 hover:bg-primary-container/40 active:scale-95"
                  onClick={() => setLookbookOpen(true)}
                  type="button"
                >
                  <Icon className="text-[16px] text-secondary-fixed" name="menu_book" />
                  <span>View Lookbook</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Lookbook Modal Overlay */}
        {lookbookOpen && (
          <div
            className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-md flex items-center justify-center p-margin animate-fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLookbookOpen(false);
            }}
          >
            <div
              aria-labelledby="lookbook-title"
              aria-modal="true"
              className="bg-surface text-on-surface w-full max-w-md p-6 shadow-2xl relative animate-scale-in max-h-[85vh] overflow-y-auto"
              role="dialog"
            >
              <div className="flex items-center justify-between pb-4">
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                    Archive Folio
                  </span>
                  <h3 className="font-headline-sm text-headline-sm" id="lookbook-title">
                    Autumn / Winter Edition
                  </h3>
                </div>
                <button
                  aria-label="Close lookbook"
                  className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary"
                  onClick={() => setLookbookOpen(false)}
                  type="button"
                >
                  <Icon className="text-[20px]" name="close" />
                </button>
              </div>
              <div className="w-full h-52 bg-surface-container-high relative mb-4 overflow-hidden">
                <img
                  alt="Bespoke watchmaker hands calibrating a balance spring with micro-tweezers under warm tungsten light in a Geneva atelier, cinematic close-up editorial, monochromatic palette."
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA4mE2wPwmOzmEG2wersHuLY6S2vdWBuFLaKbW9-oVXIMflRyKp6TovrEdsdRTSe_3F1NjMK0Q8S9a1Pt1ER4sHwUdPJg8z9Rnp8SHUqIIcs7RU6KogPS9BuAhkegRMhdl_0QBWKd-9Rqn9UzgPNHZlZRgvWV9K7RZS9XJGJTyOUcd4B21ilbbQa5Zf5T1FqG_9QDuDkCWyhjHaIzKtVzikuS-CHvM2zprWRF-cGsQ"
                />
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                A private glance at master horologists and leather artisans at work between Geneva
                and Florence. 42 curated plates of uncompromising craft.
              </p>
              <Link
                className="w-full h-11 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                href="/contact"
              >
                <span>Request the Monograph</span>
                <Icon className="text-[16px]" name="arrow_forward" />
              </Link>
            </div>
          </div>
        )}

        {/* Curated Categories Grid */}
        <section className="w-full px-margin py-10 space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant block mb-1">
                Curation
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                The Atelier Houses
              </h3>
            </div>
            <Link
              className="font-label-caps text-label-caps uppercase tracking-wider text-primary flex items-center space-x-1 group"
              href="/shop"
            >
              <span>Full Index</span>
              <Icon className="text-[14px] transition-transform group-hover:translate-x-0.5" name="chevron_right" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              className="group relative block overflow-hidden bg-surface-container-low transition-all duration-500 shadow-sm hover:shadow-xl"
              href="/shop"
            >
              <div className="w-full aspect-[4/5] relative overflow-hidden bg-surface-container-high">
                <img
                  alt="Editorial studio photograph of an ultra-thin Swiss luxury tourbillon watch resting on raw black slate. Sapphire crystal reflection, rose gold hands, high contrast, monochrome and warm metallic hues, pristine luxury product shot."
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5TQkHG4GMc4RAw-JLqS3N80O-HQfPFgxxm1OxbAPGYeLzEDGD5V6Agz3aefX6WeacatRj-wz7346XLgV2GluKr9WlpqiC8HiLCVp8npMWhtdHS5A_-Di_sBwnbOyyhtftOTL6O_IEZJZii0p-z6ZSUivJ-7vD7fxzVY_dUj7ButuPjEMsh_I3SYYwGqUmw_uKdUCYNah_vzrGpiKoaxhwVJEna3U8dLQRWSuwjNHV"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-on-primary flex flex-col justify-end">
                  <span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-[0.2em] mb-1">
                    Mechanical Complications
                  </span>
                  <h4 className="font-headline-sm text-headline-sm text-on-primary font-normal mb-1">
                    Haute Horlogerie
                  </h4>
                  <p className="font-caption text-caption text-surface-container-highest line-clamp-1 mb-3">
                    Hand-finished tourbillons, skeletonized calibers, 72h power reserves.
                  </p>
                  <div className="flex items-center space-x-1 text-on-primary font-label-caps text-[10px] tracking-widest uppercase">
                    <span>Enter Collection</span>
                    <Icon
                      className="text-[13px] transition-transform group-hover:translate-x-1"
                      name="arrow_forward"
                    />
                  </div>
                </div>
              </div>
            </Link>

            <Link
              className="group relative block overflow-hidden bg-surface-container-low transition-all duration-500 shadow-sm hover:shadow-xl"
              href="/shop"
            >
              <div className="w-full aspect-[4/5] relative overflow-hidden bg-surface-container-high">
                <img
                  alt="Editorial product photograph of a handcrafted dark espresso Italian leather weekender duffel bag and a sleek leather briefcase on travertine marble steps. Golden afternoon sunlight raking across pristine saddle stitching and solid hand-buffed brass buckles."
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6yxvr1XOQPD7h27u3cSHJXUTqDnS0bQsljrrLYvxmF59Tldt02kBXvaz3su8db7H7x3x6jEnbnAw3lPFbaeSeuUAtYVWR8Q3T8obcpcBrmODSva0_vxIpQ-ebn0nNcJOiloCyCImZh80lU9B3t0-q-_08zGCqvI_ib3mygZKTL-L_U30BGcGnRzebq2bXirlKk1xVXCQkyAM4Gclo8l6xyjuVjQR3f9hcuua7C-AW"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-on-primary flex flex-col justify-end">
                  <span className="font-label-caps text-label-caps text-secondary-fixed uppercase tracking-[0.2em] mb-1">
                    Tuscan Leatherworks
                  </span>
                  <h4 className="font-headline-sm text-headline-sm text-on-primary font-normal mb-1">
                    Maroquinerie
                  </h4>
                  <p className="font-caption text-caption text-surface-container-highest line-clamp-1 mb-3">
                    Vegetable-tanned calfskin, hand-waxed linen stitching, brass closures.
                  </p>
                  <div className="flex items-center space-x-1 text-on-primary font-label-caps text-[10px] tracking-widest uppercase">
                    <span>Enter Collection</span>
                    <Icon
                      className="text-[13px] transition-transform group-hover:translate-x-1"
                      name="arrow_forward"
                    />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Curated Collection Carousel Header & Filter Pills */}
        <section className="w-full px-margin pt-4 pb-2">
          <div className="flex flex-col space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant block">
                  Hand-Selected
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Signature Acquisitions
                </h3>
              </div>
              <div className="flex space-x-1">
                <button
                  aria-label="Previous Item"
                  className="w-9 h-9 flex items-center justify-center bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors"
                  onClick={() => scrollCarousel(-1)}
                  type="button"
                >
                  <Icon className="text-[18px]" name="west" />
                </button>
                <button
                  aria-label="Next Item"
                  className="w-9 h-9 flex items-center justify-center bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors"
                  onClick={() => scrollCarousel(1)}
                  type="button"
                >
                  <Icon className="text-[18px]" name="east" />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar text-on-surface">
              {pills.map((pill) => (
                <button
                  aria-pressed={activePill === pill.key}
                  className={`px-3.5 py-2 min-h-[36px] font-label-caps text-label-caps uppercase tracking-widest transition-all ${
                    activePill === pill.key
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                  }`}
                  key={pill.key}
                  onClick={() => setActivePill(pill.key)}
                  type="button"
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Horizontal Carousel */}
        <section className="w-full overflow-hidden py-3">
          <div
            className="flex gap-4 px-margin overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
            ref={trackRef}
          >
            {curated.map((product: Product) => (
              <div
                className="snap-start shrink-0 w-[275px] sm:w-[300px] flex flex-col bg-surface-container-lowest shadow-sm hover:shadow-lg transition-all duration-300"
                key={product.slug}
              >
                <div className="relative w-full aspect-square bg-surface-container-low overflow-hidden group">
                  <Link
                    aria-label={`View ${product.name}`}
                    className="block w-full h-full"
                    href={`/product/${product.slug}`}
                  >
                    <img
                      alt={product.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      decoding="async"
                      loading="lazy"
                      src={product.image}
                    />
                  </Link>
                  <button
                    aria-pressed={Boolean(saved[product.slug])}
                    aria-label={
                      saved[product.slug]
                        ? `Remove ${product.name} from your curation list`
                        : `Save ${product.name} to your curation list`
                    }
                    className="wishlist-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-primary transition-all shadow-sm"
                    onClick={() => {
                      const isSaved = !saved[product.slug];
                      setSaved((prev) => ({ ...prev, [product.slug]: isSaved }));
                      toast(
                        isSaved
                          ? "Piece saved to your private curation list."
                          : "Item removed from your curation list.",
                      );
                    }}
                    type="button"
                  >
                    <Icon
                      className="text-[16px]"
                      fill={saved[product.slug] ? 1 : 0}
                      name={saved[product.slug] ? "bookmark" : "bookmark_border"}
                    />
                  </button>
                  {product.badge && (
                    <div
                      className={`absolute top-3 left-3 px-2 py-0.5 font-label-caps text-[9px] uppercase tracking-wider ${product.badge.className}`}
                    >
                      {product.badge.text}
                    </div>
                  )}
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
                  <div>
                    <div className="flex items-center space-x-1 text-secondary mb-1">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Icon
                          aria-hidden="true"
                          className="text-[14px]"
                          fill={product.rating - star >= 1 ? 1 : product.rating - star >= 0.5 ? 0.5 : 0}
                          key={star}
                          name={product.rating - star >= 1 ? "star" : "star_half"}
                        />
                      ))}
                      <span className="font-caption text-[11px] text-on-surface-variant ml-1">
                        ({product.reviews})
                      </span>
                    </div>
                    <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant block">
                      {product.line}
                    </span>
                    <h4 className="font-title text-title text-on-surface font-semibold tracking-tight">
                      <Link className="hover:text-primary transition-colors" href={`/product/${product.slug}`}>
                        {product.name}
                      </Link>
                    </h4>
                    <p className="font-caption text-caption text-on-surface-variant line-clamp-1 mt-0.5">
                      {product.detail}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t-0">
                    <div className="flex flex-col">
                      <span className="font-caption text-[10px] uppercase text-on-surface-variant">
                        Acquisition
                      </span>
                      <span className="font-price-lg text-price-lg font-medium text-primary">
                        {moneyShort(product.price)}
                      </span>
                    </div>
                    <button
                      className="quick-add-btn h-11 px-4 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider flex items-center space-x-1.5 hover:bg-on-surface-variant transition-colors active:scale-95"
                      onClick={() => {
                        add(product.slug);
                        toast(`${product.name} added to your bag.`);
                      }}
                      type="button"
                    >
                      <Icon className="text-[15px]" name="shopping_bag" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {curated.length === 0 && (
              <p className="font-body-md text-body-md text-on-surface-variant px-margin">
                No pieces in this edition yet — try another filter.
              </p>
            )}
          </div>
        </section>

        {/* Best Sellers Showcase */}
        <section className="w-full px-margin py-10 bg-surface-container-low my-6">
          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
                Distinction & Heritage
              </span>
            </div>
            <div className="flex flex-col space-y-2">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-normal">
                The Connoisseur's Choice
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant font-light">
                Pieces that hold permanent gallery records and grace the wrists and voyages of the
                world's most astute collectors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 bg-surface-container-lowest p-6 flex flex-col justify-between space-y-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-surface-container-high text-on-surface font-label-caps text-[9px] uppercase tracking-wider">
                    Geneva Seal Standard
                  </span>
                  <span className="font-caption text-caption text-on-surface-variant">
                    COSC Chronometer Certified
                  </span>
                </div>
                <div className="relative w-full h-56 bg-surface-container overflow-hidden">
                  <img
                    alt="Exhibition view of watch movement mechanics with Geneva stripes, blued screws, polished perlage, gold gear train, captured with high micro photographic clarity."
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDle9l4aC3fLaw1EhHZXfUAp2Zd9qgPhBXp4JFxXMAZ7E3XkTq_bCG0ZX_IDHIcPgceNiw26eNJ0ilTgiuLLlby8p42kHL0AeNPdXulQOQiz6eUwhbuSnZMouM6f810vfZyQ49h4AObAu1WBoU8WxgNsdQpey6GicfMhCJkfqnbqfGouvt5P4W6rjOtmBtbychwaD1KtnwLjfUJYfa4UfyXjv7PuR9P-DK1UwoUqA-_"
                  />
                </div>
                <div className="space-y-2">
                  <blockquote className="font-headline-sm text-headline-sm text-on-surface font-light italic">
                    “An unwavering synthesis of classical watchmaking restraint and contemporary
                    ergonomic precision.”
                  </blockquote>
                  <span className="font-caption text-caption uppercase text-on-surface-variant block tracking-wider">
                    — Revue Horlogère Suisse, Vol. 88
                  </span>
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col justify-between space-y-4">
                <div className="bg-surface-container-lowest p-5 flex items-start space-x-4 shadow-sm">
                  <div className="w-10 h-10 bg-surface-container-high text-primary flex items-center justify-center shrink-0">
                    <Icon className="text-[22px]" name="verified" />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <h5 className="font-title text-title text-on-surface font-medium">
                      Geneva Seal Certification
                    </h5>
                    <p className="font-caption text-caption text-on-surface-variant">
                      Every component is hand-chamfered, polished, and tested over a rigorous 28-day
                      thermal cycle.
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-5 flex items-start space-x-4 shadow-sm">
                  <div className="w-10 h-10 bg-surface-container-high text-primary flex items-center justify-center shrink-0">
                    <Icon className="text-[22px]" name="spa" />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <h5 className="font-title text-title text-on-surface font-medium">
                      Tuscan Vegetable Tanning
                    </h5>
                    <p className="font-caption text-caption text-on-surface-variant">
                      Slow-tanned for 60 days using natural chestnut and mimosa tannins, building a
                      rich personalized patina over time.
                    </p>
                  </div>
                </div>

                <div className="bg-primary text-on-primary p-5 flex flex-col justify-between space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-widest">
                      Private Appointment
                    </span>
                    <Icon className="text-[18px] text-secondary-fixed" name="calendar_month" />
                  </div>
                  <p className="font-body-md text-body-md text-surface-container-highest">
                    Consult with our horologists in the Geneva Salon or arrange a private salon
                    viewing in Paris.
                  </p>
                  <Link
                    className="h-10 px-4 bg-on-primary text-primary font-label-caps text-label-caps uppercase tracking-wider flex items-center justify-center space-x-2 self-start transition-opacity hover:opacity-90"
                    href="/contact"
                  >
                    <span>Reserve Salon Consultation</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Luxury Brand Story Vignette */}
        <section className="w-full px-margin py-12 flex flex-col space-y-8">
          <div className="w-full flex flex-col items-center text-center space-y-3">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.24em]">
              Since 1984
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-normal max-w-md">
              Forty Years of Silent Mastery Between Geneva and Paris
            </h3>
            <div className="w-12 h-[1px] bg-outline-variant my-2" />
          </div>

          <div className="relative w-full h-72 sm:h-96 overflow-hidden bg-surface-container">
            <img
              alt="Black and white archival style fine art photograph of a master artisan hand-carving leather bevels in an old stone atelier with high arched windows overlooking the Rhône River in Geneva."
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGL0wlBrhR_nY1sYsBhlR27OxDBr2ULcoJYBM1M5-dqg5Iw093hWmS5zN1oHoU4ALFyoBZdcP2Uvib-CLjuIoMq0eDo4WefM_BVjS6tfr4VykSJxaQDSgthWY690aDGpEv7NvYId9hTes8E36DJCF7rZlX-3EcPOnCDvKp-zWy9Mv04_IPzVwzTFzWmIvrthgtCLcNnYE_ZiPcn_vvIkNAEQQZvqCkNHXYP8La6SnA"
            />
            <div className="absolute inset-0 bg-primary/25" />
            <div className="absolute bottom-4 left-4 right-4 bg-surface/90 backdrop-blur-md p-4 max-w-md shadow-lg">
              <p className="font-body-md text-body-md text-on-surface font-light italic">
                “We make neither accessories nor instruments. We construct mechanical heirlooms
                that carry memory through centuries.”
              </p>
              <span className="font-label-caps text-[9px] uppercase tracking-wider text-on-surface-variant block mt-2">
                Laurent & Éléonore Mercier — Master Founders
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 py-4 text-center bg-surface-container-lowest shadow-sm">
            <div className="p-3">
              <span className="font-headline-sm text-headline-sm text-primary block">340+</span>
              <span className="font-label-caps text-[9px] uppercase tracking-wider text-on-surface-variant">
                Hours Per Caliber
              </span>
            </div>
            <div className="p-3 bg-surface-container-low/50">
              <span className="font-headline-sm text-headline-sm text-primary block">100%</span>
              <span className="font-label-caps text-[9px] uppercase tracking-wider text-on-surface-variant">
                Traceable Provenance
              </span>
            </div>
            <div className="p-3">
              <span className="font-headline-sm text-headline-sm text-primary block">50 Yr</span>
              <span className="font-label-caps text-[9px] uppercase tracking-wider text-on-surface-variant">
                Movement Warranty
              </span>
            </div>
          </div>
        </section>

        {/* VIP Concierge Newsletter & Boutique Footer */}
        <footer className="w-full bg-primary text-on-primary px-margin pt-12 pb-16 space-y-10">
          <div className="flex flex-col space-y-4 max-w-lg">
            <div className="flex items-center space-x-2">
              <Icon className="text-[16px] text-secondary-fixed" name="mail" />
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary-fixed">
                The Atelier Dispatch
              </span>
            </div>
            <h4 className="font-headline-sm text-headline-sm text-on-primary font-light">
              Privileged Access to Private Allocations
            </h4>
            <p className="font-body-md text-body-md text-on-primary-container font-light">
              Receive confidential invitations to preview limited reference releases prior to
              public catalogue publication.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-2 pt-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
                toast("Bespoke allocation request lodged successfully.");
              }}
            >
              <input
                className="h-12 px-4 bg-primary-container text-on-primary placeholder:text-on-primary-container/70 font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-secondary-fixed w-full"
                placeholder="Enter your email address"
                required
                type="email"
              />
              <button
                className="h-12 px-6 bg-on-primary text-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-surface-dim transition-colors whitespace-nowrap active:scale-95"
                type="submit"
              >
                Request Access
              </button>
            </form>
            <span
              className={`${subscribed ? "" : "hidden "}text-secondary-fixed font-caption text-caption`}
            >
              Your invitation inquiry has been received. Our concierge will reach out within 24
              hours.
            </span>
          </div>

          <div className="w-full h-[1px] bg-primary-container" />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {[
              { icon: "verified_user", label: "Certified Provenance" },
              { icon: "flight_takeoff", label: "Insured Global Courier" },
              { icon: "handyman", label: "Lifetime Servicing" },
              { icon: "lock", label: "Bespoke Escrow" },
            ].map((badge) => (
              <div className="flex items-center space-x-2 text-on-primary-container" key={badge.label}>
                <Icon className="text-[18px]" name={badge.icon} />
                <span className="font-label-caps text-[9px] uppercase tracking-wider">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-8 pt-4">
            <div className="space-y-3">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary-fixed block">
                Salons
              </span>
              <ul className="space-y-2 font-caption text-caption text-on-primary-container">
                {["Geneva — Rue du Rhône 42", "Paris — Place Vendôme 18", "London — New Bond Street 8", "Tokyo — Ginza 6-Chome"].map(
                  (salon) => (
                    <li key={salon}>
                      <Link className="hover:text-on-primary transition-colors" href="/contact">
                        {salon}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="space-y-3">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary-fixed block">
                Boutique
              </span>
              <ul className="space-y-2 font-caption text-caption text-on-primary-container">
                <li>
                  <Link className="hover:text-on-primary transition-colors" href="/shop">
                    Haute Horlogerie
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-on-primary transition-colors" href="/shop">
                    Maroquinerie Fine
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-on-primary transition-colors" href="/contact">
                    Bespoke Commissions
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-on-primary transition-colors" href="/contact">
                    Authentication Registry
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-on-primary-container font-caption text-caption gap-4">
            <div className="flex items-center space-x-3">
              <span className="text-on-primary font-medium tracking-widest font-label-caps text-[10px]">
                ATELIER GENÈVE • PARIS
              </span>
              <span>© 1984–2024. All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-1 text-on-primary hover:text-secondary-fixed transition-colors">
                <Icon className="text-[14px]" name="public" />
                <span>USD ($)</span>
              </button>
              <Link className="hover:text-on-primary transition-colors" href="#">
                Legal Terms
              </Link>
              <Link className="hover:text-on-primary transition-colors" href="#">
                Privacy Folio
              </Link>
            </div>
          </div>
        </footer>

      </div>
    </Shell>
  );
}

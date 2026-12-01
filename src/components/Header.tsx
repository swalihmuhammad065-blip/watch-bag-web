"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { useAmbientAudio } from "./AmbientAudio";
import Icon from "./Icon";
import { isActivePath, primaryNav } from "./nav";

type HeaderProps = {
  title: string;
  eyebrow?: string;
  back?: boolean;
  showBag?: boolean;
};

export default function Header({ title, eyebrow = "Collection", back = false, showBag = true }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { count, hydrated } = useCart();
  const wishlist = useWishlist();
  const { playing, toggle } = useAmbientAudio();

  function goBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/95 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="mx-auto w-full max-w-7xl h-16 px-margin flex items-center justify-between gap-3">
        <div className="flex items-center space-x-space-xs shrink-0 min-w-0">
          {back && (
            <button
              aria-label="Return to previous view"
              className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              onClick={goBack}
              type="button"
            >
              <Icon name="arrow_back_ios_new" className="text-[20px]" />
            </button>
          )}
          <Link
            aria-label="Axon home"
            className="flex items-center gap-space-sm text-primary min-w-0"
            href="/"
          >
            <img alt="" aria-hidden="true" className="h-8 w-8 shrink-0" src="/axon-logo.svg" />
            <span className="font-headline-sm text-headline-sm tracking-[0.18em] uppercase font-medium truncate">
              Axon
            </span>
          </Link>
        </div>

        <div className="flex flex-col items-center justify-center min-w-0 text-center flex-1 lg:flex-none">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-[0.18em] whitespace-nowrap">
            {eyebrow}
          </span>
          <h1 className="font-headline-sm text-headline-sm text-on-surface tracking-tight leading-none max-w-full truncate">
            {title}
          </h1>
        </div>

        <div className="flex items-center space-x-space-xs shrink-0">
          <button
            aria-label={playing ? "Turn ambient music off" : "Turn ambient music on"}
            aria-pressed={playing}
            className={`h-11 px-2 sm:px-3 flex items-center justify-center gap-1.5 transition-colors ${
              playing ? "text-primary" : "text-on-surface-variant hover:text-primary"
            }`}
            onClick={() => void toggle()}
            title={playing ? "Ambient music on" : "Ambient music off"}
            type="button"
          >
            <Icon className="text-[19px]" name={playing ? "volume_up" : "volume_off"} />
            <span className="hidden sm:inline font-label-caps text-[10px] uppercase tracking-wider">
              Sound
            </span>
          </button>
          <Link
            aria-label="Search the catalogue"
            className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
            href="/shop"
          >
            <Icon name="search" className="text-[20px]" />
          </Link>
          {showBag && (
            <>
            <Link
              aria-label={hydrated && count > 0 ? `Boutique bag, ${count} items` : "Boutique bag, empty"}
              className="w-11 h-11 relative flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              href="/cart"
            >
              <Icon name="shopping_bag" className="text-[20px]" />
              {hydrated && count > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 bg-primary text-on-primary font-caption text-[9px] flex items-center justify-center rounded-full">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </Link>
            <Link
              aria-label={wishlist.hydrated && wishlist.count > 0 ? `Saved items, ${wishlist.count} products` : "Saved items"}
              className="w-11 h-11 relative flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              href="/saved"
            >
              <Icon name={pathname === "/saved" ? "bookmark" : "bookmark_border"} className="text-[20px]" fill={pathname === "/saved" ? 1 : 0} />
              {wishlist.hydrated && wishlist.count > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 bg-primary text-on-primary font-caption text-[9px] flex items-center justify-center rounded-full">
                  {wishlist.count > 9 ? "9+" : wishlist.count}
                </span>
              )}
            </Link>
            </>
          )}
          <Link
            aria-label="Contact your concierge"
            className="pl-space-xs hidden sm:block"
            href="/contact"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-surface-container-high bg-surface-container-low text-on-surface-variant">
              <Icon className="text-[18px]" name="account_circle" />
            </span>
          </Link>
        </div>
      </div>

      <nav
        aria-label="Primary"
        className="mx-auto hidden lg:flex h-10 max-w-7xl items-stretch justify-center gap-6 xl:gap-8 px-margin border-t border-surface-container-high overflow-x-auto no-scrollbar"
      >
        {primaryNav.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className={`relative flex items-center whitespace-nowrap font-label-caps text-label-caps uppercase tracking-[0.18em] transition-colors ${
                active ? "text-primary" : "text-on-surface-variant hover:text-primary"
              }`}
              href={item.href}
              key={item.href}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 bg-primary transition-opacity ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

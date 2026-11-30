import Link from "next/link";
import Icon from "./Icon";
import { AVATAR_URL, LOGO_URL } from "@/lib/assets";

type HeaderProps = {
  title: string;
  eyebrow?: string;
  back?: boolean;
  showBag?: boolean;
  bagCount?: number;
};

export default function Header({
  title,
  eyebrow = "Collection",
  back = false,
  showBag = true,
  bagCount = 2,
}: HeaderProps) {
  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-16 px-margin flex items-center justify-between">
        <div className="flex items-center space-x-space-xs">
          {back && (
            <button
              aria-label="Return to previous view"
              className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              onClick={() => history.back()}
              type="button"
            >
              <Icon name="arrow_back_ios_new" className="text-[20px]" />
            </button>
          )}
          <Link aria-label="Atelier Home" className="flex items-center space-x-space-sm" href="/">
            <img alt="Atelier Luxury Logo" className="h-8 w-auto object-contain" src={LOGO_URL} />
            {!back && (
              <span className="font-headline-sm text-headline-sm tracking-tight text-primary font-medium hidden sm:inline-block">
                Atelier
              </span>
            )}
          </Link>
        </div>

        <div className="flex flex-col items-center justify-center">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
            {eyebrow}
          </span>
          <h1 className="font-headline-sm text-headline-sm text-on-surface tracking-tight leading-none">
            {title}
          </h1>
        </div>

        <div className="flex items-center space-x-space-xs">
          <button
            aria-label="Search Catalogue"
            className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
            type="button"
          >
            <Icon name="search" className="text-[20px]" />
          </button>
          {showBag && (
            <Link
              aria-label="Boutique Bag"
              className="w-11 h-11 relative flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              href="/cart"
            >
              <Icon name="shopping_bag" className="text-[20px]" />
              <span className="absolute top-2 right-2 w-4 h-4 bg-primary text-on-primary font-caption text-[9px] flex items-center justify-center rounded-full">
                {bagCount}
              </span>
            </Link>
          )}
          <div className="pl-space-xs">
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-surface-container-high"
              src={AVATAR_URL}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

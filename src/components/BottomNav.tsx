"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const items = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/shop", label: "Shop", icon: "watch" },
  { href: "/gallery", label: "Gallery", icon: "photo_library" },
  { href: "/product-details", label: "Details", icon: "auto_awesome" },
  { href: "/cart", label: "Cart", icon: "local_mall" },
  { href: "/checkout", label: "Checkout", icon: "credit_card" },
  { href: "/contact", label: "Contact", icon: "mail" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 w-full z-50 pb-safe bg-surface/85 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.03)]"
      data-active-classes="text-primary font-medium"
    >
      <div className="h-16 px-space-xs grid grid-cols-7 items-center">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center h-12 w-full transition-colors ${
                active ? "text-primary font-medium" : "text-on-surface-variant hover:text-primary"
              }`}
              href={item.href}
              key={item.href}
            >
              <Icon name={item.icon} className="text-[20px]" />
              <span className="font-label-caps text-[9px] uppercase tracking-wider mt-1">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

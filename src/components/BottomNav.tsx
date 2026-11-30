"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import Icon from "./Icon";
import { isActivePath, mobileNav } from "./nav";

export default function BottomNav() {
  const pathname = usePathname();
  const { count, hydrated } = useCart();

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 w-full z-50 lg:hidden pb-safe bg-surface/85 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.03)]"
    >
      <div className="h-16 px-space-xs grid grid-cols-5 items-center">
        {mobileNav.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center h-14 gap-0.5 transition-colors ${
                active ? "text-primary" : "text-on-surface-variant hover:text-primary"
              }`}
              href={item.href}
              key={item.href}
            >
              <span className="relative">
                <Icon
                  className={`text-[21px] ${active ? "font-medium" : ""}`}
                  fill={active ? 1 : 0}
                  name={item.icon}
                />
                {item.href === "/cart" && hydrated && count > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 bg-secondary-container text-on-secondary-container font-caption text-[9px] font-bold flex items-center justify-center rounded-full">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </span>
              <span className="font-label-caps text-[10px] uppercase tracking-[0.12em]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

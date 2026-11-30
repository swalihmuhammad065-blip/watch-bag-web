export type NavLink = {
  href: string;
  label: string;
  icon: string;
};

export const primaryNav: NavLink[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/shop", label: "Shop", icon: "watch" },
  { href: "/gallery", label: "Gallery", icon: "photo_library" },
  { href: "/product-details", label: "Details", icon: "diamond" },
  { href: "/cart", label: "Cart", icon: "local_mall" },
  { href: "/checkout", label: "Checkout", icon: "credit_card" },
  { href: "/contact", label: "Contact", icon: "mail" },
];

export const mobileNav: NavLink[] = primaryNav.filter((link) =>
  ["/", "/shop", "/gallery", "/cart", "/contact"].includes(link.href),
);

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/product");
  return pathname === href || pathname.startsWith(`${href}/`);
}

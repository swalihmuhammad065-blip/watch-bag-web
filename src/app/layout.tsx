import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/Toast";
import { AmbientAudioProvider } from "@/components/AmbientAudio";
import { CartProvider } from "@/lib/cart";
import { WishlistProvider } from "@/lib/wishlist";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axon — Luxury Timepieces & Leather",
  applicationName: "Axon",
  icons: { icon: "/axon-logo.svg", shortcut: "/axon-logo.svg" },
  description:
    "Mechanical precision harmonized with hand-stitched Florentine calfskin. Bespoke Swiss horology and Tuscan leather goods from Geneva and Paris.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f8f5ee",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className="light" lang="en">
      <body className="bg-surface text-on-surface antialiased flex flex-col min-h-screen selection:bg-primary selection:text-on-primary">
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="" href="https://fonts.gstatic.com" rel="preconnect" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          precedence="default"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          precedence="default"
          rel="stylesheet"
        />
        <AmbientAudioProvider>
          <CartProvider>
            <WishlistProvider>
              <ToastProvider>{children}</ToastProvider>
            </WishlistProvider>
          </CartProvider>
        </AmbientAudioProvider>
      </body>
    </html>
  );
}

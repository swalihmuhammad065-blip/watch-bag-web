"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "./products";

const STORAGE_KEY = "atelier-bag-v1";
const MAX_PER_LINE = 9;

export type CartLine = {
  key: string;
  slug: string;
  qty: number;
  options: string[];
};

type CartContextValue = {
  lines: CartLine[];
  hydrated: boolean;
  count: number;
  add: (slug: string, qty?: number, options?: string[]) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  restore: (line: CartLine) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function lineKey(slug: string, options: string[]) {
  return options.length ? `${slug}::${options.join("|")}` : slug;
}

function readStored(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartLine =>
        Boolean(entry) &&
        typeof entry.slug === "string" &&
        typeof entry.key === "string" &&
        typeof entry.qty === "number" &&
        Boolean(getProduct(entry.slug)),
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLines(readStored());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage unavailable — cart stays in memory */
    }
  }, [lines, hydrated]);

  const add = useCallback((slug: string, qty = 1, options: string[] = []) => {
    if (!getProduct(slug)) return;
    const key = lineKey(slug, options);
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        return current.map((line) =>
          line.key === key ? { ...line, qty: Math.min(MAX_PER_LINE, line.qty + qty) } : line,
        );
      }
      return [...current, { key, slug, qty: Math.min(MAX_PER_LINE, qty), options }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      current.map((line) =>
        line.key === key ? { ...line, qty: Math.max(1, Math.min(MAX_PER_LINE, qty)) } : line,
      ),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key));
  }, []);

  const restore = useCallback((line: CartLine) => {
    setLines((current) =>
      current.some((existing) => existing.key === line.key) ? current : [...current, line],
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);

  const value = useMemo(
    () => ({ lines, hydrated, count, add, setQty, remove, restore, clear }),
    [lines, hydrated, count, add, setQty, remove, restore, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}

export function useLineProduct(line: CartLine) {
  return getProduct(line.slug);
}

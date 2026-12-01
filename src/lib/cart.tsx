"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
  useSyncExternalStore,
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

type CartLineStore = Pick<CartContextValue, "add" | "setQty" | "remove"> & {
  getLine: (slug: string, options?: string[]) => CartLine | undefined;
  subscribeLine: (key: string, listener: () => void) => () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const CartLineStoreContext = createContext<CartLineStore | null>(null);
const NO_OPTIONS: string[] = [];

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
  const linesRef = useRef(lines);
  const listeners = useRef(new Map<string, Set<() => void>>());

  const commit = useCallback((update: (current: CartLine[]) => CartLine[]) => {
    const previous = linesRef.current;
    const next = update(previous);
    if (next === previous) return;
    linesRef.current = next;
    setLines(next);

    const keys = new Set([...previous.map((line) => line.key), ...next.map((line) => line.key)]);
    for (const key of keys) {
      if (previous.find((line) => line.key === key) === next.find((line) => line.key === key)) continue;
      listeners.current.get(key)?.forEach((listener) => listener());
    }
  }, []);

  useEffect(() => {
    commit(() => readStored());
    setHydrated(true);
  }, [commit]);

  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
      } catch {
        /* storage unavailable — cart stays in memory */
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [lines, hydrated]);

  const add = useCallback((slug: string, qty = 1, options: string[] = NO_OPTIONS) => {
    if (!getProduct(slug)) return;
    const key = lineKey(slug, options);
    commit((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        const nextQty = Math.min(MAX_PER_LINE, existing.qty + qty);
        if (nextQty === existing.qty) return current;
        return current.map((line) =>
          line.key === key ? { ...line, qty: nextQty } : line,
        );
      }
      return [...current, { key, slug, qty: Math.min(MAX_PER_LINE, qty), options }];
    });
  }, [commit]);

  const setQty = useCallback((key: string, qty: number) => {
    commit((current) => {
      const line = current.find((item) => item.key === key);
      if (!line) return current;
      const nextQty = Math.max(1, Math.min(MAX_PER_LINE, qty));
      if (nextQty === line.qty) return current;
      return current.map((item) => item.key === key ? { ...item, qty: nextQty } : item);
    });
  }, [commit]);

  const remove = useCallback((key: string) => {
    commit((current) => current.some((line) => line.key === key) ? current.filter((line) => line.key !== key) : current);
  }, [commit]);

  const restore = useCallback((line: CartLine) => {
    commit((current) => current.some((existing) => existing.key === line.key) ? current : [...current, line]);
  }, [commit]);

  const clear = useCallback(() => commit((current) => current.length ? [] : current), [commit]);

  const getLine = useCallback((slug: string, options: string[] = NO_OPTIONS) => {
    const key = lineKey(slug, options);
    return linesRef.current.find((line) => line.key === key);
  }, []);
  const subscribeLine = useCallback((key: string, listener: () => void) => {
    const keyListeners = listeners.current.get(key) ?? new Set<() => void>();
    keyListeners.add(listener);
    listeners.current.set(key, keyListeners);
    return () => {
      keyListeners.delete(listener);
      if (keyListeners.size === 0) listeners.current.delete(key);
    };
  }, []);

  const lineStore = useMemo(() => ({ add, setQty, remove, getLine, subscribeLine }), [add, setQty, remove, getLine, subscribeLine]);

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);

  const value = useMemo(
    () => ({ lines, hydrated, count, add, setQty, remove, restore, clear }),
    [lines, hydrated, count, add, setQty, remove, restore, clear],
  );

  return (
    <CartLineStoreContext.Provider value={lineStore}>
      <CartContext.Provider value={value}>{children}</CartContext.Provider>
    </CartLineStoreContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}

export function useCartActions(): Pick<CartContextValue, "add" | "setQty" | "remove"> {
  const store = useContext(CartLineStoreContext);
  if (!store) throw new Error("useCartActions must be used inside <CartProvider>");
  return store;
}

export function useCartLine(slug: string, options: string[] = NO_OPTIONS): CartLine | undefined {
  const store = useContext(CartLineStoreContext);
  if (!store) throw new Error("useCartLine must be used inside <CartProvider>");
  const key = lineKey(slug, options);
  const subscribe = useCallback((listener: () => void) => store.subscribeLine(key, listener), [store, key]);
  const getSnapshot = useCallback(() => store.getLine(slug, options), [store, slug, options]);
  return useSyncExternalStore(subscribe, getSnapshot, () => undefined);
}

export function useLineProduct(line: CartLine) {
  return getProduct(line.slug);
}

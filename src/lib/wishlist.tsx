"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { getProduct } from "./products";

const STORAGE_KEY = "axon-wishlist-v1";

type WishlistContextValue = {
  items: string[];
  hydrated: boolean;
  count: number;
  isSaved: (slug: string) => boolean;
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
};

type WishlistStore = {
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  subscribe: (slug: string, listener: () => void) => () => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const WishlistStoreContext = createContext<WishlistStore | null>(null);

function readStored(): string[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value)
      ? [...new Set(value.filter((slug): slug is string => typeof slug === "string" && Boolean(getProduct(slug))))]
      : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const itemsRef = useRef(items);
  const listeners = useRef(new Map<string, Set<() => void>>());

  const commit = useCallback((update: (current: string[]) => string[]) => {
    const previous = itemsRef.current;
    const next = update(previous);
    if (next === previous) return;
    itemsRef.current = next;
    setItems(next);
    const changed = new Set([...previous, ...next]);
    for (const slug of changed) {
      if (previous.includes(slug) === next.includes(slug)) continue;
      listeners.current.get(slug)?.forEach((listener) => listener());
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
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        /* Storage unavailable; saved items remain in memory. */
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [items, hydrated]);

  const toggle = useCallback((slug: string) => {
    if (!getProduct(slug)) return;
    commit((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
  }, [commit]);
  const remove = useCallback((slug: string) => commit((current) => current.includes(slug) ? current.filter((item) => item !== slug) : current), [commit]);
  const isSaved = useCallback((slug: string) => items.includes(slug), [items]);
  const value = useMemo(() => ({ items, hydrated, count: items.length, isSaved, toggle, remove }), [items, hydrated, isSaved, toggle, remove]);
  const storeIsSaved = useCallback((slug: string) => itemsRef.current.includes(slug), []);
  const subscribe = useCallback((slug: string, listener: () => void) => {
    const slugListeners = listeners.current.get(slug) ?? new Set<() => void>();
    slugListeners.add(listener);
    listeners.current.set(slug, slugListeners);
    return () => {
      slugListeners.delete(listener);
      if (slugListeners.size === 0) listeners.current.delete(slug);
    };
  }, []);
  const store = useMemo(() => ({ toggle, remove, isSaved: storeIsSaved, subscribe }), [toggle, remove, storeIsSaved, subscribe]);

  return (
    <WishlistStoreContext.Provider value={store}>
      <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
    </WishlistStoreContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return context;
}

export function useWishlistActions(): Pick<WishlistStore, "toggle" | "remove"> {
  const store = useContext(WishlistStoreContext);
  if (!store) throw new Error("useWishlistActions must be used inside <WishlistProvider>");
  return store;
}

export function useIsSaved(slug: string): boolean {
  const store = useContext(WishlistStoreContext);
  if (!store) throw new Error("useIsSaved must be used inside <WishlistProvider>");
  const subscribe = useCallback((listener: () => void) => store.subscribe(slug, listener), [store, slug]);
  const getSnapshot = useCallback(() => store.isSaved(slug), [store, slug]);
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

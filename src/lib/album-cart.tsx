"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

export type AlbumCartItem = {
  slug: string;
  name: string;
  tag: string;
  price: number;
  quantity: number;
  emoji: string;
  bg: string;
};

type AlbumCartContextValue = {
  items: AlbumCartItem[];
  add: (item: Omit<AlbumCartItem, "quantity">, quantity?: number) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
  subtotal: number;
  count: number;
};

const STORAGE_KEY = "album2026.cart.v1";

type Listener = () => void;
const listeners = new Set<Listener>();
let snapshot: AlbumCartItem[] = [];
let initialized = false;

function read(): AlbumCartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AlbumCartItem[]) : [];
  } catch {
    return [];
  }
}

function ensureInit() {
  if (initialized || typeof window === "undefined") return;
  snapshot = read();
  initialized = true;
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      snapshot = read();
      listeners.forEach((l) => l());
    }
  });
}

function commit(next: AlbumCartItem[]) {
  snapshot = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: Listener) {
  ensureInit();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  ensureInit();
  return snapshot;
}

function getServerSnapshot(): AlbumCartItem[] {
  return [];
}

const AlbumCartContext = createContext<AlbumCartContextValue | null>(null);

export function AlbumCartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const add = useCallback(
    (item: Omit<AlbumCartItem, "quantity">, quantity = 1) => {
      const idx = snapshot.findIndex((i) => i.slug === item.slug);
      if (idx >= 0) {
        const next = [...snapshot];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        commit(next);
      } else {
        commit([...snapshot, { ...item, quantity }]);
      }
    },
    [],
  );

  const remove = useCallback((slug: string) => {
    commit(snapshot.filter((i) => i.slug !== slug));
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    const next = snapshot
      .map((i) => (i.slug === slug ? { ...i, quantity } : i))
      .filter((i) => i.quantity > 0);
    commit(next);
  }, []);

  const clear = useCallback(() => commit([]), []);

  const value = useMemo<AlbumCartContextValue>(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const count = items.reduce((s, i) => s + i.quantity, 0);
    return { items, subtotal, count, add, remove, setQuantity, clear };
  }, [items, add, remove, setQuantity, clear]);

  return (
    <AlbumCartContext.Provider value={value}>
      {children}
    </AlbumCartContext.Provider>
  );
}

export function useAlbumCart(): AlbumCartContextValue {
  const ctx = useContext(AlbumCartContext);
  if (!ctx) throw new Error("useAlbumCart must be used inside AlbumCartProvider");
  return ctx;
}

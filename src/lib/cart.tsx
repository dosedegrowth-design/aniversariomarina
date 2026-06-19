"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Size } from "./products";

export type CartItem = {
  slug: string;
  name: string;
  edition: string;
  size: Size;
  price: number;
  quantity: number;
  primary: string;
  secondary: string;
};

type CartContextValue = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  remove: (slug: string, size: Size) => void;
  setQuantity: (slug: string, size: Size, quantity: number) => void;
  clear: () => void;
  subtotal: number;
  count: number;
};

const STORAGE_KEY = "vestecopa.cart.v1";

type Listener = () => void;
const listeners = new Set<Listener>();
let snapshot: CartItem[] = [];
let initialized = false;

function read(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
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

function commit(next: CartItem[]) {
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

function getServerSnapshot(): CartItem[] {
  return [];
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const add = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      const idx = snapshot.findIndex(
        (i) => i.slug === item.slug && i.size === item.size,
      );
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

  const remove = useCallback((slug: string, size: Size) => {
    commit(snapshot.filter((i) => !(i.slug === slug && i.size === size)));
  }, []);

  const setQuantity = useCallback(
    (slug: string, size: Size, quantity: number) => {
      const next = snapshot
        .map((i) =>
          i.slug === slug && i.size === size ? { ...i, quantity } : i,
        )
        .filter((i) => i.quantity > 0);
      commit(next);
    },
    [],
  );

  const clear = useCallback(() => commit([]), []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const count = items.reduce((s, i) => s + i.quantity, 0);
    return { items, subtotal, count, add, remove, setQuantity, clear };
  }, [items, add, remove, setQuantity, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

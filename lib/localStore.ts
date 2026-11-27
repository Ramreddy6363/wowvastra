"use client";
import { useSyncExternalStore } from "react";

function makeStore<T>(key: string, empty: T) {
  const listeners = new Set<() => void>();
  let cache: { raw: string | null; value: T } = { raw: null, value: empty };
  const read = (): T => {
    if (typeof window === "undefined") return empty;
    let raw: string | null = null;
    try { raw = window.localStorage.getItem(key); } catch { /* storage blocked */ }
    if (raw === cache.raw) return cache.value;
    let value = empty;
    try { value = raw ? (JSON.parse(raw) as T) : empty; } catch { value = empty; }
    cache = { raw, value };
    return value;
  };
  const write = (v: T) => { try { window.localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ } listeners.forEach((l) => l()); };
  const subscribe = (cb: () => void) => { listeners.add(cb); window.addEventListener("storage", cb); return () => { listeners.delete(cb); window.removeEventListener("storage", cb); }; };
  return { use: () => useSyncExternalStore(subscribe, read, () => empty), read, write };
}

const emptyIds: string[] = [];
const wl = makeStore<string[]>("wv-wishlist", emptyIds);
export const useWishlist = () => {
  const ids = wl.use();
  const toggle = (id: string) => wl.write(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return { ids, toggle };
};

const emptyCart: { id: string; qty: number }[] = [];
const ct = makeStore<{ id: string; qty: number }[]>("wv-cart", emptyCart);
export const useCart = () => {
  const lines = ct.use();
  return {
    lines,
    add: (id: string) => ct.write(lines.some((l) => l.id === id) ? lines.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...lines, { id, qty: 1 }]),
    setQty: (id: string, qty: number) => ct.write(qty <= 0 ? lines.filter((l) => l.id !== id) : lines.map((l) => (l.id === id ? { ...l, qty } : l))),
    remove: (id: string) => ct.write(lines.filter((l) => l.id !== id)),
  };
};

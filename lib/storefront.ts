import { collections, products } from "@/content/products";
import type { Collection, Product } from "./types";

export interface StorefrontClient {
  getCollection(handle: string): Promise<{ collection: Collection; products: Product[] } | null>;
  getProduct(handle: string): Promise<Product | null>;
  search(query: string): Promise<Product[]>;
  listCollections(): Promise<Collection[]>;
  related(handle: string, n?: number): Promise<Product[]>;
}

/** Mock adapter. Swap for a Shopify Storefront API adapter that implements StorefrontClient. */
export const mockStorefront: StorefrontClient = {
  async getCollection(handle) {
    const collection = collections.find((c) => c.handle === handle);
    if (!collection) return null;
    const list = products.filter((p) => p.collections.includes(handle));
    return { collection, products: list.length ? list : products };
  },
  async getProduct(handle) { return products.find((p) => p.handle === handle) ?? null; },
  async search(q) { const t = q.trim().toLowerCase(); return t ? products.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(t)) : []; },
  async listCollections() { return collections; },
  async related(handle, n = 4) { return products.filter((p) => p.handle !== handle).slice(0, n); },
};

export const storefront: StorefrontClient = mockStorefront;

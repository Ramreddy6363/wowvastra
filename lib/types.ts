export type Product = { id: string; handle: string; name: string; category: string; image: string; images?: string[]; price?: number; soldOut?: boolean; colour?: string; description?: string; collections: string[] };
export type Collection = { handle: string; title: string; image: string };
export type CartLine = { productId: string; quantity: number };
export type Cart = { lines: CartLine[] };
export type Store = { id: string; city: string; name: string; address: string; phone: string; hours: string; image: string; mapsUrl: string };
export type PressItem = { id: string; publication: string; headline: string; image: string; href: string };

import type { Product } from "@/lib/types";

const i = (f: string) => `/images/${f}`;
const base: [string, string, string, string, number?][] = [
  ["ivory-embroidered-lehenga", "Ivory Embroidered Lehenga", "Lehenga", "lehenga-ivory.jpg", 725000],
  ["lilac-sequin-lehenga", "Lilac Sequin Lehenga", "Lehenga", "lehenga-lilac.jpg"],
  ["gold-zari-lehenga", "Gold Zari Lehenga", "Lehenga", "gold-lehenga.webp", 640000],
  ["velvet-evening-lehenga", "Velvet Evening Lehenga", "Lehenga", "p-velvet-lehenga.webp", 560000],
  ["rose-anarkali", "Rose Anarkali", "Kurta Set", "rose-anarkali.webp", 148000],
  ["saffron-festive-lehenga", "Saffron Festive Lehenga", "Lehenga", "lehenga-orange.jpg", 395000],
  ["ivory-pearl-lehenga", "Ivory Pearl Lehenga", "Lehenga", "hr-ivory.jpg"],
  ["sage-organza-lehenga", "Sage Organza Lehenga", "Lehenga", "lehenga-green.jpg", 485000],
  ["peach-couture-lehenga", "Peach Couture Lehenga", "Lehenga", "hr-peach.jpg", 520000],
  ["blush-pearl-gown", "Blush Pearl Gown", "Gown", "p-pearl-dress.webp"],
  ["marigold-lehenga-set", "Marigold Lehenga Set", "Lehenga", "lehenga-yellow.jpg", 312000],
  ["lilac-draped-saree", "Lilac Draped Saree", "Saree", "lilac-saree.webp", 168000],
  ["crimson-bridal-lehenga", "Crimson Bridal Lehenga", "Lehenga", "lehenga-red.jpg"],
  ["ivory-anarkali-gown", "Ivory Anarkali Gown", "Gown", "p-anarkali-gown.webp", 168000],
  ["banarasi-skirt-set", "Banarasi Skirt Set", "Fusion Wear", "p-banarasi-skirt.webp", 98000],
  ["co-ord-set", "Printed Co-ord Set", "Fusion Wear", "p-coord.webp", 64000],
  ["kanchipuram-saree", "Kanchipuram Silk Saree", "Saree", "p-kanchipuram.webp", 245000],
  ["blush-saree", "Blush Draped Saree", "Saree", "saree-pink.jpg"],
  ["navy-saree", "Navy Zari Saree", "Saree", "saree-navy.jpg", 132000],
  ["ivory-sherwani-set", "Ivory Sherwani Set", "Sherwani Set", "ivory-sherwani.webp", 285000],
  ["silk-kurta-set", "Silk Kurta Set", "Kurta Set", "p-men-silk.webp", 92000],
  ["chikankari-kids-set", "Chikankari Kids Set", "Kidswear", "p-kids-chikankari.webp", 36000],
];

export const products: Product[] = base.map(([handle, name, category, image, price], n) => ({
  id: `p${n + 1}`, handle, name, category, image: i(image), price,
  soldOut: n === 3, colour: "Ivory",
  description: "Hand-finished in our atelier with intricate embroidery and a considered silhouette.",
  collections: [n < 12 ? "lehengas" : category === "Lehenga" ? "lehengas" : category === "Saree" ? "sarees" : category === "Sherwani Set" ? "sherwanis" : category === "Fusion Wear" ? "fusion-wear" : category === "Kidswear" ? "kidswear" : "all", "new-arrivals", "all"],
}));

export const collections = [
  { handle: "lehengas", title: "Lehengas", image: i("lehenga-red.jpg") }, { handle: "sarees", title: "Sarees", image: i("saree-pink.jpg") },
  { handle: "sherwanis", title: "Sherwanis", image: i("ivory-sherwani.webp") }, { handle: "fusion-wear", title: "Fusion Wear", image: i("p-coord.webp") },
  { handle: "kidswear", title: "Kidswear", image: i("p-kids-chikankari.webp") }, { handle: "new-arrivals", title: "New Arrivals", image: i("hero-arch.jpg") },
  { handle: "jewellery", title: "Jewellery", image: i("detail-red.jpg") }, { handle: "becoming", title: "Becoming", image: i("p-velvet-lehenga.webp") },
];

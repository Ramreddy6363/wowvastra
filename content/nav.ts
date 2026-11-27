export const tabs = ["Couture", "Jewellery", "Accessories"] as const;

export type NavItem = { label: string; href: string; accent?: boolean; mega?: { collections: string[]; occasions: string[]; categories: string[]; promo: { image: string; title: string; href: string } } };

const megaWomen = {
  collections: ["Bridal Couture", "Luxe Pret", "Festive Edit", "Fusion Wear"],
  occasions: ["Wedding", "Sangeet", "Reception", "Festive"],
  categories: ["Lehengas", "Sarees", "Kurta Sets", "Gowns"],
  promo: { image: "/images/lehenga-bridal.jpg", title: "Bridal Couture", href: "/collections/lehengas" },
};
const megaMen = {
  collections: ["Groom Edit", "Wedding Guest", "Festive Edit", "Everyday"],
  occasions: ["Wedding", "Sangeet", "Reception", "Festive"],
  categories: ["Sherwani Sets", "Kurta Sets", "Bandhgalas", "Koti Sets"],
  promo: { image: "/images/ivory-sherwani.webp", title: "The Groom Edit", href: "/collections/sherwanis" },
};
const megaCollections = {
  collections: ["Luxe Pret 2026", "Mijwan 2026", "Becoming", "Muse Edits"],
  occasions: ["Bridal", "Cocktail", "Day wear", "Gifting"],
  categories: ["Women", "Men", "Kids", "Jewellery"],
  promo: { image: "/images/p-velvet-lehenga.webp", title: "Becoming", href: "/collections/becoming" },
};

export const nav: NavItem[] = [
  { label: "New Arrivals", href: "/collections/new-arrivals", accent: true },
  { label: "Women", href: "/collections/lehengas", mega: megaWomen },
  { label: "Men", href: "/collections/sherwanis", mega: megaMen },
  { label: "Collections", href: "/collections/lehengas", mega: megaCollections },
  { label: "Jewellery", href: "/collections/jewellery" },
  { label: "Stars of WV", href: "/pages/press" },
  { label: "WV Vows", href: "/collections/lehengas" },
  { label: "Runways", href: "/pages/runways" },
  { label: "About Us", href: "/pages/about-the-house" },
];

export const popularSearches = ["Lehengas", "Kurta Sets", "Sarees", "Fusion Wear", "Sherwani Sets"];

export const footerColumns = [
  { title: "The Company", links: [["About Us", "/pages/about-the-house"], ["Press", "/pages/press"], ["Sustainability", "/pages/sustainability"], ["Couture Process", "/pages/couture-process"], ["Runways", "/pages/runways"], ["Association", "/pages/associations"], ["Career", "/pages/contact"]] },
  { title: "Need Help", links: [["Contact Us", "/pages/contact"], ["Visit Store", "/pages/store-location"], ["Shipping", "/pages/delivery-and-shipping"], ["FAQ's", "/pages/faqs"], ["Profile", "/account/login"]] },
  { title: "Legal", links: [["Privacy & Cookies", "/pages/privacy"], ["Fees And Payment", "/pages/fees-and-payment"], ["Term And Condition", "/pages/terms-and-condition"]] },
] as const;

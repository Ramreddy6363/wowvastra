const i = (f: string) => `/images/${f}`;
export const heroSlides = [
  { image: i("generated-1.webp"), title: "Exclusive Designer Wear", pos: "50% 35%" },
  { image: i("hero-arch.jpg"), title: "Luxe Pret 2026", pos: "50% 35%" },
  { image: i("lehenga-lilac.jpg"), title: "Mijwan 2026", pos: "50% 30%" },
  { image: i("lehenga-bridal.jpg"), title: "Bridal Couture", pos: "50% 30%" },
  { image: i("p-velvet-lehenga.webp"), title: "Becoming", pos: "50% 40%" },
  { image: i("saree-navy.jpg"), title: "The Saree Edit", pos: "50% 30%" },
  { image: i("ivory-sherwani.webp"), title: "The Menswear Edit", pos: "50% 30%" },
  { image: i("p-couple.webp"), title: "Wedding Season", pos: "50% 30%" },
  { image: i("saree-pink.jpg"), title: "Festive Edit", pos: "50% 30%" },
];
export const curated = [
  { label: "Lehenga", image: i("lehenga-red.jpg"), href: "/collections/lehengas" },
  { label: "Fusion Wear", image: i("p-coord.webp"), href: "/collections/fusion-wear" },
  { label: "Sherwanis", image: i("ivory-sherwani.webp"), href: "/collections/sherwanis" },
  { label: "Sarees", image: i("lilac-saree.webp"), href: "/collections/sarees" },
];
export const jewellery = [
  { label: "Necklace", image: i("pearl-cape.webp") }, { label: "Handchain", image: i("detail-red.jpg") }, { label: "Rings", image: i("p-pearl-dress.webp") },
  { label: "Men's Jewellery", image: i("p-men-silk.webp") }, { label: "Earrings", image: i("hr-sage.jpg") }, { label: "Bracelets", image: i("fabric-stack.jpg") },
];
export const luminousVideos = [
  { src: "/videos/luminous.mp4", poster: i("detail-red.jpg"), label: "Luminous couture film" },
  { src: "/videos/jewel.mp4", poster: i("hero-black-gold.webp"), label: "Jewellery film" },
];
export const vows = [
  { src: "/videos/story-saree.mp4", poster: i("lehenga-green.jpg") }, { src: "/videos/jewel.mp4", poster: i("lehenga-yellow.jpg") },
  { src: "/videos/luminous.mp4", poster: i("lehenga-ivory.jpg") }, { src: "/videos/becoming.mp4", poster: i("p-velvet-lehenga.webp") },
  { src: "/videos/story-saree.mp4", poster: i("p-couple.webp") }, { src: "/videos/jewel.mp4", poster: i("p-father-son.webp") },
];
export const muses = [
  { name: "The Rose Edit", image: i("hr-red.jpg"), h: 468 }, { name: "The Sage Edit", image: i("p-pearl-dress.webp"), h: 548 },
  { name: "The Lilac Edit", image: i("hr-pink.jpg"), h: 468 }, { name: "The Saffron Edit", image: i("hr-orange.jpg"), h: 397 },
  { name: "The Ivory Edit", image: i("hr-sage.jpg"), h: 468 }, { name: "The Peach Edit", image: i("hr-peach.jpg"), h: 548 },
];
export const processSteps = [
  { title: "Initial Consultation", body: "We listen to your vision, occasion and style preferences before the design begins, in the atelier or online.", video: "/videos/luminous.mp4", poster: i("gold-lehenga.webp") },
  { title: "Measurements", body: "Our master tailors take detailed measurements, in person or over a video call, so every line sits exactly as it should.", video: "/videos/story-saree.mp4", poster: i("saree-mint.jpg") },
  { title: "Design Process", body: "Your design is sketched, fabrics and embroidery are chosen, and artisans begin the hand work, with progress shared along the way.", video: "/videos/becoming.mp4", poster: i("p-kanchipuram.webp") },
  { title: "Delivery", body: "Finished pieces are fitted, finished and delivered insured, with a final alteration appointment if you need one.", video: "/videos/jewel.mp4", poster: i("lehenga-red.jpg") },
];

// TODO(content): only the first image is the founder; the other four are stand-ins until real photos are supplied.
export const founderSlides = [
  { src: i("founder-smrutha-portrait.webp"), alt: "Smrutha Santhosh, founder of Wow Vastra" },
  { src: i("hr-sage.jpg"), alt: "Wow Vastra couture look in sage" }, { src: i("hr-ivory.jpg"), alt: "Wow Vastra couture look in ivory" },
  { src: i("hr-pink.jpg"), alt: "Wow Vastra couture look in rose" }, { src: i("lehenga-lilac.jpg"), alt: "Wow Vastra lehenga in lilac" },
];

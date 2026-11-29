import type { PressItem, Store } from "@/lib/types";
const i = (f: string) => `/images/${f}`;

// TODO(content): every item below is placeholder copy and imagery. Replace with real content.
export const stores: Store[] = [
  ["Mumbai", "Wow Vastra Bridal Store, Mumbai", "hr-ivory.jpg", "+91 00000 00000", "11AM - 7PM"],
  ["Mumbai", "Wow Vastra Diffusion Store, Mumbai", "gold-lehenga.webp", "+91 00000 00000", "11AM - 7PM"],
  ["Mumbai", "Wow Vastra Couture & Jewellery Store, Mumbai", "lehenga-bridal.jpg", "+91 00000 00000", "11AM - 10PM"],
  ["Delhi", "Wow Vastra Flagship Store, Delhi", "hero-arch.jpg", "+91 00000 00000", "11AM - 8PM"],
  ["Dubai", "Wow Vastra Global Store, Dubai", "generated-1.webp", "+971 00 000 0000", "10AM - 10PM"],
  ["Hyderabad", "Wow Vastra Diffusion Store, Hyderabad", "lehenga-lilac.jpg", "+91 00000 00000", "11AM - 8PM"],
].map(([city, name, f, phone, hours], n) => ({ id: `s${n}`, city, name, address: `Showroom address line, locality, ${city}`, phone, hours, image: i(f), mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(city)}` }));
export const press: PressItem[] = [
  ["Magazine name", "Wow Vastra unveils its latest bridal collection", "hero-arch.jpg"], ["Magazine name", "How a family label became a complete-look destination", "generated-2.webp"],
  ["Magazine name", "Handloom revival: the artisans behind the weave", "hr-sage.jpg"], ["Newspaper name", "The lehenga edit: colours of the season", "lehenga-green.jpg"],
  ["Magazine name", "Inside the studio: a day in couture", "generated.webp"], ["Magazine name", "Heirloom velvet makes a comeback", "p-velvet-lehenga.webp"],
].map(([publication, headline, f], n) => ({ id: `pr${n}`, publication, headline, image: i(f), href: "/pages/press" }));
export const associations = [
  { title: "Partner One", text: "A short description of this collaboration and what it brought to the House. Placeholder copy.", image: i("generated-1.webp") },
  { title: "Partner Two", text: "A short description of this collaboration and what it brought to the House. Placeholder copy.", image: i("hr-pink.jpg") },
  { title: "Wow Vastra x Partner Three", text: "A short description of this collaboration and what it brought to the House. Placeholder copy.", image: i("hr-orange.jpg") },
  { title: "Wow Vastra x Partner Four, 2019", text: "A short description of this collaboration and what it brought to the House. Placeholder copy.", image: i("lehenga-yellow.jpg") },
  { title: "Wow Vastra x Partner Five, 2019", text: "A short description of this collaboration and what it brought to the House. Placeholder copy.", image: i("hr-red.jpg") },
  { title: "Wow Vastra x Partner Six, 2018", text: "A short description of this collaboration and what it brought to the House. Placeholder copy.", image: i("lehenga-lilac.jpg") },
];
export const sustainability = [
  { title: "Artisan Welfare Society", text: "Supporting traditional crafts and the women and girls who keep them alive, through education and employment.", image: i("gold-lehenga.webp") },
  { title: "Hand Embroidery Revival", text: "A decade of backing Indian craft communities, modernising traditional embroidery while keeping its character.", image: i("lehenga-lilac.jpg") },
];
export const faqs = [
  ["DIRECTLY FROM THE CUSTOMER", "Yes, it is always advisable to register so that helps you in easily tracking your orders."],
  ["HOW DO I REGISTER?", "To register, enter your mobile number along with your country code and click on 'Send OTP'. Once received, enter the same to register successfully."],
  ["DO I HAVE TO DISCLOSE MY E-MAIL ID AND PHONE NUMBER FOR REGISTRATION?", "Email id and mobile numbers are mandatory fields so we can send you regular updates about your orders over the mail or inform you over the phone."],
  ["IS MY PERSONAL INFORMATION SECURE AT YOUR WEBSITE?", "Yes, any information you share is secure on our website."],
  ["HOW TO ORDER ONLINE?", "Once you have chosen your products, add them to your cart by clicking on 'Add to Cart'. Register or sign in, fill in the delivery details and select your delivery method. Complete the payment information, then review your order and submit it."],
  ["ARE THERE ANY CHARGES FOR REGISTRATION?", "No, our registration process is completely free."],
  ["HOW DO I GET A NEW PASSWORD?", "If you have forgotten your password, simply click on 'Forgot password' and you will be redirected to an email where you can reset your password."],
  ["CAN I EDIT MY PERSONAL INFORMATION?", "Log on to our website and click on 'My Account' to change your personal details or shipping address."],
  ["I AM BASED OUT OF INDIA AND I WANT TO PLACE AN ORDER FOR A DELIVERY IN INDIA. IS IT POSSIBLE?", "Yes, shipping within India is free and you can follow the regular steps to place your order."],
  ["CAN IT BE POSSIBLE TO MAKE CUSTOM FITTING GARMENT?", "Only for few outfits we offer customisation in terms of fit, colour etc. You can read about the same by clicking on our customisation link."],
  ["WHAT HAPPENS IF MERCHANDISE ORDERED IS OUT OF STOCK?", "If you are interested in buying a product that is out of stock on the website please mail or call us and we can notify you once the product is available for order again."],
  ["CAN I CANCEL AN ORDER?", "An order once placed cannot be cancelled. Kindly contact our support team for queries concerning the same."],
  ["DO YOU DELIVER OUT OF INDIA?", "Yes, we deliver in all the major countries. The shipping charges will vary as per your order and location."],
];
export const runways = [
  { title: "Fashion Week 2026", video: "/videos/becoming.mp4", poster: i("generated-1.webp") }, { title: "Mijwan 2026", video: "/videos/luminous.mp4", poster: i("lehenga-green.jpg") },
  { title: "Paris Couture Week 2026", video: "/videos/story-saree.mp4", poster: i("p-velvet-lehenga.webp") }, { title: "Signature Show", video: "/videos/jewel.mp4", poster: i("gold-lehenga.webp") },
  { title: "Dubai Show", video: "/videos/becoming.mp4", poster: i("hr-red.jpg") }, { title: "Bridal Couture 2024", video: "/videos/luminous.mp4", poster: i("lehenga-bridal.jpg") },
];
export const writeTo = [
  ["For business related queries:", "info@wowvastra.com"], ["For career opportunities:", "careers@wowvastra.com"], ["For press related queries:", "press@wowvastra.com"],
  ["For Bridal Appointments:", "Mumbai: store@wowvastra.com / Delhi: delhi@wowvastra.com / Hyderabad: hyd@wowvastra.com"],
  ["Operating & Registered Address:", "Studio address line, locality, city — pin code"], ["For order related queries:", "Orders: orders@wowvastra.com / Feedback: support@wowvastra.com"],
];

export const siteConfig = {
  brandName: "Razi Chai Powder",
  tagline: "Strong Taste, Rich Aroma",
  phone: "+918122405598",
  whatsapp: "918122405598",
  email: "razichai26@gmail.com",
  instagram: "saad_hustle26",
  address: "174/B, 46th Street, Rahmath Nagar East, Palayamkottai, Tirunelveli – 627011",
  businessHours: "Morning to Evening",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.239234!2d77.7322!3d8.7307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNDMnNTAuNSJOIDc3wrA0Myc1Ni4wIkU!5e0!3m2!1sen!2sin!4v1",
};

export const paymentMethods = [
  "UPI (GPay, PhonePe, Paytm)",
  "Cash on delivery (COD)",
  "Bank transfer",
  "Pay on WhatsApp",
];

const teaPlaceholder = "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400";
// Use your uploaded photos: set these in .env.local or paste image URLs here (e.g. from Imgur, Google Drive direct link, or after copying files to public/products/)
const productImage50g = typeof process !== "undefined" && process.env?.NEXT_PUBLIC_PRODUCT_50G_IMAGE ? process.env.NEXT_PUBLIC_PRODUCT_50G_IMAGE : "/products/50g.png";
const productImage100g = typeof process !== "undefined" && process.env?.NEXT_PUBLIC_PRODUCT_100G_IMAGE ? process.env.NEXT_PUBLIC_PRODUCT_100G_IMAGE : "/products/100g.png";
const productImage250g = typeof process !== "undefined" && process.env?.NEXT_PUBLIC_PRODUCT_250G_IMAGE ? process.env.NEXT_PUBLIC_PRODUCT_250G_IMAGE : "/products/250g.png";
export const productPacks = [
  { id: "50g", weight: "50g", price: 40, image: productImage50g, imageFallback: teaPlaceholder },
  { id: "100g", weight: "100g", price: 75, image: productImage100g, imageFallback: teaPlaceholder },
  { id: "250g", weight: "250g", price: 185, image: productImage250g, imageFallback: teaPlaceholder },
  { id: "500g", weight: "500g", price: 370, image: "/products/500g.jpg", imageFallback: "https://images.unsplash.com/photo-1556679343-c7306c6916f7?w=400" },
  { id: "1kg", weight: "1kg", price: 700, image: "/products/1kg.jpg", imageFallback: "https://images.unsplash.com/photo-1563822249369-2c5ca2462819?w=400" },
] as const;

export const deliveryConfig = {
  bulkFreeDeliveryAbove: 5000,
  localFreeDeliveryRadius: "3 km",
  deliveryCoverage: "Delivering across Tamil Nadu · Shipping all over India",
  subscriptionCta: "Get tea delivered monthly at a discounted price.",
  moneyBackLine: "Not satisfied? Contact us within 3 days.",
};

export const whatsappOrderUrl = (message: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

export const wholesaleFormEndpoint = process.env.NEXT_PUBLIC_WHOLESALE_FORM_ENDPOINT || "https://formspree.io/f/xjvnqkzp";

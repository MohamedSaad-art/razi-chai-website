import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { productPacks, deliveryConfig } from "@/lib/config";
import ProductImage from "@/components/ProductImage";

const sellingPoints = [
  "Strong tea taste",
  "Fresh aroma",
  "Quality blended tea",
  "Hygienically packed",
  "No added artificial colour",
  { text: "Colourless tea option available", highlight: true },
  { text: "Strong colour tea option available", highlight: true },
];

export const metadata = {
  title: `Products – ${siteConfig.brandName}`,
  description: "Premium Chai Powder pack sizes and prices. Strong taste, rich aroma.",
};

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl md:text-4xl text-razi-burgundy mb-2">Our Product</h1>
      <p className="text-razi-brown/90 mb-10">Premium Chai Powder (Strong Milk Tea Blend)</p>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="relative aspect-square max-w-md rounded-xl overflow-hidden bg-razi-cream border border-razi-burgundy/10">
          <ProductImage
            src={productPacks[2].image}
            fallback={productPacks[2].imageFallback}
            alt="Razi Chai Powder 250g"
            fill
            className="object-contain p-4"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-razi-maroon mb-4">Pack sizes & price</h2>
          <ul className="space-y-2 mb-6">
            {productPacks.map((pack) => (
              <li key={pack.id} className="flex justify-between py-2 border-b border-razi-burgundy/10">
                <span className="font-medium">{pack.weight}</span>
                <span className="text-razi-gold font-semibold">₹{pack.price}</span>
              </li>
            ))}
          </ul>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">Selling points</h2>
          <ul className="space-y-1 text-razi-brown/90">
            {sellingPoints.map((point, i) => {
              const text = typeof point === "string" ? point : point.text;
              const highlight = typeof point === "object" && point.highlight;
              return (
                <li key={i} className={`flex items-center gap-2 ${highlight ? "font-bold text-razi-burgundy" : ""}`}>
                  <span className="text-razi-gold">✓</span> {text}
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm font-semibold text-razi-burgundy bg-razi-gold/20 rounded-lg px-3 py-2">
            Available in both <strong>colourless</strong> and <strong>coloured</strong> powder. Specify your choice when ordering.
          </p>
          <section className="mt-6 rounded-xl border border-razi-burgundy/10 bg-white p-4">
            <h3 className="font-semibold text-razi-maroon mb-2">Taste & aroma</h3>
            <ul className="space-y-1 text-sm text-razi-brown/90 italic">
              <li>Deep reddish-brown colour</li>
              <li>Strong earthy aroma</li>
              <li>Smooth finish</li>
            </ul>
          </section>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-razi-maroon mb-4">Before & after brewing</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-razi-cream border border-razi-burgundy/10">
            <Image src="https://images.unsplash.com/photo-1556679343-c7306c6916f7?w=600" alt="Dry tea powder" fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
            <p className="absolute bottom-0 left-0 right-0 bg-black/60 py-2 text-center text-xs text-white">Dry tea powder</p>
          </div>
          <div className="relative aspect-square rounded-xl overflow-hidden bg-razi-cream border border-razi-burgundy/10">
            <Image src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600" alt="Brewed tea" fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
            <p className="absolute bottom-0 left-0 right-0 bg-black/60 py-2 text-center text-xs text-white">Final strong tea</p>
          </div>
        </div>
        <p className="mt-2 text-center text-sm text-razi-brown/80">Replace with your own photos (before-brewing.jpg, after-brewing.jpg in public/) for a custom look.</p>
      </section>

      <section className="mb-8 rounded-xl border border-razi-burgundy/20 bg-white p-3 text-center">
        <p className="text-sm font-semibold text-razi-burgundy">{deliveryConfig.moneyBackLine}</p>
      </section>

      <section className="bg-razi-cream/50 rounded-xl p-6 md:p-8">
        <h2 className="text-xl font-semibold text-razi-maroon mb-3">Brewing instructions</h2>
        <ol className="list-decimal list-inside space-y-2 text-razi-brown/90">
          <li>Boil water and add 1–2 teaspoons of Razi Chai Powder per cup.</li>
          <li>Add milk and sugar to taste.</li>
          <li>Let it simmer for 2–3 minutes on low heat.</li>
          <li>Strain and serve hot for the best taste.</li>
        </ol>
      </section>

      <div className="mt-10 text-center">
        <Link href="/order" className="inline-block bg-razi-burgundy text-razi-cream px-6 py-3 rounded-lg font-semibold hover:bg-razi-maroon transition">
          Order Now
        </Link>
      </div>
    </div>
  );
}

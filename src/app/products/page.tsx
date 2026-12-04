import Link from "next/link";
import { siteConfig, productPacks } from "@/lib/config";
import ProductImage from "@/components/ProductImage";

export const metadata = {
  title: `Products – ${siteConfig.brandName}`,
  description: "Premium Chai Powder pack sizes and prices. Strong taste, rich aroma.",
};

export default function ProductsPage() {
  const pack100 = productPacks.find((p) => p.id === "100g")!;
  const pack250 = productPacks.find((p) => p.id === "250g")!;
  const pack500 = productPacks.find((p) => p.id === "500g")!;

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-block bg-razi-gold/20 text-razi-burgundy text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-razi-gold/40 mb-3">
          Official Pack Packaging
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-razi-burgundy mb-3">Our Products</h1>
        <p className="text-lg text-razi-brown/90">
          Strong milk tea powder freshly packed for real taste and natural aroma.
        </p>
      </div>

      {/* Official Packaging Showcase: 100g, 250g & 500g */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 100g Product Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-razi-burgundy/15 overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300">
            <div className="relative aspect-[3/4] max-h-[420px] bg-gradient-to-b from-razi-cream/70 to-white p-6 flex items-center justify-center">
              <ProductImage
                src={pack100.image}
                fallback={pack100.imageFallback}
                alt="Razi Chai Powder 100g packaging"
                fill
                className="object-contain p-3 drop-shadow-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority
              />
              <span className="absolute top-4 left-4 bg-razi-maroon text-razi-gold text-xs font-bold px-3 py-1 rounded-full shadow">
                Daily Pack
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between border-t border-razi-burgundy/10">
              <div className="mb-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-razi-burgundy">Net Weight: 100g</h3>
                  <span className="font-serif text-2xl font-bold text-razi-gold">₹{pack100.price}</span>
                </div>
              </div>
              <Link
                href="/order"
                className="block text-center bg-razi-burgundy text-razi-cream py-3 rounded-xl font-semibold hover:bg-razi-maroon transition shadow"
              >
                Order 100g Pack →
              </Link>
            </div>
          </div>

          {/* 250g Product Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-razi-burgundy/15 overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300">
            <div className="relative aspect-[3/4] max-h-[420px] bg-gradient-to-b from-razi-cream/70 to-white p-6 flex items-center justify-center">
              <ProductImage
                src={pack250.image}
                fallback={pack250.imageFallback}
                alt="Razi Chai Powder 250g packaging"
                fill
                className="object-contain p-3 drop-shadow-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority
              />
              <span className="absolute top-4 left-4 bg-razi-burgundy text-razi-gold text-xs font-bold px-3 py-1 rounded-full shadow">
                Popular Retail Pack
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between border-t border-razi-burgundy/10">
              <div className="mb-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-razi-burgundy">Net Weight: 250g</h3>
                  <span className="font-serif text-2xl font-bold text-razi-gold">₹{pack250.price}</span>
                </div>
              </div>
              <Link
                href="/order"
                className="block text-center bg-razi-burgundy text-razi-cream py-3 rounded-xl font-semibold hover:bg-razi-maroon transition shadow"
              >
                Order 250g Pack →
              </Link>
            </div>
          </div>

          {/* 500g Product Card */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-razi-gold/60 overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300">
            <div className="relative aspect-[3/4] max-h-[420px] bg-gradient-to-b from-razi-cream/70 to-white p-6 flex items-center justify-center">
              <ProductImage
                src={pack500.image}
                fallback={pack500.imageFallback}
                alt="Razi Chai Powder 500g packaging"
                fill
                className="object-contain p-3 drop-shadow-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority
              />
              <span className="absolute top-4 left-4 bg-razi-gold text-razi-maroon text-xs font-bold px-3 py-1 rounded-full shadow">
                Best Value Pack
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between border-t border-razi-burgundy/10">
              <div className="mb-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-razi-burgundy">Net Weight: 500g</h3>
                  <span className="font-serif text-2xl font-bold text-razi-gold">₹{pack500.price}</span>
                </div>
              </div>
              <Link
                href="/order"
                className="block text-center bg-razi-gold text-razi-maroon py-3 rounded-xl font-bold hover:bg-razi-cream transition shadow"
              >
                Order 500g Pack →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-razi-cream/50 rounded-2xl p-6 md:p-8 border border-razi-burgundy/10">
        <h2 className="font-serif text-2xl font-bold text-razi-maroon mb-4">How to Brew Razi Chai</h2>
        <ol className="list-decimal list-inside space-y-2 text-razi-brown/90">
          <li>Boil water and add 1–2 teaspoons of Razi Chai Powder per cup.</li>
          <li>Add milk and sugar to taste.</li>
          <li>Let it simmer for 2–3 minutes on low heat.</li>
          <li>Strain and serve hot for the best taste.</li>
        </ol>
      </section>
    </div>
  );
}

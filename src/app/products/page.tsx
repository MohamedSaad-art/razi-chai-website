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
  const pack100 = productPacks.find((p) => p.id === "100g")!;
  const pack250 = productPacks.find((p) => p.id === "250g")!;
  const pack500 = productPacks.find((p) => p.id === "500g")!;

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-serif text-3xl md:text-5xl text-razi-burgundy mb-3">Our Products</h1>
        <p className="text-lg text-razi-brown/90">
          Premium Chai Powder (Strong Milk Tea Blend) — freshly packed for the authentic taste and rich aroma.
        </p>
      </div>

      {/* Official Packaging Showcase: 100g, 250g & 500g */}
      <section className="mb-16">
        <div className="text-center mb-8">
          <span className="inline-block bg-razi-gold/20 text-razi-burgundy text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-razi-gold/40">
            Official Pack Packaging
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-razi-maroon mt-2">
            Signature Packaging Range
          </h2>
          <p className="text-sm text-razi-brown/80 mt-1 max-w-lg mx-auto">
            Available in authentic freshness-sealed pouches with batch and manufacturing details.
          </p>
        </div>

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

      {/* Detailed Specifications & Pack Sizes */}
      <div className="grid md:grid-cols-2 gap-12 mb-16 items-start">
        <div className="bg-white rounded-2xl border border-razi-burgundy/15 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-razi-maroon mb-4">All Available Pack Sizes & Pricing</h2>
          <ul className="space-y-2 mb-6">
            {productPacks.map((pack) => (
              <li key={pack.id} className="flex justify-between items-center py-2.5 border-b border-razi-burgundy/10 last:border-0">
                <span className="font-medium text-razi-brown flex items-center gap-2">
                  {pack.weight}
                  {(pack.id === "100g" || pack.id === "250g" || pack.id === "500g") && (
                    <span className="text-[11px] bg-razi-gold/20 text-razi-maroon px-2 py-0.5 rounded font-semibold">
                      Featured
                    </span>
                  )}
                </span>
                <span className="text-razi-gold font-bold text-lg">₹{pack.price}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/order"
            className="block text-center bg-razi-gold text-razi-maroon font-semibold py-2.5 rounded-lg hover:bg-razi-cream transition"
          >
            Go to Order Page
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-razi-burgundy/15 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-razi-maroon mb-3">Key Selling Points</h2>
          <ul className="space-y-2 text-razi-brown/90 mb-6">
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
          <div className="rounded-xl border border-razi-burgundy/10 bg-razi-cream/40 p-4">
            <h3 className="font-semibold text-razi-maroon mb-1">Taste & Aroma Profile</h3>
            <p className="text-sm text-razi-brown/90 italic">
              Deep reddish-brown colour · Strong earthy aroma · Smooth invigorating finish
            </p>
          </div>
        </div>
      </div>

      <section className="mb-14">
        <h2 className="text-2xl font-serif font-bold text-razi-maroon mb-2">The Traditional Chai Experience</h2>
        <p className="text-sm text-razi-brown/80 mb-6">From raw blend to a rich, aromatic frothy cup served in traditional terracotta cups.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden bg-razi-cream border border-razi-burgundy/15 shadow-md group">
            <Image
              src="/images/traditional-chai-cups.jpg"
              alt="Freshly brewed traditional chai in terracotta clay cups"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <span className="inline-block bg-razi-gold text-razi-maroon text-[11px] font-bold px-2 py-0.5 rounded shadow mb-1">Authentic Brew</span>
              <p className="text-white text-xs sm:text-sm font-medium drop-shadow">Traditional frothy milk chai with strong aroma & earthy finish</p>
            </div>
          </div>
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden bg-razi-cream border border-razi-burgundy/15 shadow-md group">
            <Image
              src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600"
              alt="Brewed hot tea"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <span className="inline-block bg-razi-burgundy text-razi-gold text-[11px] font-bold px-2 py-0.5 rounded shadow mb-1">Morning Ritual</span>
              <p className="text-white text-xs sm:text-sm font-medium drop-shadow">Strong taste, rich colour, and instant invigoration</p>
            </div>
          </div>
        </div>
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

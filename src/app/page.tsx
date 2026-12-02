import Link from "next/link";
import Image from "next/image";
import { siteConfig, productPacks, deliveryConfig, whatsappOrderUrl } from "@/lib/config";
import ProductImage from "@/components/ProductImage";

export default function HomePage() {
  return (
    <>
      {/* Warm & Inviting Hero Section with Transparent Logo & Traditional Chai Visual */}
      <section className="relative bg-gradient-to-br from-[#4a2125] via-razi-maroon to-razi-burgundy text-razi-cream min-h-[70vh] flex items-center overflow-hidden py-16 px-4">
        <div className="relative max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Brand Logo & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="relative h-28 w-72 sm:h-36 sm:w-88 md:h-44 md:w-96 mx-auto lg:mx-0 drop-shadow-2xl">
              <Image
                src="/images/razi-chai-logo.png"
                alt="Razi Chai Powder"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
              <Link
                href="/order"
                className="bg-razi-gold text-razi-maroon px-8 py-3.5 rounded-xl font-bold hover:bg-razi-cream transition shadow-xl text-base"
              >
                Order Fresh Chai Powder
              </Link>
              <Link
                href="/products"
                className="bg-white/10 border border-razi-gold/40 text-razi-cream px-6 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition text-base"
              >
                View 100g, 250g & 500g Packs →
              </Link>
            </div>
          </div>

          {/* Right Column: Supporting Traditional Chai Cups Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-gradient-to-b from-white/10 to-black/30 backdrop-blur-sm p-3 sm:p-4 rounded-3xl border border-razi-gold/30 shadow-2xl group">
              <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden shadow-inner">
                <Image
                  src="/images/traditional-chai-cups.jpg"
                  alt="Freshly brewed traditional chai in clay cups"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 500px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <span className="inline-block bg-razi-gold text-razi-maroon text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1 shadow">
                    Traditional Kadak Chai
                  </span>
                  <p className="text-white text-xs sm:text-sm font-medium drop-shadow">
                    Rich foam, aromatic strength, and smooth taste in every sip.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center font-serif text-xl text-razi-burgundy mb-6">See the difference</h2>
          <div className="overflow-hidden rounded-xl border border-razi-burgundy/20 bg-white shadow">
            <video
              src="/tea-hero.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full aspect-video object-cover"
              poster="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800"
            >
              <source src="/tea-hero.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-razi-cream/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center font-serif text-2xl md:text-3xl text-razi-burgundy mb-10">Why choose us</h2>
          <div className="overflow-hidden rounded-xl border border-razi-burgundy/20 bg-white shadow">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-razi-burgundy/20 bg-razi-burgundy/10">
                  <th className="p-4 font-semibold text-razi-maroon">Other tea</th>
                  <th className="p-4 font-semibold text-razi-gold">Your tea (Razi Chai)</th>
                </tr>
              </thead>
              <tbody className="text-razi-brown/90">
                <tr className="border-b border-razi-burgundy/10">
                  <td className="p-4">Weak taste</td>
                  <td className="p-4 font-medium text-razi-maroon">Strong & rich</td>
                </tr>
                <tr className="border-b border-razi-burgundy/10">
                  <td className="p-4">Old stock</td>
                  <td className="p-4 font-medium text-razi-maroon">Freshly packed</td>
                </tr>
                <tr>
                  <td className="p-4">Artificial mix</td>
                  <td className="p-4 font-medium text-razi-maroon">Pure blend</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 bg-razi-burgundy/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg font-semibold text-razi-burgundy">{deliveryConfig.deliveryCoverage}</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center font-serif text-2xl text-razi-burgundy mb-10">Special offers & delivery</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-xl border border-razi-burgundy/20 bg-white p-6">
              <h3 className="font-semibold text-razi-maroon mb-3">Bulk order benefits</h3>
              <ul className="space-y-2 text-sm text-razi-brown/90">
                <li className="flex items-center gap-2"><span className="text-razi-gold">✓</span> Free delivery on orders above ₹{deliveryConfig.bulkFreeDeliveryAbove.toLocaleString()}</li>
                <li className="flex items-center gap-2"><span className="text-razi-gold">✓</span> Special discounted pricing for large quantities</li>
                <li className="flex items-center gap-2"><span className="text-razi-gold">✓</span> Priority packing and fast dispatch</li>
              </ul>
              <p className="mt-3 text-xs text-razi-brown/80">Perfect for shops, resellers, offices, and events.</p>
            </div>
            <div className="rounded-xl border border-razi-burgundy/20 bg-white p-6">
              <h3 className="font-semibold text-razi-maroon mb-3">Local delivery</h3>
              <ul className="space-y-2 text-sm text-razi-brown/90">
                <li className="flex items-center gap-2"><span className="text-razi-gold">✓</span> Free delivery within {deliveryConfig.localFreeDeliveryRadius}</li>
                <li className="flex items-center gap-2"><span className="text-razi-gold">✓</span> Quick doorstep service</li>
                <li className="flex items-center gap-2"><span className="text-razi-gold">✓</span> Freshly packed before dispatch</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-razi-cream/50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-serif text-2xl text-razi-burgundy mb-2">Easy payment</h2>
          <p className="text-razi-brown/90 mb-2">UPI (GPay, PhonePe, Paytm) • Cash on delivery • Bank transfer • Pay on WhatsApp</p>
        </div>
      </section>

      <section className="py-10 px-4 bg-razi-burgundy/10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-razi-maroon font-medium mb-3">{deliveryConfig.subscriptionCta}</p>
          <a href={whatsappOrderUrl("I'm interested in monthly subscription.")} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-razi-gold px-5 py-2 font-semibold text-razi-maroon hover:bg-razi-cream transition">Subscribe / Know more</a>
        </div>
      </section>

      <section className="py-6 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-semibold text-razi-burgundy">{deliveryConfig.moneyBackLine}</p>
        </div>
      </section>

      <section className="py-12 px-4 bg-razi-cream/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-xl text-razi-burgundy mb-2">Common questions</h2>
          <p className="text-sm text-razi-brown/90 mb-4">Does it contain dust? Shelf life? Best for strong milk tea?</p>
          <Link href="/faq" className="text-razi-burgundy font-semibold hover:underline">Read FAQ →</Link>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center font-serif text-2xl md:text-3xl text-razi-burgundy mb-2">Our Pack Sizes</h2>
          <p className="text-center text-razi-brown/80 mb-10 max-w-lg mx-auto">
            Freshly packed in high-quality aroma-lock pouches to preserve rich taste and aroma.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {productPacks.map((pack) => (
              <Link
                key={pack.id}
                href="/order"
                className="group bg-white rounded-xl shadow-md hover:shadow-xl border border-razi-burgundy/15 overflow-hidden transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[3/4] bg-razi-cream/60 overflow-hidden">
                  <ProductImage
                    src={pack.image}
                    fallback={pack.imageFallback}
                    alt={`Razi Chai Powder ${pack.weight}`}
                    fill
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />
                  {pack.id === "100g" && (
                    <span className="absolute top-2 right-2 bg-razi-maroon text-razi-gold text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      Daily Pack
                    </span>
                  )}
                  {pack.id === "250g" && (
                    <span className="absolute top-2 right-2 bg-razi-burgundy text-razi-gold text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      Popular
                    </span>
                  )}
                  {pack.id === "500g" && (
                    <span className="absolute top-2 right-2 bg-razi-gold text-razi-maroon text-[10px] font-bold px-2 py-0.5 rounded shadow">
                      Best Value
                    </span>
                  )}
                </div>
                <div className="p-4 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-semibold text-razi-maroon text-base">{pack.weight}</p>
                    <p className="text-razi-gold font-bold text-lg mt-1">₹{pack.price}</p>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-razi-burgundy group-hover:underline">
                    Order this pack →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/products" className="inline-block bg-razi-burgundy text-razi-cream px-6 py-2.5 rounded-lg font-semibold hover:bg-razi-maroon transition shadow">
              Explore All Products →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-razi-cream/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-2xl text-razi-burgundy mb-4">Ready to order?</h2>
          <p className="text-razi-brown/90 mb-6">Get your Razi Chai Powder delivered. Order via WhatsApp for a quick response.</p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=Hi%2C%20I%20would%20like%20to%20order%20Razi%20Chai%20Powder.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Order on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { siteConfig, productPacks, deliveryConfig, whatsappOrderUrl } from "@/lib/config";

export default function HomePage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-razi-maroon to-razi-burgundy text-razi-cream min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=1200')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 text-center">
          <p className="mb-4 inline-block rounded-full bg-razi-gold/20 px-4 py-1.5 text-sm font-semibold text-razi-gold">
            Fresh batch packed this week
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-razi-gold mb-2">{siteConfig.brandName}</h1>
          <p className="text-xl md:text-2xl text-razi-cream/95 mb-4">{siteConfig.tagline}</p>
          <p className="max-w-xl mx-auto text-razi-cream/90 mb-4">
            Premium quality tea powder. Strong tea taste, fresh aroma, hygienically packed. No added artificial colour.
          </p>
          <p className="max-w-xl mx-auto text-razi-gold font-semibold mb-8">
            Colourless and coloured powder both available — specify when you order.
          </p>
          <Link
            href="/order"
            className="inline-block bg-razi-gold text-razi-maroon px-8 py-3 rounded-lg font-semibold hover:bg-razi-cream transition"
          >
            Order Now
          </Link>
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
          <h2 className="text-center font-serif text-2xl md:text-3xl text-razi-burgundy mb-8">Pack sizes</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {productPacks.map((pack) => (
              <div key={pack.id} className="bg-white rounded-lg shadow border border-razi-burgundy/10 p-4 w-28 text-center">
                <p className="font-semibold text-razi-maroon">{pack.weight}</p>
                <p className="text-razi-gold font-semibold">₹{pack.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/products" className="text-razi-burgundy font-semibold hover:underline">View all products →</Link>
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

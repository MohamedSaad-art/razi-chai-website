import Link from "next/link";
import Image from "next/image";
import { siteConfig, deliveryConfig } from "@/lib/config";

export default function Footer() {
  const waUrl = `https://wa.me/${siteConfig.whatsapp}`;
  return (
    <footer className="bg-razi-maroon text-razi-cream">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="relative h-14 w-36 mb-4 drop-shadow">
              <Image
                src="/images/razi-chai-logo.png"
                alt="Razi Chai Powder Logo"
                fill
                className="object-contain"
              />
            </div>
            <h3 className="font-serif text-razi-gold text-lg font-semibold mb-2">{siteConfig.brandName}</h3>
            <p className="text-sm opacity-90">{siteConfig.tagline}</p>
            <p className="text-sm mt-2 opacity-80">{siteConfig.address}</p>
          </div>
          <div>
            <h3 className="font-semibold text-razi-gold mb-3">Quick links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-razi-gold transition">Products</Link></li>
              <li><Link href="/order" className="hover:text-razi-gold transition">Order</Link></li>
              <li><Link href="/contact" className="hover:text-razi-gold transition">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-razi-gold transition">Tea Tips</Link></li>
              <li><Link href="/faq" className="hover:text-razi-gold transition">FAQ</Link></li>
              <li><Link href="/trust" className="hover:text-razi-gold transition">Quality & Trust</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-razi-gold mb-3">Contact</h3>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="block text-sm hover:text-razi-gold transition">{siteConfig.phone}</a>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="block text-sm mt-1 hover:text-razi-gold transition">WhatsApp</a>
            <a href={`mailto:${siteConfig.email}`} className="block text-sm mt-1 hover:text-razi-gold transition">{siteConfig.email}</a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-razi-burgundy/50">
          <h4 className="font-semibold text-razi-gold mb-2">Quality & Trust</h4>
          <p className="text-sm opacity-90">
            FSSAI license under process. We follow strict manufacturing and packing standards. Hygienically packed with a promise of quality and freshness.
          </p>
          <p className="text-sm opacity-90 mt-2 text-razi-gold">{deliveryConfig.moneyBackLine}</p>
        </div>
        <p className="text-center text-sm opacity-75 mt-8">© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
      </div>
    </footer>
  );
}

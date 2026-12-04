import Image from "next/image";
import { siteConfig } from "@/lib/config";

export const metadata = {
  title: `Quality & Trust – ${siteConfig.brandName}`,
  description: "FSSAI, manufacturing, packing, and hygiene promise.",
};

export default function TrustPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="flex items-center gap-4 mb-8">
        <div className="relative h-14 w-32 sm:h-16 sm:w-40 flex-shrink-0 drop-shadow">
          <Image
            src="/images/razi-chai-logo.png"
            alt="Razi Chai Powder Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-razi-burgundy">Quality & Trust</h1>
          <p className="text-xs sm:text-sm text-razi-brown/80">{siteConfig.brandName} Standards</p>
        </div>
      </div>
      <div className="space-y-8 text-razi-brown/90">
        <section>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">FSSAI</h2>
          <p>Our FSSAI license is currently under process. We are committed to meeting all food safety standards and will display our license details here once approved.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">Manufacturing & packing</h2>
          <p>Razi Chai Powder is packed at {siteConfig.address}. We follow strict hygiene practices during manufacturing and packing. Every batch is sealed to preserve freshness and quality.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">Hygiene promise</h2>
          <p>We promise hygienically packed tea with no compromise on quality. Our packaging is designed to keep the product fresh and safe until you open it. No added artificial colour – just strong taste and rich aroma.</p>
        </section>
      </div>
    </div>
  );
}

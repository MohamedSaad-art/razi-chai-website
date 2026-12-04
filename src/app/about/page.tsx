import Image from "next/image";
import { siteConfig } from "@/lib/config";

export const metadata = {
  title: `About – ${siteConfig.brandName}`,
  description: "Our story, quality promise, and experience in tea.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="relative mb-6 h-20 w-56 sm:h-24 sm:w-64 drop-shadow-md">
        <Image
          src="/images/razi-chai-logo.png"
          alt="Razi Chai Powder Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      <h1 className="font-serif text-3xl md:text-4xl text-razi-burgundy mb-6">About {siteConfig.brandName}</h1>
      <div className="relative aspect-[3/2] w-full max-w-xl rounded-2xl overflow-hidden shadow-lg border border-razi-gold/30 mb-8">
        <Image
          src="/images/traditional-chai-cups.jpg"
          alt="Traditional Chai Cups"
          fill
          className="object-cover"
        />
      </div>
      <div className="space-y-10 text-razi-brown/90">
        <section>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">Why we started</h2>
          <p>
            We started our tea business with a simple goal: to bring you chai that tastes the way it should – strong, aromatic, and consistently good. Our family has always believed in the power of a good cup of tea, and we wanted to share that with more people.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">Our quality promise</h2>
          <p>
            Every pack of Razi Chai Powder is blended with care. We promise freshly packed tea, no added artificial colour, and a hygienic packing process. You get strong taste and rich aroma in every cup.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">Our background</h2>
          <p>
            We are a small business based in Tirunelveli, committed to quality and customer satisfaction. Our address and contact details are always on the pack – we stand behind what we sell.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-razi-maroon mb-2">Experience in tea</h2>
          <p>
            We have spent years perfecting our blend. From selecting the right ingredients to packing and sealing, we ensure every step meets our standards. Strong tea taste, fresh aroma, and quality you can trust.
          </p>
        </section>
      </div>
    </div>
  );
}

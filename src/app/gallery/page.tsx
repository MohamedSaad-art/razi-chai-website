import Image from "next/image";
import { siteConfig } from "@/lib/config";

export const metadata = {
  title: `Gallery – ${siteConfig.brandName}`,
  description: "Tea preparation, packing process, and product photos.",
};

const gallerySections = [
  {
    title: "Official Product Packaging",
    images: ["/products/100g.jpg", "/products/250g.jpg", "/products/500g.jpg"],
    caption: "Razi Chai Powder – 100g, 250g, and 500g authentic packs with batch details",
    contain: true,
  },
  {
    title: "Traditional Chai Experience",
    images: ["/images/traditional-chai-cups.jpg", "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600", "https://images.unsplash.com/photo-1556679343-c7306c6916f7?w=600"],
    caption: "Authentic frothy brew served in traditional clay cups",
  },
  {
    title: "Packing & Quality",
    images: ["https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600", "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600"],
    caption: "Hygienically sealed for lasting freshness and rich aroma",
  },
];

export default function GalleryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl md:text-4xl text-razi-burgundy mb-10">Gallery</h1>
      <div className="space-y-12">
        {gallerySections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xl font-semibold text-razi-maroon mb-2">{section.title}</h2>
            <p className="text-razi-brown/80 mb-4">{section.caption}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.images.map((url, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-razi-cream border border-razi-burgundy/10 shadow-sm">
                  <Image
                    src={url}
                    alt={`${section.title} ${i + 1}`}
                    fill
                    className={section.contain ? "object-contain p-2" : "object-cover"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

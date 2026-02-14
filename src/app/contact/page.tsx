import { siteConfig } from "@/lib/config";
import WholesaleForm from "@/components/WholesaleForm";

export const metadata = {
  title: `Contact – ${siteConfig.brandName}`,
  description: "Address, phone, WhatsApp, email, and business hours.",
};

export default function ContactPage() {
  const waUrl = `https://wa.me/${siteConfig.whatsapp}`;
  const igUrl = `https://instagram.com/${siteConfig.instagram}`;
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl md:text-4xl text-razi-burgundy mb-10">Contact us</h1>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-razi-gold uppercase tracking-wide mb-1">Address</h2>
            <p className="text-razi-brown/90">{siteConfig.address}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-razi-gold uppercase tracking-wide mb-1">Phone & WhatsApp</h2>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-razi-burgundy font-medium hover:underline block">
              {siteConfig.phone}
            </a>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-green-600 font-medium hover:underline block mt-1">
              Chat on WhatsApp
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-razi-gold uppercase tracking-wide mb-1">Email</h2>
            <a href={`mailto:${siteConfig.email}`} className="text-razi-burgundy font-medium hover:underline">
              {siteConfig.email}
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-razi-gold uppercase tracking-wide mb-1">Instagram</h2>
            <a href={igUrl} target="_blank" rel="noopener noreferrer" className="text-razi-burgundy font-medium hover:underline">
              @{siteConfig.instagram}
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-razi-gold uppercase tracking-wide mb-1">Business hours</h2>
            <p className="text-razi-brown/90">{siteConfig.businessHours}</p>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden border border-razi-burgundy/10 aspect-[4/3] bg-razi-cream">
          <iframe
            src={siteConfig.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Map"
            className="min-h-[280px]"
          />
        </div>
      </div>
      <section className="mt-16 pt-10 border-t border-razi-burgundy/20">
        <h2 className="font-serif text-2xl text-razi-burgundy mb-4">Wholesale enquiry</h2>
        <p className="text-razi-brown/90 mb-6">Interested in bulk or wholesale orders? Fill the form below or contact us on WhatsApp.</p>
        <div className="max-w-md">
          <WholesaleForm />
        </div>
      </section>
    </div>
  );
}

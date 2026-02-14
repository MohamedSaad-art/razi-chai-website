import { siteConfig } from "@/lib/config";

export const metadata = {
  title: `Reviews – ${siteConfig.brandName}`,
  description: "Customer feedback and testimonials.",
};

const placeholderReviews = [
  { quote: "Great taste and strong aroma. My family loves it. Will order again.", name: "Customer review – to be added", rating: 5 },
  { quote: "Fresh and well packed. Good value for money.", name: "Customer review – to be added", rating: 5 },
  { quote: "Best chai powder we have tried. Strong and rich.", name: "Customer review – to be added", rating: 5 },
];

export default function ReviewsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl md:text-4xl text-razi-burgundy mb-10">Customer reviews</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {placeholderReviews.map((review, i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow border border-razi-burgundy/10">
            <div className="flex gap-1 text-razi-gold mb-3">
              {Array.from({ length: review.rating }).map((_, j) => (
                <span key={j} aria-hidden>★</span>
              ))}
            </div>
            <p className="text-razi-brown/90 italic">&ldquo;{review.quote}&rdquo;</p>
            <p className="text-sm text-razi-maroon mt-3 font-medium">{review.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

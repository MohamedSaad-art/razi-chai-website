"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";
import { faqItems } from "@/lib/faq";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl md:text-4xl text-razi-burgundy mb-10">FAQ</h1>
      <div className="space-y-2">
        {faqItems.map((item, i) => (
          <div key={i} className="rounded-xl border border-razi-burgundy/20 bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-4 py-3 text-left font-semibold text-razi-maroon flex justify-between items-center"
            >
              {item.q}
              <span className="text-razi-gold">{openIndex === i ? "−" : "+"}</span>
            </button>
            {openIndex === i && <p className="px-4 pb-3 text-sm text-razi-brown/90">{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

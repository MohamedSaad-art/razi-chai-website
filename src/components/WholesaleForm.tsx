"use client";

import { useState } from "react";
import { siteConfig, wholesaleFormEndpoint } from "@/lib/config";

export default function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const res = await fetch(wholesaleFormEndpoint, { method: "POST", body: formData, headers: { Accept: "application/json" } });
      if (res.ok) setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <p className="text-razi-burgundy font-medium">Thank you. We will get back to you soon.</p>
    );
  }

  const waMessage = `Hi, I am interested in wholesale/bulk order of Razi Chai Powder.`;
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-razi-maroon mb-1">Name</label>
          <input id="name" name="name" type="text" required className="w-full px-4 py-2 rounded-lg border border-razi-burgundy/20 focus:ring-2 focus:ring-razi-burgundy/30 focus:border-razi-burgundy" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-razi-maroon mb-1">Phone</label>
          <input id="phone" name="phone" type="tel" required className="w-full px-4 py-2 rounded-lg border border-razi-burgundy/20 focus:ring-2 focus:ring-razi-burgundy/30 focus:border-razi-burgundy" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-razi-maroon mb-1">Email</label>
          <input id="email" name="email" type="email" className="w-full px-4 py-2 rounded-lg border border-razi-burgundy/20 focus:ring-2 focus:ring-razi-burgundy/30 focus:border-razi-burgundy" />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-razi-maroon mb-1">Message / Quantity</label>
          <textarea id="message" name="message" rows={3} className="w-full px-4 py-2 rounded-lg border border-razi-burgundy/20 focus:ring-2 focus:ring-razi-burgundy/30 focus:border-razi-burgundy" placeholder="e.g. Interested in 10kg for my shop" />
        </div>
        <input type="hidden" name="_subject" value="Wholesale enquiry – Razi Chai Powder" />
        <button type="submit" disabled={loading} className="w-full bg-razi-burgundy text-razi-cream py-3 rounded-lg font-semibold hover:bg-razi-maroon transition disabled:opacity-50">
          {loading ? "Sending…" : "Submit enquiry"}
        </button>
      </form>
      <p className="text-sm text-razi-brown/80 text-center">Or contact us on <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-green-600 font-medium hover:underline">WhatsApp</a> for quick response.</p>
    </div>
  );
}

"use client";

import { useState, useCallback } from "react";
import Script from "next/script";
import Link from "next/link";
import { siteConfig, productPacks, whatsappOrderUrl, paymentMethods } from "@/lib/config";
import ProductImage from "@/components/ProductImage";

type Strength = "mild" | "medium" | "strong";
const strengths: { id: Strength; label: string; cups: string }[] = [
  { id: "mild", label: "Mild", cups: "☕" },
  { id: "medium", label: "Medium", cups: "☕☕" },
  { id: "strong", label: "Strong", cups: "☕☕☕" },
];

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function OrderPage() {
  const [packId, setPackId] = useState<string>(productPacks[0].id);
  const [qty, setQty] = useState(1);
  const [strength, setStrength] = useState<Strength>("strong");

  const pack = productPacks.find((p) => p.id === packId)!;
  const total = pack.price * qty;

  const message = `Hi, I would like to order Razi Chai Powder.\nPack: ${pack.weight}\nQuantity: ${qty}\nStrength: ${strength}\nTotal: ₹${total}`;
  const waLink = whatsappOrderUrl(message);

  const openRazorpay = useCallback(() => {
    const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!key) {
      alert("Razorpay key not configured. Add NEXT_PUBLIC_RAZORPAY_KEY_ID in .env.local");
      return;
    }
    if (typeof window.Razorpay === "undefined") {
      alert("Payment is loading. Please try again in a moment.");
      return;
    }
    const options = {
      key,
      amount: String(total * 100),
      currency: "INR",
      name: siteConfig.brandName,
      description: `${pack.weight} Premium Tea Powder x ${qty}`,
      handler: function () {
        alert("Payment Successful! We will contact you for delivery.");
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  }, [total, pack.weight, qty]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl text-razi-burgundy mb-8">Order Razi Chai Powder</h1>

      <div className="bg-white rounded-xl shadow-lg border border-razi-burgundy/10 overflow-hidden mb-6">
        <div className="relative h-48 bg-razi-cream">
          <ProductImage
            src={pack.image}
            fallback={pack.imageFallback}
            alt={`Razi Chai Powder ${pack.weight}`}
            fill
            className="object-contain p-4"
            sizes="400px"
          />
        </div>
        <div className="p-6">
          <p className="font-semibold text-razi-maroon mb-4">Select pack size</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {productPacks.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPackId(p.id)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  packId === p.id
                    ? "bg-razi-burgundy text-razi-cream"
                    : "bg-razi-cream text-razi-maroon border border-razi-burgundy/20 hover:border-razi-burgundy/50"
                }`}
              >
                {p.weight} – ₹{p.price}
              </button>
            ))}
          </div>
          <p className="font-semibold text-razi-maroon mb-2 mt-4">Choose your strength</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {strengths.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStrength(s.id)}
                className={`rounded-lg px-4 py-2 font-medium transition ${
                  strength === s.id
                    ? "bg-razi-burgundy text-razi-cream"
                    : "bg-razi-cream text-razi-maroon border border-razi-burgundy/20 hover:border-razi-burgundy/50"
                }`}
              >
                {s.cups} {s.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span className="font-medium text-razi-maroon">Quantity</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                className="w-10 h-10 rounded-lg bg-razi-cream border border-razi-burgundy/20 font-bold text-razi-burgundy hover:bg-razi-burgundy hover:text-razi-cream transition"
              >
                −
              </button>
              <span className="w-12 text-center font-semibold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((n) => n + 1)}
                className="w-10 h-10 rounded-lg bg-razi-cream border border-razi-burgundy/20 font-bold text-razi-burgundy hover:bg-razi-burgundy hover:text-razi-cream transition"
              >
                +
              </button>
            </div>
          </div>
          <p className="mt-4 text-xl font-semibold text-razi-gold">Total: ₹{total}</p>
        </div>
      </div>

      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <button
        type="button"
        id="pay-btn"
        onClick={openRazorpay}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-razi-burgundy py-4 font-semibold text-white transition hover:bg-razi-maroon mb-3"
      >
        Buy Now (Pay with Razorpay)
      </button>
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition mb-4"
      >
        Order on WhatsApp
      </a>

      <section className="bg-razi-cream/50 rounded-xl p-5 mb-6">
        <h2 className="font-semibold text-razi-maroon mb-2">Easy payment methods</h2>
        <ul className="flex flex-wrap gap-3 text-sm text-razi-brown/90">
          {paymentMethods.map((method) => (
            <li key={method} className="flex items-center gap-1.5">
              <span className="text-razi-gold">✓</span> {method}
            </li>
          ))}
        </ul>
        <p className="text-xs text-razi-brown/70 mt-2">Payment details shared when you order via WhatsApp. COD available.</p>
      </section>

      <p className="text-center text-sm text-razi-brown/80">
        For bulk or wholesale orders,{" "}
        <Link href="/contact" className="text-razi-burgundy font-medium hover:underline">
          contact us
        </Link>
        .
      </p>
    </div>
  );
}

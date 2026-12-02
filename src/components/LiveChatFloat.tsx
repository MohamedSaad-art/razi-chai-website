"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";

const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi, I need help choosing my tea.")}`;

export default function LiveChatFloat() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 left-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-razi-burgundy text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
        aria-label="Chat"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
      {open && (
        <div className="fixed bottom-24 left-6 z-[99] w-80 rounded-xl border border-razi-burgundy/20 bg-white p-4 shadow-xl">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-razi-burgundy/10">
            <div className="relative h-7 w-16 flex-shrink-0">
              <Image src="/images/razi-chai-logo.png" alt="Razi Chai Powder" fill className="object-contain" />
            </div>
            <p className="font-serif font-bold text-xs text-razi-burgundy">{siteConfig.brandName}</p>
          </div>
          <p className="mb-3 text-sm text-razi-maroon">Hi 👋 How can we help you choose your tea?</p>
          <div className="flex flex-col gap-2">
            <Link href="/order" className="rounded-lg bg-razi-burgundy px-3 py-2 text-center text-sm font-medium text-white hover:bg-razi-maroon" onClick={() => setOpen(false)}>
              Order now
            </Link>
            <Link href="/products" className="rounded-lg border border-razi-burgundy/30 px-3 py-2 text-center text-sm font-medium text-razi-burgundy hover:bg-razi-cream" onClick={() => setOpen(false)}>
              View products
            </Link>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-green-600 px-3 py-2 text-center text-sm font-medium text-green-600 hover:bg-green-50" onClick={() => setOpen(false)}>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}

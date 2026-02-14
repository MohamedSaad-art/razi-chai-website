"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/order", label: "Order" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Tea Tips" },
  { href: "/trust", label: "Trust" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-razi-warmwhite/95 backdrop-blur border-b border-razi-burgundy/20">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative w-10 h-10 rounded-full bg-razi-burgundy flex items-center justify-center text-razi-gold font-serif text-xl font-bold">
            R
          </div>
          <div>
            <span className="font-serif font-semibold text-razi-burgundy block leading-tight">{siteConfig.brandName}</span>
            <span className="text-xs text-razi-brown/80 hidden sm:block">{siteConfig.tagline}</span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-razi-maroon hover:text-razi-burgundy font-medium transition"
            >
              {label}
            </Link>
          ))}
          <a href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noopener noreferrer" className="text-razi-maroon hover:text-razi-burgundy font-medium transition" aria-label="Instagram @saad_hustle26">
            Instagram
          </a>
          <Link
            href="/order"
            className="bg-razi-burgundy text-razi-cream px-4 py-2 rounded-lg font-medium hover:bg-razi-maroon transition"
          >
            Order Now
          </Link>
        </nav>
        <button
          type="button"
          className="md:hidden p-2 text-razi-burgundy"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-razi-burgundy/20 bg-razi-warmwhite px-4 py-3 flex flex-col gap-2">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="py-2 font-medium" onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <a href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noopener noreferrer" className="py-2" onClick={() => setOpen(false)}>Instagram @{siteConfig.instagram}</a>
          <Link href="/order" className="py-2 text-razi-burgundy font-semibold" onClick={() => setOpen(false)}>
            Order Now
          </Link>
        </div>
      )}
    </header>
  );
}

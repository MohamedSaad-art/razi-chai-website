import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import LiveChatFloat from "@/components/LiveChatFloat";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} – ${siteConfig.tagline}`,
  description: "Premium chai powder. Strong taste, rich aroma. Freshly packed, quality blended tea. Order now.",
  icons: {
    icon: "/images/razi-chai-logo.jpg",
    apple: "/images/razi-chai-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <LiveChatFloat />
      </body>
    </html>
  );
}

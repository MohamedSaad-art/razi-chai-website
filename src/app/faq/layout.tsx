import { siteConfig } from "@/lib/config";

export const metadata = {
  title: `FAQ – ${siteConfig.brandName}`,
  description: "Common questions about Razi Chai Powder: dust, shelf life, strong milk tea.",
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { blogPosts } from "@/lib/blog";

export const metadata = {
  title: `Tea Tips – ${siteConfig.brandName}`,
  description: "Tea making tips and brewing guides.",
};

export default function BlogListPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl md:text-4xl text-razi-burgundy mb-10">Tea tips</h1>
      <ul className="space-y-6">
        {blogPosts.map((post) => (
          <li key={post.slug} className="border-b border-razi-burgundy/10 pb-6">
            <Link href={`/blog/${post.slug}`} className="group">
              <h2 className="text-xl font-semibold text-razi-maroon group-hover:text-razi-burgundy transition">{post.title}</h2>
              <p className="text-razi-brown/80 mt-1">{post.excerpt}</p>
              <time className="text-sm text-razi-brown/60 mt-2 block">{post.date}</time>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

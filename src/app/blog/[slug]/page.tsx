import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { blogPosts, getPost } from "@/lib/blog";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) return {};
  return { title: `${post.title} – ${siteConfig.brandName}`, description: post.excerpt };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const content: Record<string, string> = {
    "how-to-make-strong-chai": `
Use 1–2 teaspoons of Razi Chai Powder per cup. Boil water, add the powder, then add milk and sugar. Let it simmer on low heat for 2–3 minutes. Strain and serve. For stronger chai, use a bit more powder or simmer longer.
    `.trim(),
    "brewing-tips": `
Water temperature: bring water to a boil before adding the powder. Milk ratio: adjust to taste – more milk for a creamier cup. Simmering: 2–3 minutes on low heat helps release the full flavour. Store your pack in a cool, dry place and keep it sealed after opening.
    `.trim(),
  };

  const body = content[post.slug] ?? post.excerpt;

  return (
    <article className="max-w-2xl mx-auto px-4 py-16">
      <Link href="/blog" className="text-razi-burgundy font-medium hover:underline mb-6 inline-block">← Tea tips</Link>
      <h1 className="font-serif text-3xl text-razi-burgundy mb-4">{post.title}</h1>
      <time className="text-razi-brown/70 text-sm">{post.date}</time>
      <div className="prose prose-razi mt-6 text-razi-brown/90 whitespace-pre-line">{body}</div>
    </article>
  );
}

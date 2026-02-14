export const blogPosts = [
  {
    slug: "how-to-make-strong-chai",
    title: "How to make strong chai",
    excerpt: "Get the most out of your Razi Chai Powder with these simple steps for a strong, aromatic cup.",
    date: "2025-02-01",
  },
  {
    slug: "brewing-tips",
    title: "Brewing tips",
    excerpt: "Water temperature, milk ratio, and simmering time – small details that make a big difference.",
    date: "2025-01-15",
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

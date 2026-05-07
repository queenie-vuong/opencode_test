import Link from 'next/link';
import { client } from '@/lib/sanity';

async function getPosts() {
  const posts = await client.fetch(
    `*[_type == "post"] | order(publishedAt desc) {
      slug,
      title,
      excerpt,
      "date": publishedAt,
      "category": categories[0]->title
    }`
  );
  return posts;
}

export default async function Blog() {
  const posts = await getPosts();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8" style={{ color: 'var(--foreground)' }}>Blog</h1>
      
      {posts.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No posts yet. Add some in Sanity!</p>
      ) : (
        <div className="space-y-8">
          {posts.map((post: any) => (
            <article key={post.slug.current} className="border-b pb-8" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-3 mb-3 text-sm" style={{ color: 'var(--muted)' }}>
                <span>{new Date(post.date).toLocaleDateString()}</span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: 'var(--background)' }}>
                  {post.category}
                </span>
              </div>
              <Link href={`/blog/${post.slug.current}`}>
                <h2 className="text-2xl font-semibold mb-2 hover:underline" style={{ color: 'var(--foreground)' }}>
                  {post.title}
                </h2>
              </Link>
              <p style={{ color: 'var(--muted)' }}>{post.excerpt}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
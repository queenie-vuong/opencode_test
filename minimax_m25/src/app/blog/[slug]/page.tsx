import Link from 'next/link';
import { notFound } from 'next/navigation';
import { client } from '@/lib/sanity';
import { PortableText } from '@portabletext/react';
import { client as sanityClient } from '@/lib/sanity';

async function getPost(slug: string) {
  const post = await sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      title,
      body,
      "category": categories[0]->title,
      "date": publishedAt
    }`,
    { slug }
  );
  return post;
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link href="/blog" className="text-sm mb-8 inline-block" style={{ color: 'var(--muted)' }}>
        ← Back to Blog
      </Link>
      
      <article>
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-3 text-sm" style={{ color: 'var(--muted)' }}>
            <span>{new Date(post.date).toLocaleDateString()}</span>
            <span>•</span>
            <span className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: 'var(--background)' }}>
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl font-bold" style={{ color: 'var(--foreground)' }}>{post.title}</h1>
        </header>
        
        <div className="prose max-w-none" style={{ color: 'var(--foreground)' }}>
          <PortableText value={post.body} />
        </div>
      </article>
    </div>
  );
}
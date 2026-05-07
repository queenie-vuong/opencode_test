import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <section className="mb-16">
        <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>
          Hi, I&apos;m minimax_m25
        </h1>
        <p className="text-xl" style={{ color: 'var(--muted)', maxWidth: '600px' }}>
          A multi-purpose web application with portfolio, blog, and theme switching capabilities. 
          Built with Next.js and Tailwind CSS.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mb-16">
        <Link href="/projects" className="block p-6 rounded-lg border hover:shadow-lg transition-shadow" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--foreground)' }}>Projects</h3>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>View my work and experiments</p>
        </Link>
        
        <Link href="/blog" className="block p-6 rounded-lg border hover:shadow-lg transition-shadow" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--foreground)' }}>Blog</h3>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Read my thoughts and tutorials</p>
        </Link>
        
        <Link href="/about" className="block p-6 rounded-lg border hover:shadow-lg transition-shadow" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--foreground)' }}>About</h3>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>Learn more about me</p>
        </Link>
      </section>

      <section className="p-8 rounded-lg border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>Featured Project</h2>
        <p className="mb-4" style={{ color: 'var(--muted)' }}>
          This is a demo portfolio built with Next.js 14+, featuring three distinct themes that can be switched instantly.
        </p>
        <div className="flex gap-4">
          <Link href="/theme" className="text-sm font-medium px-4 py-2 rounded" style={{ backgroundColor: 'var(--accent)', color: '#fff' }}>
            Try Themes →
          </Link>
        </div>
      </section>
    </div>
  );
}
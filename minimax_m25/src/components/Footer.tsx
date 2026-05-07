import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t py-8 mt-auto" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}>
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm" style={{ color: 'var(--muted)' }}>
            © 2026 minimax_m25. All rights reserved.
          </div>
          
          <div className="flex gap-6">
            <Link href="/blog" className="text-sm" style={{ color: 'var(--muted)' }}>
              Blog
            </Link>
            <Link href="/contact" className="text-sm" style={{ color: 'var(--muted)' }}>
              Contact
            </Link>
            <Link href="/theme" className="text-sm" style={{ color: 'var(--muted)' }}>
              Theme
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
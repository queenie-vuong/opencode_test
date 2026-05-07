'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '/', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/theme', label: 'Theme' },
];

export default function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState('minimal');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') || 'minimal';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold" style={{ color: 'var(--foreground)' }}>
          minimax_m25
        </Link>
        
        <nav className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm"
              style={{ 
                color: pathname === link.href ? 'var(--accent)' : 'var(--muted)',
                fontWeight: pathname === link.href ? 600 : 400
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <select
          value={theme}
          onChange={(e) => changeTheme(e.target.value)}
          className="text-xs px-2 py-1 rounded border md:block"
          style={{ 
            backgroundColor: 'var(--background)', 
            color: 'var(--foreground)',
            borderColor: 'var(--border)'
          }}
        >
          <option value="minimal">Minimal</option>
          <option value="paper">Paper</option>
          <option value="retro">Retro</option>
        </select>
      </div>
    </header>
  );
}
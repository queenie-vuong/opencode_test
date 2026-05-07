import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        background: scrolled ? 'var(--bg-glass)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '2px solid var(--border)' : '2px solid transparent',
      }}
    >
      <Link
        to="/"
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 900,
          fontSize: '1.4rem',
          color: 'var(--text-accent)',
          textDecoration: 'none',
          letterSpacing: '-0.04em',
        }}
      >
        <span style={{ color: 'var(--accent)' }}>M</span>imo
      </Link>

      <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', gap: 4 }} className="nav-links">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              style={{
                padding: '8px 16px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                borderBottom: '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent)'
                e.currentTarget.style.borderBottomColor = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)'
                e.currentTarget.style.borderBottomColor = 'transparent'
              }}
            >
              {label}
            </Link>
          ))}
        </div>
        <ThemeToggle />
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: '2px solid var(--border-strong)',
            borderRadius: 'var(--radius)',
            width: 40,
            height: 40,
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            fontSize: '1.2rem',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {menuOpen ? '\u2715' : '\u2630'}
        </button>
      </nav>

      <style>{`
        @media (max-width: 720px) {
          .nav-links { display: none !important; }
          .menu-toggle { display: flex !important; }
        }
        @media (min-width: 721px) {
          .menu-toggle { display: none !important; }
        }
      `}</style>

      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 64,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'var(--bg-primary)',
          zIndex: 99,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
        }}>
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                letterSpacing: '-0.03em',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

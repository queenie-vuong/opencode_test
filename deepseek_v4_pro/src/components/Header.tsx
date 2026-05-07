import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const ref = useRef<HTMLElement>(null)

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
      ref={ref}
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
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <Link
        to="/"
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 600,
          fontSize: '1.2rem',
          color: 'var(--text-accent)',
          textDecoration: 'none',
          letterSpacing: '-0.02em',
        }}
      >
        <span style={{ color: 'var(--amber)' }}>DS</span>
        <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>V4</span>
      </Link>

      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div style={{
          display: 'flex',
          gap: 4,
        }}
          className="nav-links"
        >
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                fontWeight: 400,
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)'
                e.currentTarget.style.background = 'var(--bg-glass)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)'
                e.currentTarget.style.background = 'transparent'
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
            border: '1px solid var(--border-bright)',
            borderRadius: 'var(--radius)',
            width: 40,
            height: 40,
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            fontSize: '1.2rem',
          }}
        >
          {menuOpen ? '✕' : '☰'}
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
                fontSize: '2rem',
                color: 'var(--text-primary)',
                textDecoration: 'none',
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

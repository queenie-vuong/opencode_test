import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '2px solid var(--border)',
      padding: '48px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 24,
    }}>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontWeight: 900,
        fontSize: '1.8rem',
        letterSpacing: '-0.04em',
      }}>
        <span style={{ color: 'var(--accent)' }}>M</span>imo
      </div>

      <div style={{
        display: 'flex',
        gap: 32,
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        {[
          { to: '/projects', label: 'Projects' },
          { to: '/blog', label: 'Blog' },
          { to: '/about', label: 'About' },
          { to: '/contact', label: 'Contact' },
        ].map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            {label}
          </Link>
        ))}
      </div>

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.65rem',
        letterSpacing: '0.1em',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
      }}>
        &copy; {new Date().getFullYear()} Mimo V25 Pro &mdash; All rights reserved
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      width: '100%',
      padding: '40px 24px',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{
        maxWidth: 1000,
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.62rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}>
          Kimi K2.6 · The Athenaeum of Cognition
        </div>

        <div style={{ display: 'flex', gap: 24 }}>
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
                fontSize: '0.62rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

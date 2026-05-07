import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      padding: '48px 24px',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
      }}>
        <span style={{ color: 'var(--neon-cyan)' }}>{'{ '}</span>
        <span>MINIMAX M27</span>
        <span style={{ color: 'var(--neon-magenta)' }}>{'}'}</span>
      </div>
      <div className="mono-caption">
        Tokyo Night Cyberpunk Aesthetic
      </div>
      <div style={{ display: 'flex', gap: 24, marginTop: 8 }}>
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
              fontSize: '0.65rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              textDecoration: 'none',
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </footer>
  )
}
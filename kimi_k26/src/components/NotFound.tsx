import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '100dvh', textAlign: 'center' }}>
      <div className="section-inner">
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--burgundy)',
          marginBottom: 16,
        }}>
          Error 404
        </div>

        <h1 style={{
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          color: 'var(--text-accent)',
          marginBottom: 16,
        }}>
          404
        </h1>

        <p style={{
          fontFamily: 'var(--font-heading)',
          fontStyle: 'italic',
          fontSize: '1.2rem',
          color: 'var(--text-secondary)',
          marginBottom: 40,
        }}>
          This manuscript has been misplaced. The shelves do not know it.
        </p>

        <Link to="/" className="btn-primary">
          Return to the Athenaeum
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>→</span>
        </Link>
      </div>
    </section>
  )
}

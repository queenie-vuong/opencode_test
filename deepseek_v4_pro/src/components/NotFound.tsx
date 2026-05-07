import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '100dvh', textAlign: 'center' }}>
      <div className="section-inner">
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--ruby)',
          marginBottom: 16,
        }}>
          Error 404
        </div>

        <h1 style={{
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          background: 'linear-gradient(160deg, var(--text-accent) 0%, var(--ruby) 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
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
          Signal lost. This wavelength does not exist.
        </p>

        <Link to="/" className="btn-primary">
          Return to Base
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>→</span>
        </Link>
      </div>
    </section>
  )
}

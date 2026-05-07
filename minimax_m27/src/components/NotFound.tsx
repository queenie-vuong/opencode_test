import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner" style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(5rem, 15vw, 10rem)',
          fontWeight: 800,
          color: 'var(--neon-red)',
          lineHeight: 1,
          textShadow: '0 0 60px var(--neon-red-glow)',
          marginBottom: 24,
        }}>
          404
        </div>
        <div className="mono-caption" style={{
          color: 'var(--neon-cyan)',
          letterSpacing: '0.2em',
          fontSize: '0.75rem',
          marginBottom: 16,
        }}>
          // PAGE_NOT_FOUND
        </div>
        <h2 style={{ marginBottom: 12 }}>Signal Lost</h2>
        <p style={{ margin: '0 auto 36px', color: 'var(--text-secondary)' }}>
          The requested resource has drifted beyond the event horizon.
        </p>
        <Link to="/" className="btn-primary">
          ← return_home
        </Link>
      </div>
    </section>
  )
}
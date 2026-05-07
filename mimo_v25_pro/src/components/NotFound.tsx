import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '100dvh' }}>
      <div className="section-inner" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: '60dvh',
      }}>
        <div style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(6rem, 15vw, 12rem)',
          fontWeight: 900,
          color: 'var(--accent)',
          lineHeight: 1,
          letterSpacing: '-0.06em',
          marginBottom: 16,
        }}>
          404
        </div>
        <h2 style={{
          fontSize: 'clamp(1.3rem, 3vw, 2rem)',
          marginBottom: 16,
        }}>
          Page Not Found
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          marginBottom: 40,
          maxWidth: 400,
        }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

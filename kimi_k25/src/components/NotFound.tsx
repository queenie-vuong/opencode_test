import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="section-inner" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: '60vh',
      }}>
        {/* Decorative element */}
        <div style={{
          marginBottom: '32px',
          opacity: 0.3,
        }}>
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="55" stroke="var(--sage)" strokeWidth="1" fill="none" strokeDasharray="4 4" />
            <text 
              x="60" 
              y="68" 
              textAnchor="middle" 
              fontFamily="var(--font-display)" 
              fontSize="32" 
              fill="var(--forest)"
            >
              404
            </text>
          </svg>
        </div>

        <h1 style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          marginBottom: '16px',
        }}>
          Specimen Not Found
        </h1>

        <p style={{
          fontSize: '1.05rem',
          maxWidth: '450px',
          marginBottom: '32px',
          lineHeight: 1.7,
        }}>
          Like a mislabeled specimen in a vast herbarium, this page seems to have 
          been misplaced. Perhaps it was never collected, or perhaps it has been 
          moved to a different drawer.
        </p>

        <div style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <Link to="/" className="btn-ornate">
            Return to Atrium
          </Link>
          <Link to="/projects" className="btn-outline-ornate">
            Browse Collection
          </Link>
        </div>

        {/* Decorative divider */}
        <div className="divider-ornate" style={{ 
          width: '200px', 
          marginTop: '48px',
          opacity: 0.4,
        }}>
          <span className="ornament">❧</span>
        </div>
      </div>
    </section>
  )
}

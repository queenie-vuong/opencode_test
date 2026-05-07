import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const [featured, setFeatured] = useState<Project[]>([])

  useEffect(() => { setLoaded(true) }, [])

  useEffect(() => {
    api.projects.featured().then(setFeatured).catch(() => {})
  }, [])

  const fadeUp = (delay: number): React.CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
  })

  return (
    <section className="section" style={{ minHeight: '100dvh', paddingTop: 0, paddingBottom: 0 }}>
      <div className="section-inner" style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        minHeight: '100dvh',
      }}>
        <span style={{
          ...fadeUp(0),
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: 24,
        }}>
          — The Athenaeum of Cognition —
        </span>

        <h1 style={{
          ...fadeUp(0.15),
          fontSize: 'clamp(3.5rem, 10vw, 8rem)',
          lineHeight: 0.95,
          marginBottom: 16,
          fontWeight: 700,
          letterSpacing: '-0.02em',
        }}>
          <span style={{ color: 'var(--text-accent)' }}>Kimi</span>
          <span style={{ fontWeight: 300, fontStyle: 'italic', color: 'var(--gold)' }}> K2.6</span>
        </h1>

        <div style={{
          ...fadeUp(0.3),
          fontSize: 'clamp(1.1rem, 2.5vw, 1.7rem)',
          fontFamily: 'var(--font-heading)',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          marginBottom: 36,
          fontWeight: 400,
        }}>
          Where thought finds its natural habitat
        </div>

        <p style={{
          ...fadeUp(0.45),
          fontSize: '1.05rem',
          maxWidth: 520,
          color: 'var(--text-secondary)',
          marginBottom: 48,
          lineHeight: 1.85,
        }}>
          Beyond the algorithmic surface lies a deeper chamber of understanding.
          <br />
          <span className="accent-italic">Wisdom. Precision. Foresight.</span>
        </p>

        <div style={{
          ...fadeUp(0.6),
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          <Link to="/projects" className="btn-primary">
            Explore the Collection
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>→</span>
          </Link>
          <Link to="/about" className="btn-outline">
            About the Athenaeum
          </Link>
        </div>

        <div style={{
          ...fadeUp(0.8),
          display: 'flex', gap: 48, marginTop: 72, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          {[
            { value: '685B', label: 'Parameters' },
            { value: '128K', label: 'Context' },
            { value: '60+', label: 'Languages' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.2rem',
                fontWeight: 700,
                color: 'var(--gold)',
                lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div className="mono-caption" style={{ marginTop: 8 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {featured.length > 0 && (
        <div style={{
          width: '100%',
          maxWidth: 1000,
          marginTop: -80,
          padding: '0 24px 120px',
        }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="ornament"><span>◆</span></div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginTop: 8 }}>
              Featured <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Works</span>
            </h2>
          </div>
          <div className="grid-3">
            {featured.slice(0, 3).map((p, i) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className={`reveal reveal-delay-${i + 1}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="surface"
                  style={{
                    padding: 28,
                    height: '100%',
                    transition: 'all 0.4s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderLeftColor = 'var(--burgundy)'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderLeftColor = 'var(--gold)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.3rem',
                    fontWeight: 600,
                    color: 'var(--text-accent)',
                    marginBottom: 10,
                  }}>
                    {p.title}
                  </div>
                  <p style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: 16,
                  }}>
                    {p.description}
                  </p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {p.technologies.slice(0, 3).map((t) => (
                      <span key={t} className="tag tag-sm">{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div style={{
        position: 'absolute',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        animation: 'bob 3s ease-in-out infinite',
      }}>
        <div style={{
          width: 1,
          height: 36,
          background: 'linear-gradient(180deg, var(--gold) 0%, transparent 100%)',
          opacity: 0.35,
        }} />
      </div>

      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
      `}</style>
    </section>
  )
}

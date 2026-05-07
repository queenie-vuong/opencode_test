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
    transform: loaded ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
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
          fontSize: '0.7rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--ruby)',
          marginBottom: 20,
        }}>
          — Spectral Engine Active —
        </span>

        <h1 style={{
          ...fadeUp(0.12),
          fontSize: 'clamp(3.5rem, 10vw, 8rem)',
          lineHeight: 0.92,
          marginBottom: 12,
          background: 'linear-gradient(160deg, #e8e6f0 20%, #e8a838 50%, #3b82f6 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 0 60px rgba(232,168,56,0.08))',
        }}>
          DEEPSEEK
        </h1>

        <div style={{
          ...fadeUp(0.24),
          fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)',
          fontFamily: 'var(--font-heading)',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          marginBottom: 32,
          fontWeight: 300,
        }}>
          V4 Pro<span style={{ color: 'var(--amber)', fontStyle: 'normal' }}> /</span> Spectral Intelligence
        </div>

        <p style={{
          ...fadeUp(0.36),
          fontSize: '1.05rem',
          maxWidth: 540,
          color: 'var(--text-secondary)',
          marginBottom: 48,
          lineHeight: 1.8,
        }}>
          Beyond the visible spectrum of conventional AI lies a new wavelength of understanding.
          <br />
          <span className="spectral-accent">Precision. Depth. Clarity.</span>
        </p>

        <div style={{
          ...fadeUp(0.48),
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          <Link to="/projects" className="btn-primary">
            Explore Projects
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>→</span>
          </Link>
          <Link to="/about" className="btn-outline">
            About V4 Pro
          </Link>
        </div>

        <div style={{
          ...fadeUp(0.6),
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
                fontSize: '2.4rem',
                fontWeight: 700,
                color: 'var(--amber)',
                lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div className="mono-caption" style={{ marginTop: 6 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {featured.length > 0 && (
        <div style={{
          width: '100%',
          maxWidth: 1100,
          marginTop: -80,
          paddingBottom: 120,
          padding: '0 24px 120px',
        }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="tag">FEATURED WORK</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginTop: 16 }}>
              Spectral <span style={{ color: 'var(--amber)' }}>Projects</span>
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
                  className="glass"
                  style={{
                    padding: 28,
                    height: '100%',
                    transition: 'all 0.4s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--amber)'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    color: 'var(--text-accent)',
                    marginBottom: 8,
                  }}>
                    {p.title}
                  </div>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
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
          background: 'linear-gradient(180deg, var(--amber) 0%, transparent 100%)',
          opacity: 0.4,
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

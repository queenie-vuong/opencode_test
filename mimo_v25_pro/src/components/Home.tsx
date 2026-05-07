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
    transform: loaded ? 'translateY(0)' : 'translateY(32px)',
    transition: `opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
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
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: 24,
          fontWeight: 700,
        }}>
          &mdash; Sparse Expert Architecture Active &mdash;
        </span>

        <h1 style={{
          ...fadeUp(0.1),
          lineHeight: 0.9,
          marginBottom: 16,
          color: 'var(--text-accent)',
        }}>
          MIMO
        </h1>

        <div style={{
          ...fadeUp(0.2),
          fontSize: 'clamp(1rem, 2.2vw, 1.6rem)',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          color: 'var(--text-muted)',
          marginBottom: 32,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>
          V25 <span style={{ color: 'var(--accent)' }}>/</span> Pro
        </div>

        <p style={{
          ...fadeUp(0.3),
          fontSize: '1.1rem',
          maxWidth: 520,
          color: 'var(--text-secondary)',
          marginBottom: 48,
          lineHeight: 1.8,
          fontFamily: 'var(--font-body)',
        }}>
          Intelligence routed through precision, not brute force.
          <br />
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontStyle: 'italic',
            color: 'var(--accent)',
            fontWeight: 600,
          }}>Efficient. Expert. Exact.</span>
        </p>

        <div style={{
          ...fadeUp(0.4),
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          <Link to="/projects" className="btn-primary">
            Explore Work
          </Link>
          <Link to="/about" className="btn-outline">
            About Mimo
          </Link>
        </div>

        <div style={{
          ...fadeUp(0.5),
          display: 'flex', gap: 56, marginTop: 80, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          {[
            { value: '256B', label: 'Parameters' },
            { value: '128K', label: 'Context' },
            { value: '60+', label: 'Languages' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.8rem',
                fontWeight: 900,
                color: 'var(--accent)',
                lineHeight: 1,
                letterSpacing: '-0.04em',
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
          maxWidth: 1100,
          marginTop: -80,
          paddingBottom: 120,
          padding: '0 24px 120px',
        }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="tag">Featured Work</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginTop: 16 }}>
              Selected <span style={{ color: 'var(--accent)' }}>Projects</span>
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
                  className="card"
                  style={{ padding: 28, height: '100%', cursor: 'pointer' }}
                >
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--text-accent)',
                    marginBottom: 10,
                    letterSpacing: '-0.02em',
                  }}>
                    {p.title}
                  </div>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    marginBottom: 20,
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
          width: 2,
          height: 40,
          background: 'var(--accent)',
          opacity: 0.3,
        }} />
      </div>

      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  )
}

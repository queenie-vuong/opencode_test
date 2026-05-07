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
    transition: `opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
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
        <div style={fadeUp(0)}>
          <span className="mono-caption" style={{ color: 'var(--neon-green)', letterSpacing: '0.25em' }}>
            // SYSTEM ONLINE
          </span>
        </div>

        <h1
          data-text="MINIMAX"
          className="glitch"
          style={{
            ...fadeUp(0.14),
            fontSize: 'clamp(4rem, 12vw, 9rem)',
            lineHeight: 0.88,
            marginBottom: 10,
            color: 'var(--text-bright)',
            letterSpacing: '0.06em',
            textShadow: '0 0 80px rgba(122,162,247,0.15)',
          }}
        >
          MINIMAX
        </h1>

        <div style={{
          ...fadeUp(0.28),
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 36,
        }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
            fontWeight: 700,
            color: 'var(--neon-magenta)',
            letterSpacing: '0.04em',
          }}>
            M27
          </span>
          <span style={{ color: 'var(--border-bright)', fontSize: '1.2rem' }}>|</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
            fontWeight: 400,
            color: 'var(--text-muted)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}>
            Neural Intelligence Engine
          </span>
        </div>

        <p style={{
          ...fadeUp(0.38),
          fontSize: '1rem',
          maxWidth: 520,
          color: 'var(--text-secondary)',
          marginBottom: 44,
          lineHeight: 1.85,
        }}>
          Pushing the boundaries of machine intelligence.
          <br />
          <span style={{ color: 'var(--neon-cyan)' }}>Context-aware. Efficient. Scalable.</span>
        </p>

        <div style={{
          ...fadeUp(0.5),
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          <Link to="/projects" className="btn-primary">
            ./explore_projects
            <span style={{ opacity: 0.7 }}>→</span>
          </Link>
          <Link to="/about" className="btn-outline">
            about_m27
          </Link>
        </div>

        <div style={{
          ...fadeUp(0.62),
          display: 'flex',
          gap: 64,
          marginTop: 80,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {[
            { value: '32B', label: 'Parameters' },
            { value: '256K', label: 'Context' },
            { value: '98.2%', label: 'Accuracy' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '2.4rem',
                fontWeight: 800,
                color: 'var(--neon-cyan)',
                lineHeight: 1,
                textShadow: '0 0 30px var(--neon-cyan-glow)',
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
          marginTop: -60,
          padding: '0 24px 100px',
        }}>
          <div style={{ textAlign: 'center', marginBottom: 48, animation: 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both' }}>
            <span className="tag">FEATURED WORK</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginTop: 16 }}>
              Recent <span style={{ color: 'var(--neon-magenta)' }}>Projects</span>
            </h2>
          </div>
          <div className="grid-3">
            {featured.slice(0, 3).map((p, i) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                style={{
                  textDecoration: 'none',
                  animation: `fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${0.15 + i * 0.1}s both`,
                }}
              >
                <div
                  className="terminal-card scanline-hover"
                  style={{ padding: 24, height: '100%' }}
                >
                  <div className="terminal-bar" style={{ margin: '-24px -24px 20px', padding: '10px 16px' }}>
                    <div className="terminal-dot red" />
                    <div className="terminal-dot amber" />
                    <div className="terminal-dot green" />
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--text-bright)',
                    marginBottom: 8,
                  }}>
                    {p.title}
                  </div>
                  <p style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    marginBottom: 16,
                  }}>
                    {p.description}
                  </p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {p.technologies.slice(0, 3).map((t) => (
                      <span key={t} className="tag">{t}</span>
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
        bottom: 28,
        left: '50%',
        transform: 'translateX(-50%)',
        animation: 'bob 2.8s ease-in-out infinite',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.55rem',
          letterSpacing: '0.2em',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
        }}>
          scroll
        </span>
        <div style={{
          width: 1,
          height: 32,
          background: 'linear-gradient(180deg, var(--neon-cyan) 0%, transparent 100%)',
          opacity: 0.35,
        }} />
      </div>

      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
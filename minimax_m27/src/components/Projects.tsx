import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.projects.list()
      .then((data) => {
        setProjects(data)
        setLoading(false)
      })
      .catch((e) => {
        setError(e.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="tag magenta">// PROJECTS</span>
            <h2 style={{ marginTop: 16 }}>
              Project <span style={{ color: 'var(--neon-cyan)' }}>Portfolio</span>
            </h2>
          </div>
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton" style={{ height: 220 }} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <span className="tag" style={{ color: 'var(--neon-red)', background: 'var(--neon-red-dim)' }}>
            ERROR
          </span>
          <h2 style={{ marginTop: 16, color: 'var(--neon-red)' }}>
            Failed to load projects
          </h2>
          <p style={{ marginTop: 12, color: 'var(--text-secondary)' }}>
            {error}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="tag magenta">// PROJECTS</span>
          <h2 style={{ marginTop: 16 }}>
            Project <span style={{ color: 'var(--neon-cyan)' }}>Portfolio</span>
          </h2>
          <p style={{ margin: '12px auto 0', color: 'var(--text-secondary)' }}>
            Systems, models, and infrastructure built at the frontier.
          </p>
        </div>

        <div className="grid-3">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              style={{
                textDecoration: 'none',
                animation: `fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.08}s both`,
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
                {p.featured && (
                  <span className="tag magenta" style={{ marginBottom: 12, display: 'inline-block' }}>
                    featured
                  </span>
                )}
                <h3 style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: 'var(--text-bright)',
                  marginBottom: 8,
                }}>
                  {p.title}
                </h3>
                <p style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: 16,
                }}>
                  {p.description}
                </p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {p.technologies.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <style>{`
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
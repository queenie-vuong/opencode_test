import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [, setError] = useState<string | null>(null)

  useEffect(() => {
    api.projects.list()
      .then(setProjects)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="ornament"><span>◆</span></div>
          <h2 style={{ marginTop: 8 }}>
            The <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Collection</span>
          </h2>
          <p style={{ margin: '12px auto 0', color: 'var(--text-secondary)' }}>
            A curated selection of scholarly works and instruments.
          </p>
        </div>

        {loading ? (
          <div className="grid-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 220 }} />
            ))}
          </div>
        ) : (
          <div className="grid-3">
            {projects.map((p, i) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}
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
                  {p.featured && (
                    <span className="tag tag-sm" style={{ marginBottom: 12, display: 'inline-block', color: 'var(--burgundy)', background: 'var(--burgundy-dim)', borderColor: 'rgba(124,45,65,0.15)' }}>
                      Featured
                    </span>
                  )}
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.3rem',
                    fontWeight: 600,
                    color: 'var(--text-accent)',
                    marginBottom: 10,
                  }}>
                    {p.title}
                  </h3>
                  <p style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: 16,
                  }}>
                    {p.description}
                  </p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {p.technologies.map((t) => (
                      <span key={t} className="tag tag-sm">{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

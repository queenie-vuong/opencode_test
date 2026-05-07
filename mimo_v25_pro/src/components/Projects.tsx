import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    api.projects.list().then(setProjects).catch(() => {})
  }, [])

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 56 }}>
          <span className="tag">All Projects</span>
          <h1 style={{ marginTop: 16, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            Our <span style={{ color: 'var(--accent)' }}>Work</span>
          </h1>
          <p style={{ fontSize: '1.05rem', marginTop: 12, maxWidth: 560 }}>
            A collection of systems, tools, and experiments built at the intersection of AI and engineering.
          </p>
        </div>

        <div className="grid-2">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className={`reveal reveal-delay-${(i % 4) + 1}`}
              style={{ textDecoration: 'none' }}
            >
              <div className="card" style={{ padding: 32, height: '100%', cursor: 'pointer' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: 'var(--text-accent)',
                  }}>
                    {p.title}
                  </h3>
                  {p.featured && (
                    <span className="tag tag-sm" style={{ background: 'var(--accent)', color: '#fff', border: 'none' }}>
                      Featured
                    </span>
                  )}
                </div>
                <p style={{
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.7,
                  marginBottom: 20,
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
      </div>
    </section>
  )
}

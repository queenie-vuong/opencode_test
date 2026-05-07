import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setError('No slug provided')
      setLoading(false)
      return
    }
    api.projects.get(slug)
      .then((data) => {
        setProject(data)
        setLoading(false)
      })
      .catch((e) => {
        setError(e.message)
        setLoading(false)
      })
  }, [slug])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner">
          <div className="skeleton" style={{ height: 400, borderRadius: 'var(--radius-lg)' }} />
        </div>
      </section>
    )
  }

  if (error || !project) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <span className="mono-caption" style={{ color: 'var(--neon-red)' }}>
            // ERROR: PROJECT_NOT_FOUND
          </span>
          <h2 style={{ marginTop: 16 }}>Project not found</h2>
          <Link to="/projects" className="btn-outline" style={{ marginTop: 32 }}>
            ← back_projects
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner">
        <div style={{ animation: 'fadeSlideIn 0.4s ease both' }}>
          <Link
            to="/projects"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--neon-cyan)',
              textDecoration: 'none',
              letterSpacing: '0.06em',
            }}
          >
            ← all_projects
          </Link>
        </div>

        <div className="terminal-card" style={{ marginTop: 32, padding: 40, animation: 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both' }}>
          <div className="terminal-bar">
            <div className="terminal-dot red" />
            <div className="terminal-dot amber" />
            <div className="terminal-dot green" />
          </div>

          <div style={{ padding: '32px 0' }}>
            <span className="tag" style={{ marginBottom: 16 }}>{project.slug}</span>
            <h1 style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: 'var(--text-bright)',
              marginTop: 16,
              marginBottom: 20,
            }}>
              {project.title}
            </h1>

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: 24,
              maxWidth: 680,
            }}>
              {project.description}
            </p>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 32 }}>
              {project.technologies.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <hr className="divider" style={{ margin: '24px 0' }} />

            {project.content && (
              <div className="page-content">
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>{project.content}</p>
              </div>
            )}
          </div>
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
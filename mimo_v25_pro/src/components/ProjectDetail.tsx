import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState<Project | null>(null)

  useEffect(() => {
    if (slug) api.projects.get(slug).then(setProject).catch(() => {})
  }, [slug])

  if (!project) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner page-content">
          <div className="skeleton" style={{ height: 48, width: '60%', marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 20, width: '100%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 20, width: '80%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 200, width: '100%' }} />
        </div>
      </section>
    )
  }

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('## ')) {
        return <h2 key={i}>{line.slice(3)}</h2>
      }
      if (line.startsWith('### ')) {
        return <h3 key={i}>{line.slice(4)}</h3>
      }
      if (line.startsWith('- ')) {
        return <li key={i} style={{ marginLeft: 20, color: 'var(--text-secondary)', marginBottom: 4 }}>{line.slice(2)}</li>
      }
      if (line.startsWith('```')) return null
      if (line.trim() === '') return <br key={i} />
      return <p key={i}>{line}</p>
    })
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner page-content">
        <div className="reveal">
          <Link
            to="/projects"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              textDecoration: 'none',
              marginBottom: 32,
              display: 'inline-block',
            }}
          >
            &larr; Back to Projects
          </Link>

          <h1 style={{ marginBottom: 16 }}>{project.title}</h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            marginBottom: 24,
            lineHeight: 1.8,
          }}>
            {project.description}
          </p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
            {project.technologies.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>

          <div className="divider" style={{ marginBottom: 40 }} />

          <div style={{ lineHeight: 1.8 }}>
            {renderContent(project.content)}
          </div>

          {(project.github_url || project.live_url) && (
            <div style={{
              display: 'flex',
              gap: 16,
              marginTop: 48,
              paddingTop: 32,
              borderTop: '2px solid var(--border)',
            }}>
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  GitHub &rarr;
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Live Demo &rarr;
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!slug) return
    api.projects.get(slug)
      .then(setProject)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="page-content narrow">
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text short" />
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="page-content narrow">
        <Link to="/projects" className="back-link">Projects</Link>
        <p style={{ color: 'var(--c-accent)' }}>{error || 'Project not found'}</p>
      </div>
    )
  }

  return (
    <div className="page-content narrow">
      <div className="detail-top-bar">
        <Link to="/projects" className="back-link">Projects</Link>
        {project.featured && <span className="featured-badge">Featured</span>}
      </div>

      <h1 className="reveal">{project.title}</h1>
      <p className="reveal reveal-delay-1" style={{ color: 'var(--c-text-2)', fontSize: '1.05rem' }}>
        {project.description}
      </p>

      <div className="reveal reveal-delay-2" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '1.5rem 0' }}>
        {project.technologies.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>

      <div className="reveal reveal-delay-3" style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
        {project.github_url && (
          <a href={project.github_url} className="btn btn-outline" target="_blank" rel="noopener noreferrer">Source Code</a>
        )}
        {project.live_url && (
          <a href={project.live_url} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Live Demo</a>
        )}
      </div>

      <div className="section-divider" />

      <div className="blog-post-body reveal reveal-delay-4">
        {project.content.split('\n').map((paragraph, i) => {
          if (!paragraph.trim()) return null
          if (paragraph.startsWith('## ')) return <h2 key={i}>{paragraph.replace('## ', '')}</h2>
          if (paragraph.startsWith('### ')) return <h3 key={i}>{paragraph.replace('### ', '')}</h3>
          if (paragraph.startsWith('- ')) return <li key={i}>{paragraph.replace('- ', '')}</li>
          return <p key={i}>{paragraph}</p>
        })}
      </div>
    </div>
  )
}
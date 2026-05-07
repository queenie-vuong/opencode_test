import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

function renderContent(content: string) {
  return content.split('\n').map((line, i) => {
    if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>
    if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>
    if (line.startsWith('- ')) return <li key={i}>{line.slice(2)}</li>
    if (line.startsWith('```')) return null
    if (line.trim() === '') return <br key={i} />
    return <p key={i}>{line}</p>
  })
}

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    api.projects.get(slug)
      .then(setProject)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="container section"><div className="skeleton" style={{ height: '400px' }} /></div>
  if (!project) return <div className="container section"><h2>Project not found</h2></div>

  return (
    <section className="section">
      <div className="container project-detail">
        <Link to="/projects" className="back-link reveal">← Back to Projects</Link>
        <div className="project-header reveal">
          <span className="section-label">{project.technologies.slice(0, 3).join(' / ')}</span>
          <h1 className="project-title">{project.title}</h1>
          <p className="project-description">{project.description}</p>
        </div>
        <div className="card project-body reveal">
          <div className="project-markdown">
            {renderContent(project.content)}
          </div>
        </div>
        <div className="project-links reveal">
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 2.612.196.24.066.488.1 1.07.1 1.07 0 1.334-.033 1.573-.066 1.008.322 2.612.196 1.236 1.84 1.236 3.221-.762.84-1.236 1.91-1.236 3.221 0 4.588-2.783 5.607-5.439 5.902.429.369.814 1.101.814 2.219v3.281c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              Source
            </a>
          )}
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Live Demo
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

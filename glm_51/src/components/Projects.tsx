import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.projects.list()
      .then(setProjects)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page-content">
      <span className="label-tag">Portfolio</span>
      <h1 className="reveal">Projects</h1>
      <p className="reveal reveal-delay-1" style={{ color: 'var(--c-text-2)', maxWidth: '600px' }}>
        A curated selection of work built with and powered by GLM-5.1 — from multimodal reasoning engines to creative AI tools.
      </p>

      <div style={{ marginTop: '3rem' }}>
        {loading ? (
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton skeleton-card" />
            ))}
          </div>
        ) : (
          <div className="grid-3">
            {projects.map((project, i) => (
              <Link key={project.id} to={`/projects/${project.slug}`} className={`card-link reveal reveal-delay-${Math.min(i + 1, 6)}`}>
                <article className="card project-card">
                  {project.featured && <span className="featured-badge" style={{ marginBottom: '0.6rem' }}>Featured</span>}
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.description}</p>
                  <div className="project-card-footer">
                    {project.technologies.slice(0, 4).map((t) => (
                      <span key={t} className="tag tag-sm">{t}</span>
                    ))}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
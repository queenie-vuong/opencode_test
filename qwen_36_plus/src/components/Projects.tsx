import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.projects.list()
      .then(setProjects)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <span className="section-label reveal">Projects</span>
          <h2 className="section-title reveal">All Work</h2>
          <div className="projects-grid">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="card project-card skeleton-card">
                <div className="skeleton" style={{ height: '120px', borderRadius: '2px' }} />
                <div className="skeleton" style={{ height: '24px', width: '60%', marginTop: '1.5rem' }} />
                <div className="skeleton" style={{ height: '16px', width: '80%', marginTop: '0.75rem' }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <span className="section-label reveal">Projects</span>
        <h2 className="section-title reveal">All Work</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="card project-card reveal">
              <div className="project-accent" />
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.technologies.slice(0, 4).map(tech => (
                    <span key={tech} className="tag">{tech}</span>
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

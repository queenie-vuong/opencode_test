import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export function Home() {
  const [featured, setFeatured] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.projects.featured()
      .then(setFeatured)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-eyebrow reveal">
          <span className="section-label">Next-Generation Platform</span>
        </div>
        
        <h1 className="hero-title reveal">
          <span className="hero-title-line">Engineered</span>
          <span className="hero-title-line hero-accent">Intelligence</span>
        </h1>

        <p className="hero-description reveal">
          A platform built at the intersection of research and production. 
          Performance, flexibility, and developer experience — without compromise.
        </p>

        <div className="hero-stats reveal">
          <div className="stat">
            <span className="stat-value">685B</span>
            <span className="stat-label">Parameters</span>
          </div>
          <div className="stat">
            <span className="stat-value">128K</span>
            <span className="stat-label">Context Window</span>
          </div>
          <div className="stat">
            <span className="stat-value">60+</span>
            <span className="stat-label">Languages</span>
          </div>
        </div>

        <div className="hero-actions reveal">
          <Link to="/projects" className="btn btn-primary">Explore Projects</Link>
          <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
        </div>
      </div>

      {!loading && featured.length > 0 && (
        <div className="container">
          <div className="divider" />
          <div className="featured-section">
            <span className="section-label reveal">Featured Work</span>
            <div className="featured-grid">
              {featured.slice(0, 3).map((project, i) => (
                <Link key={project.slug} to={`/projects/${project.slug}`} className="card featured-card reveal">
                  <div className="featured-index">{String(i + 1).padStart(2, '0')}</div>
                  <div className="featured-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="featured-tags">
                      {project.technologies.slice(0, 3).map(tech => (
                        <span key={tech} className="tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

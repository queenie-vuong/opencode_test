import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Project } from '../types'

export default function Home() {
  const [featured, setFeatured] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.projects.featured()
      .then(setFeatured)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <section className="hero">
        <span className="hero-eyebrow">Zhipu AI &mdash; Next Generation</span>
        <h1 className="hero-title">
          <span className="text-gradient">GLM-5.1</span>
        </h1>
        <p className="hero-subtitle">Intelligence in Bloom &mdash; Multimodal, Adaptive, Boundless</p>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">1.2T</span>
            <span className="hero-stat-label">Parameters</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">256K</span>
            <span className="hero-stat-label">Context</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">97+</span>
            <span className="hero-stat-label">Languages</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">MoE</span>
            <span className="hero-stat-label">Architecture</span>
          </div>
        </div>

        <div className="hero-actions">
          <Link to="/projects" className="btn btn-primary">Explore Projects</Link>
          <Link to="/about" className="btn btn-outline">Learn More</Link>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-indicator-bar" />
        </div>
      </section>

      <section className="featured-section">
        <div className="featured-header">
          <h2 className="reveal">Featured Projects</h2>
          <Link to="/projects" className="btn btn-outline reveal reveal-delay-1" style={{ fontSize: '0.68rem' }}>
            View All &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="grid-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton skeleton-card" />
            ))}
          </div>
        ) : (
          <div className="grid-3">
            {featured.map((project, i) => (
              <Link key={project.id} to={`/projects/${project.slug}`} className={`card-link reveal reveal-delay-${Math.min(i + 1, 6)}`}>
                <article className="card project-card">
                  {project.featured && <span className="featured-badge" style={{ marginBottom: '0.6rem' }}>Featured</span>}
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.description}</p>
                  <div className="project-card-footer">
                    {project.technologies.slice(0, 3).map((t) => (
                      <span key={t} className="tag tag-sm">{t}</span>
                    ))}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
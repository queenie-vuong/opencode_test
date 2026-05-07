import { useState, useEffect } from 'react'
import { api } from '../api/client'
import type { About } from '../types'

export function About() {
  const [about, setAbout] = useState<About | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.about.get()
      .then(setAbout)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="container section"><div className="skeleton" style={{ height: '300px' }} /></div>
  if (!about) return <div className="container section"><h2>About not found</h2></div>

  return (
    <section className="section">
      <div className="container about-layout">
        <div className="about-main">
          <span className="section-label reveal">About</span>
          <h1 className="section-title reveal">{about.title}</h1>
          <div className="about-bio reveal">
            {about.bio.split('\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="about-sidebar">
          <div className="card about-skills reveal">
            <h3>Capabilities</h3>
            <div className="skills-grid">
              {about.skills.map(skill => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>
          <div className="card about-experience reveal">
            <h3>Experience</h3>
            <p>{about.experience}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

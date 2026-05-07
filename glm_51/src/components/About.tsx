import { useState, useEffect } from 'react'
import { api } from '../api/client'
import type { About } from '../types'

export default function About() {
  const [about, setAbout] = useState<About | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.about.get()
      .then(setAbout)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const capabilities = [
    { key: 'Context Window', val: '256K tokens' },
    { key: 'Parameters', val: '1.2T (MoE)' },
    { key: 'Active Parameters', val: '~28B' },
    { key: 'Training Data', val: '14T tokens' },
    { key: 'Languages', val: '97+' },
    { key: 'Architecture', val: 'MoE + RLHF' },
  ]

  return (
    <div className="page-content">
      <span className="label-tag">About</span>
      <h1 className="reveal">GLM-5.1</h1>
      <p className="reveal reveal-delay-1" style={{ color: 'var(--c-text-2)', maxWidth: '700px' }}>
        Intelligence in Bloom &mdash; a next-generation large language model by Zhipu AI, engineered for multimodal reasoning, creative generation, and adaptive problem-solving.
      </p>

      <div className="about-grid" style={{ marginTop: '3rem' }}>
        <div>
          {loading ? (
            <>
              <div className="skeleton skeleton-text" />
              <div className="skeleton skeleton-text" />
              <div className="skeleton skeleton-text short" />
            </>
          ) : (
            <div className="about-bio reveal reveal-delay-2">{about?.bio}</div>
          )}

          <div className="reveal reveal-delay-3" style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Technologies &amp; Skills</h3>
            <div className="skills-list">
              {loading ? (
                <div className="skeleton skeleton-text short" />
              ) : (
                about?.skills.map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="about-sidebar">
          <h3 className="reveal reveal-delay-2" style={{ marginBottom: '1rem' }}>Capabilities</h3>
          {capabilities.map((cap, i) => (
            <div key={cap.key} className={`about-capability reveal reveal-delay-${Math.min(i + 2, 6)}`}>
              <span className="about-capability-key">{cap.key}</span>
              <span className="about-capability-val">{cap.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
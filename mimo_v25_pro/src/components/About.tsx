import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { About } from '../types'

export default function About() {
  const [about, setAbout] = useState<About | null>(null)

  useEffect(() => {
    api.about.get().then(setAbout).catch(() => {})
  }, [])

  if (!about) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner page-content">
          <div className="skeleton" style={{ height: 48, width: '50%', marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 20, width: '100%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 20, width: '90%', marginBottom: 12 }} />
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner page-content">
        <div className="reveal">
          <span className="tag">About</span>
          <h1 style={{ marginTop: 16, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            {about.title}
          </h1>
        </div>

        <div className="reveal reveal-delay-1" style={{ marginTop: 32 }}>
          {about.bio.split('\n\n').map((paragraph, i) => (
            <p key={i} style={{
              fontSize: '1.05rem',
              lineHeight: 1.9,
              color: 'var(--text-secondary)',
              marginBottom: 24,
            }}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="divider reveal reveal-delay-2" style={{ margin: '40px 0' }} />

        <div className="reveal reveal-delay-2">
          <h2 style={{ marginBottom: 24 }}>
            Core <span style={{ color: 'var(--accent)' }}>Skills</span>
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 12,
          }}>
            {about.skills.map((skill, i) => (
              <div
                key={skill}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.04em',
                  color: 'var(--text-secondary)',
                  padding: '12px 16px',
                  border: '2px solid var(--border)',
                  borderLeft: '3px solid var(--accent)',
                  background: 'var(--bg-surface)',
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6rem',
                  color: 'var(--text-muted)',
                  marginRight: 8,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="divider reveal reveal-delay-3" style={{ margin: '40px 0' }} />

        <div className="reveal reveal-delay-3">
          <h2 style={{ marginBottom: 24 }}>
            Experience &amp; <span style={{ color: 'var(--accent)' }}>Scale</span>
          </h2>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: 1.9,
            color: 'var(--text-secondary)',
          }}>
            {about.experience}
          </p>
        </div>
      </div>
    </section>
  )
}

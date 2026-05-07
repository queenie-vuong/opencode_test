import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { About } from '../types'

export default function About() {
  const [about, setAbout] = useState<About | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.about.get()
      .then((data) => {
        setAbout(data)
        setLoading(false)
      })
      .catch((e) => {
        setError(e.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner">
          <div className="skeleton" style={{ height: 300 }} />
        </div>
      </section>
    )
  }

  if (error || !about) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <span className="tag" style={{ color: 'var(--neon-red)', background: 'var(--neon-red-dim)' }}>ERROR</span>
          <h2 style={{ marginTop: 16, color: 'var(--neon-red)' }}>Failed to load about</h2>
          <p style={{ marginTop: 12 }}>{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner" style={{ maxWidth: 800 }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="tag magenta">// ABOUT</span>
          <h2 style={{ marginTop: 16 }}>
            The <span style={{ color: 'var(--neon-cyan)' }}>Engine</span>
          </h2>
        </div>

        <div style={{ animation: 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both' }}>
          <div className="terminal-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="terminal-bar">
              <div className="terminal-dot red" />
              <div className="terminal-dot amber" />
              <div className="terminal-dot green" />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                marginLeft: 8,
              }}>
                bio.txt
              </span>
            </div>
            <div style={{ padding: 32 }}>
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.9,
              }}>
                {about.bio}
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 40, animation: 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both' }}>
          <div className="terminal-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="terminal-bar">
              <div className="terminal-dot red" />
              <div className="terminal-dot amber" />
              <div className="terminal-dot green" />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                marginLeft: 8,
              }}>
                stack.toml
              </span>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--neon-magenta)',
                marginBottom: 16,
                letterSpacing: '0.06em',
              }}>
                // TECHNOLOGIES
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {about.skills.map((skill) => (
                  <span key={skill} className="tag magenta">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 40, animation: 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both' }}>
          <div className="terminal-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="terminal-bar">
              <div className="terminal-dot red" />
              <div className="terminal-dot amber" />
              <div className="terminal-dot green" />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                marginLeft: 8,
              }}>
                stats.json
              </span>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {[
                  { value: '32B', label: 'Parameters' },
                  { value: '256K', label: 'Context' },
                  { value: '98.2%', label: 'Accuracy' },
                ].map((s) => (
                  <div key={s.label} style={{ textAlign: 'center' }}>
                    <div style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.6rem',
                      fontWeight: 800,
                      color: 'var(--neon-cyan)',
                      textShadow: '0 0 20px var(--neon-cyan-glow)',
                    }}>
                      {s.value}
                    </div>
                    <div className="mono-caption" style={{ marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
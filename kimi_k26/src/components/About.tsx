import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { About as AboutType } from '../types'

export default function About() {
  const [about, setAbout] = useState<AboutType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.about.get()
      .then(setAbout)
      .catch(() => setAbout(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="section-inner page-content">
          <div className="skeleton" style={{ height: 48, width: '50%', marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 200, marginBottom: 32 }} />
          <div className="skeleton" style={{ height: 160 }} />
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="section-inner page-content reveal">
        <div className="ornament" style={{ marginBottom: 24 }}><span>◆</span></div>
        <span className="tag" style={{ display: 'inline-block', marginBottom: 16 }}>ABOUT</span>

        <h1>
          The <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Athenaeum</span>
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 48,
          marginTop: 40,
          alignItems: 'start',
        }}
          className="grid-2"
        >
          <div>
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontStyle: 'italic',
              fontSize: '1.05rem',
              lineHeight: 1.85,
              color: 'var(--text-secondary)',
              marginBottom: 20,
            }}>
              Kimi K2.6 represents the next evolution in machine reasoning — a system designed not merely to process language, but
              <span className="accent-italic"> to cultivate understanding across the full breadth of human knowledge.</span>
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85 }}>
              Built upon a refined Mixture-of-Experts architecture with 685 billion total parameters and 37 billion active per token, K2.6 achieves unprecedented efficiency without sacrificing intellectual depth. Every query routes through specialized networks of expertise.
            </p>
          </div>

          <div className="surface" style={{ padding: 32 }}>
            <h3 style={{ marginBottom: 20, fontSize: '1.2rem' }}>Capabilities</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Context Window', value: '128,000 tokens' },
                { label: 'Active Parameters', value: '37B per token' },
                { label: 'Total Parameters', value: '685B' },
                { label: 'Languages', value: '60+ with cultural nuance' },
                { label: 'Reasoning Depth', value: 'Multi-step chain-of-thought' },
                { label: 'Tool Integration', value: 'Native API & function calling' },
              ].map((item) => (
                <div key={item.label} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 16,
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border)',
                }}>
                  <span className="mono-caption" style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                    textAlign: 'right',
                    fontWeight: 500,
                  }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {about && ((about.skills?.length ?? 0) > 0 || about.experience) && (
          <div style={{ marginTop: 80 }}>
            <h2 style={{ marginBottom: 32 }}>
              <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Areas</span> of Expertise
            </h2>

            {about.skills && about.skills.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
                {about.skills.map((s) => (
                  <span key={s} className="tag" style={{ fontSize: '0.72rem', padding: '7px 16px' }}>{s}</span>
                ))}
              </div>
            )}

            {about.experience && (
              <div className="surface" style={{ padding: 32 }}>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, whiteSpace: 'pre-wrap' }}>{about.experience}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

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
        <span className="tag" style={{ display: 'inline-block', marginBottom: 16 }}>ABOUT</span>

        <h1>
          About <span style={{ color: 'var(--amber)' }}>DeepSeek V4 Pro</span>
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
              fontSize: '1.1rem',
              lineHeight: 1.8,
              color: 'var(--text-secondary)',
              marginBottom: 20,
            }}>
              DeepSeek V4 Pro represents the next evolution in large language models — a system designed not just to process language, but
              <span className="spectral-accent"> to understand it across the full spectrum of human knowledge.</span>
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              Built on a refined Mixture-of-Experts architecture with 685 billion total parameters and 37 billion aktivní per token, V4 Pro achieves unprecedented efficiency without sacrificing depth. Every query routes through specialized expert networks optimized for your specific domain.
            </p>
          </div>

          <div className="glass" style={{ padding: 32 }}>
            <h3 style={{ marginBottom: 20, fontSize: '1.3rem' }}>Spectral Capabilities</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Context Window', value: '128,000 tokens' },
                { label: 'Active Parameters', value: '37B per token' },
                { label: 'Total Parameters', value: '685B' },
                { label: 'Languages', value: '60+ with cultural understanding' },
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
              <span style={{ color: 'var(--amber)' }}>Skills</span> & Expertise
            </h2>

            {about.skills && about.skills.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
                {about.skills.map((s) => (
                  <span key={s} className="tag" style={{ fontSize: '0.75rem', padding: '8px 18px' }}>{s}</span>
                ))}
              </div>
            )}

            {about.experience && (
              <div className="glass" style={{ padding: 32 }}>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{about.experience}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

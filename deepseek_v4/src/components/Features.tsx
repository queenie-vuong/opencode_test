const features = [
  {
    title: '1M Context Window',
    desc: 'Process entire codebases, full-length novels, or hours of conversation in a single pass. No forgetting, no truncation.',
  },
  {
    title: 'Mixture of Experts',
    desc: '671B total parameters with only 37B active per token. Brilliance without bloat — each query routes to the right expertise.',
  },
  {
    title: 'Multi-Language Native',
    desc: 'Fluent in 50+ languages with cultural and idiomatic understanding that goes beyond translation.',
  },
  {
    title: 'Tool Use & API',
    desc: 'Seamless integration with external tools, APIs, and execution environments. V4 operates, not just responds.',
  },
  {
    title: 'Safety by Design',
    desc: 'Constitutional alignment with multi-layer guardrails. Deep understanding of boundaries, not just rule-following.',
  },
  {
    title: 'Open Weights',
    desc: 'Transparent, auditable, and accessible. The depths of V4 are open for exploration by the global research community.',
  },
]

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="section-inner">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span className="tag">/// DIVE PARAMETERS</span>
          <h2>
            Built for the<br />
            <span style={{ color: 'var(--teal)' }}>Deep End</span>
          </h2>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          maxWidth: 800,
          margin: '0 auto',
        }}>
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 20,
                padding: '20px 24px',
                borderRadius: 'var(--radius)',
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                transition: 'all 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 229, 255, 0.04)'
                e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--glass)'
                e.currentTarget.style.borderColor = 'var(--glass-border)'
              }}
            >
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.7rem',
                color: 'var(--cyan)',
                minWidth: 28,
                paddingTop: 2,
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '1.3rem',
                  color: 'var(--text-bright)',
                  marginBottom: 4,
                  lineHeight: 1.2,
                }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const capabilities = [
  {
    title: 'Reasoning',
    desc: 'Multi-step logical inference across vast contexts. Mathematical proofs, code analysis, and complex problem decomposition.',
    accent: 'var(--cyan)',
  },
  {
    title: 'Code',
    desc: 'Full-stack development, algorithm design, and system architecture. Supports every major language and framework.',
    accent: 'var(--teal)',
  },
  {
    title: 'Analysis',
    desc: 'Deep document comprehension, research synthesis, and data interpretation across 50+ languages.',
    accent: 'var(--pink)',
  },
  {
    title: 'Creation',
    desc: 'Technical writing, creative composition, and structured content generation with nuanced stylistic control.',
    accent: 'var(--gold)',
  },
]

export default function Capabilities() {
  return (
    <section className="section" id="capabilities">
      <div className="section-inner">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span className="tag">/// SONAR SWEEP</span>
          <h2>
            Capabilities<br />
            <span style={{ color: 'var(--pink)' }}>Grid</span>
          </h2>
        </div>

        <div className="grid-3" style={{ maxWidth: 960, margin: '0 auto' }}>
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-lg)',
                padding: 32,
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = cap.accent
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--glass-border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${cap.accent}, transparent)`,
                opacity: 0.6,
              }} />
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '2rem',
                color: cap.accent,
                marginBottom: 12,
                lineHeight: 1,
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '1.6rem',
                color: 'var(--text-bright)',
                marginBottom: 10,
                lineHeight: 1.1,
              }}>
                {cap.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

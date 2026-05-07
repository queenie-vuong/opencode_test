export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <div className="reveal" style={{ maxWidth: 720, margin: '0 auto' }}>
          <span className="tag">/// DIVE LOG</span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 48,
          alignItems: 'center',
          maxWidth: 960,
          margin: '0 auto',
        }}>
          <div>
            <h2 className="reveal">
              Depth<br />
              <span style={{ color: 'var(--cyan)' }}>Perception</span>
            </h2>
            <p className="reveal reveal-delay-1" style={{
              fontFamily: "'STIX Two Text', serif",
              fontSize: '1.05rem',
              lineHeight: 1.8,
              color: 'var(--text-dim)',
              marginBottom: 20,
            }}>
              DeepSeek V4 descends further than any model before it. With a 1 million token context window and 671 billion parameters, it doesn't just process language —
              <span className="italic-serif"> it inhabits it.</span>
            </p>
            <p className="reveal reveal-delay-2" style={{
              fontSize: '0.9rem',
              color: 'var(--text-dim)',
              lineHeight: 1.8,
            }}>
              Built on a Mixture-of-Experts architecture with 37B activated parameters per token, V4 achieves unprecedented efficiency without sacrificing depth of understanding. Every query is a deep dive.
            </p>
          </div>

          <div className="reveal reveal-delay-3" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
          }}>
            {[
              { label: 'Architecture', value: 'MoE' },
              { label: 'Active / Token', value: '37B' },
              { label: 'Context Window', value: '1,048,576' },
              { label: 'Training Data', value: '14.8T' },
              { label: 'Max Output', value: '8,192' },
              { label: 'Release', value: '2025' },
            ].map((item) => (
              <div key={item.label} style={{
                background: 'var(--glass)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius)',
                padding: '16px 20px',
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.6rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--text-dim)',
                  marginBottom: 6,
                }}>
                  {item.label}
                </div>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '1.6rem',
                  color: 'var(--cyan)',
                  lineHeight: 1,
                }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'

const stats = [
  { label: 'Context', value: '1M' },
  { label: 'Parameters', value: '671B' },
  { label: 'Languages', value: '50+' },
]

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setLoaded(true) }, [])

  const fadeUp = (delay: number): React.CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
  })

  return (
    <section className="section" style={{ minHeight: '100dvh', paddingTop: 0, paddingBottom: 0 }}>
      <div className="section-inner" style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        minHeight: '100dvh',
      }}>
        <span style={{
          ...fadeUp(0),
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.7rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--pink)',
          marginBottom: 24,
        }}>
          — System Online —
        </span>

        <h1 style={{
          ...fadeUp(0.15),
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          lineHeight: 0.9,
          marginBottom: 8,
          background: 'linear-gradient(180deg, #f0f0f8 0%, #00e5ff 50%, #00d4aa 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 0 40px rgba(0,229,255,0.15))',
        }}>
          DEEPSEEK
        </h1>

        <div style={{
          ...fadeUp(0.3),
          fontSize: 'clamp(1.2rem, 3vw, 2.2rem)',
          fontFamily: "'STIX Two Text', serif",
          fontStyle: 'italic',
          color: 'var(--text-dim)',
          marginBottom: 40,
        }}>
          V4<span style={{ color: 'var(--cyan)' }}> // </span>Descend into intelligence
        </div>

        <p style={{
          ...fadeUp(0.45),
          fontSize: '1rem',
          maxWidth: 520,
          color: 'var(--text-dim)',
          marginBottom: 48,
          lineHeight: 1.8,
        }}>
          Beneath the surface of conventional AI lies something deeper.<br />
          <span className="italic-serif">A new depth of understanding.</span>
        </p>

        <div style={{
          ...fadeUp(0.6),
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          <a href="#capabilities" className="btn-glow">
            Explore Depths
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem' }}>↓</span>
          </a>
          <a href="#contact" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 36px',
            borderRadius: 50,
            border: '1px solid var(--glass-border)',
            color: 'var(--text)',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '1.1rem',
            letterSpacing: '0.1em',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
          }}>
            Send Signal
          </a>
        </div>

        <div style={{
          ...fadeUp(0.75),
          display: 'flex', gap: 48, marginTop: 80, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '2.5rem',
                color: 'var(--cyan)',
                lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--text-dim)',
                marginTop: 6,
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        animation: 'bob 3s ease-in-out infinite',
      }}>
        <div style={{
          width: 1,
          height: 40,
          background: 'linear-gradient(180deg, var(--cyan) 0%, transparent 100%)',
          opacity: 0.4,
        }} />
      </div>

      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  )
}

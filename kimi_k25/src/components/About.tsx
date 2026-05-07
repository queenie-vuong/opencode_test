import { useEffect, useState } from 'react'

export default function About() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="section" style={{ paddingTop: '140px' }}>
      <div className="section-inner">
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <span className="tag-gold">The Study</span>
          <h1 style={{ marginTop: '20px', marginBottom: '16px' }}>
            The <span style={{ color: 'var(--burgundy)', fontStyle: 'italic' }}>Naturalist</span>
          </h1>
          <p style={{
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '1.05rem',
          }}>
            Every conservatory has a keeper. Let me share a bit about the
            hands that tend this garden.
          </p>
        </div>

        {/* Main Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: '64px',
          alignItems: 'start',
        }}>
          {/* Left Column - Portrait Area */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
            }}
          >
            {/* Decorative Frame */}
            <div style={{
              border: '2px solid var(--parchment-darker)',
              borderRadius: '4px',
              padding: '16px',
              background: 'var(--parchment)',
              boxShadow: 'var(--shadow-paper)',
            }}>
              <div style={{
                aspectRatio: '3/4',
                background: 'linear-gradient(135deg, var(--parchment-dark) 0%, var(--parchment-darker) 100%)',
                borderRadius: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Decorative botanical illustration placeholder */}
                <svg width="120" height="160" viewBox="0 0 120 160" style={{ opacity: 0.3 }}>
                  <path 
                    d="M60,140 Q60,100 60,80 Q40,60 30,40 Q50,50 60,80 Q70,50 90,40 Q80,60 60,80" 
                    stroke="var(--forest)" 
                    strokeWidth="2" 
                    fill="none"
                  />
                  <ellipse cx="60" cy="30" rx="15" ry="20" fill="var(--sage)" opacity="0.5" />
                  <ellipse cx="35" cy="45" rx="10" ry="15" fill="var(--sage)" opacity="0.4" transform="rotate(-30 35 45)" />
                  <ellipse cx="85" cy="45" rx="10" ry="15" fill="var(--sage)" opacity="0.4" transform="rotate(30 85 45)" />
                </svg>
                
                {/* Label */}
                <div style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  right: '16px',
                  textAlign: 'center',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    fontStyle: 'italic',
                    color: 'var(--sage)',
                  }}>
                    Specimen: k25
                  </span>
                </div>
              </div>
              
              {/* Caption */}
              <div style={{
                marginTop: '16px',
                textAlign: 'center',
              }}>
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--forest)',
                }}>
                  The Keeper
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{
              marginTop: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}>
              {[
                { label: 'Location', value: 'Digital Gardens' },
                { label: 'Specialty', value: 'Full-Stack Cultivation' },
                { label: 'Climate', value: 'Temperate & Creative' },
              ].map((stat) => (
                <div key={stat.label} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: '1px dashed var(--parchment-darker)',
                }}>
                  <span style={{
                    fontSize: '0.85rem',
                    color: 'var(--sage)',
                    fontFamily: 'var(--font-heading)',
                  }}>
                    {stat.label}
                  </span>
                  <span style={{
                    fontSize: '0.9rem',
                    color: 'var(--forest)',
                    fontWeight: 500,
                  }}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Bio */}
          <div>
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
              }}
            >
              <h2 style={{
                fontSize: '1.6rem',
                marginBottom: '24px',
                color: 'var(--forest)',
              }}>
                On Cultivation & Code
              </h2>

              <p style={{
                fontSize: '1.05rem',
                lineHeight: 1.85,
                marginBottom: '24px',
              }}>
                Like many naturalists before me, I find myself drawn to the intersection 
                of careful observation and creative expression. Where Victorian botanists 
                pressed flowers between pages of heavy books, I press ideas into code—
                preserving them not with desiccation but with documentation, not with 
                glue but with git commits.
              </p>

              <p style={{
                fontSize: '1.05rem',
                lineHeight: 1.85,
                marginBottom: '24px',
              }}>
                This conservatory represents years of cultivation. Each project is a 
                specimen, carefully tended from seed to maturity. Some thrive in the 
                full light of public release; others prefer the shade of private 
                experimentation. All contribute to the ecosystem of understanding 
                that grows here.
              </p>

              <p style={{
                fontSize: '1.05rem',
                lineHeight: 1.85,
                marginBottom: '32px',
              }}>
                My approach to technology is deeply influenced by the natural world. 
                I believe in organic growth over forced scaling, in sustainable practices 
                over quick fixes, in the wisdom of seasons over the pressure of perpetual 
                harvest. Software, like gardens, requires patience, attention, and a 
                willingness to get your hands dirty.
              </p>
            </div>

            {/* Philosophy Section */}
            <div
              style={{
                marginTop: '48px',
                padding: '32px',
                background: 'var(--parchment-dark)',
                borderRadius: '8px',
                borderLeft: '4px solid var(--gold)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
              }}
            >
              <h3 style={{
                fontSize: '1.2rem',
                marginBottom: '16px',
                color: 'var(--burgundy)',
              }}>
                Principles of Cultivation
              </h3>
              
              <ul style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}>
                {[
                  'Quality over quantity—one well-tended specimen is worth a hundred neglected',
                  'Documentation is preservation—what is not recorded is soon forgotten',
                  'Seasons matter—there is a time for growth and a time for rest',
                  'Ecosystems thrive on diversity—a monoculture is a fragile thing',
                  'Patience is a practice—rushing leads to shallow roots',
                ].map((principle, index) => (
                  <li 
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      fontSize: '0.95rem',
                      lineHeight: 1.7,
                    }}
                  >
                    <span style={{
                      color: 'var(--gold)',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.2rem',
                      lineHeight: 1,
                    }}>
                      ✦
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact CTA */}
            <div
              style={{
                marginTop: '48px',
                textAlign: 'center',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.4s',
              }}
            >
              <div className="divider-ornate" style={{ marginBottom: '32px' }}>
                <span className="ornament">❧</span>
              </div>

              <p style={{
                fontSize: '1.05rem',
                marginBottom: '24px',
                fontStyle: 'italic',
              }}>
                Interested in collaborating or simply wish to discuss the art of cultivation?
              </p>

              <a href="/contact" className="btn-ornate">
                Send Correspondence
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

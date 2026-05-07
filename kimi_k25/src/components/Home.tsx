import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const fadeIn = (delay: number): React.CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, 
                 transform 1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
  })

  return (
    <section className="section" style={{ 
      minHeight: 'calc(100vh - 80px)',
      paddingTop: 0,
    }}>
      <div className="section-inner" style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        minHeight: 'calc(100vh - 80px)',
        position: 'relative',
      }}>
        {/* Decorative top element */}
        <div style={{
          ...fadeIn(0),
          marginBottom: '32px',
        }}>
          <svg width="80" height="40" viewBox="0 0 80 40" style={{ opacity: 0.4 }}>
            <path 
              d="M40,0 L40,30 M20,10 Q40,30 60,10 M10,20 Q40,40 70,20" 
              stroke="var(--sage)" 
              strokeWidth="1.5" 
              fill="none"
            />
            <circle cx="40" cy="35" r="3" fill="var(--gold)" />
          </svg>
        </div>

        {/* Main Title */}
        <h1 style={{
          ...fadeIn(0.15),
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 7vw, 5rem)',
          fontWeight: 400,
          letterSpacing: '0.12em',
          color: 'var(--forest)',
          marginBottom: '16px',
          lineHeight: 1.1,
        }}>
          The Digital
          <br />
          <span style={{ color: 'var(--gold)' }}>Conservatory</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          ...fadeIn(0.3),
          fontFamily: 'var(--font-heading)',
          fontStyle: 'italic',
          fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
          color: 'var(--sage)',
          marginBottom: '28px',
          maxWidth: '500px',
        }}>
          Where ideas take root and grow into something extraordinary
        </p>

        {/* Description */}
        <p style={{
          ...fadeIn(0.45),
          fontSize: '1.05rem',
          maxWidth: '560px',
          color: 'var(--ink-light)',
          marginBottom: '48px',
          lineHeight: 1.85,
        }}>
          Step into a curated collection of digital specimens, each carefully 
          cultivated at the intersection of artistry and precision. 
          <span style={{ color: 'var(--burgundy)', fontStyle: 'italic' }}> 
            Explore the garden.
          </span>
        </p>

        {/* CTA Buttons */}
        <div style={{
          ...fadeIn(0.6),
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '72px',
        }}>
          <Link to="/projects" className="btn-ornate">
            <span>View Specimens</span>
            <span style={{ fontSize: '1.1rem' }}>→</span>
          </Link>
          <Link to="/about" className="btn-outline-ornate">
            Enter the Study
          </Link>
        </div>

        {/* Stats */}
        <div style={{
          ...fadeIn(0.75),
          display: 'flex',
          gap: '56px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {[
            { value: '12', label: 'Specimens' },
            { value: '48', label: 'Writings' },
            { value: '6', label: 'Years' },
          ].map((stat, index) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.8rem',
                fontWeight: 400,
                color: 'var(--gold)',
                lineHeight: 1,
                marginBottom: '8px',
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--sage)',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div style={{
          ...fadeIn(1),
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--sage)',
          }}>
            Scroll
          </span>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(180deg, var(--sage) 0%, transparent 100%)',
            animation: 'pulse-line 2s ease-in-out infinite',
          }} />
        </div>
      </div>

      {/* Featured Section */}
      <div className="section-inner" style={{ padding: '60px 0' }}>
        <div className="divider-ornate" style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}>
          <span className="ornament">❧</span>
        </div>

        <div style={{ 
          textAlign: 'center', 
          marginBottom: '56px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
        }}>
          <span className="tag-botanical">Featured Collection</span>
          <h2 style={{ marginTop: '20px' }}>
            Recent <span style={{ color: 'var(--burgundy)', fontStyle: 'italic' }}>Specimens</span>
          </h2>
        </div>

        <div className="grid-specimens" style={{ marginBottom: '48px' }}>
          {featuredProjects.map((project, index) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              style={{ 
                textDecoration: 'none',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${(index * 0.1) + 0.2}s`,
              }}
            >
              <div className="specimen-card">
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '16px',
                }}>
                  <span className="caption">{project.category}</span>
                  <span style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.8rem',
                    color: 'var(--gold)',
                  }}>
                    {project.year}
                  </span>
                </div>
                
                <h3 style={{
                  marginBottom: '12px',
                  color: 'var(--forest)',
                }}>
                  {project.title}
                </h3>
                
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  marginBottom: '20px',
                }}>
                  {project.description}
                </p>
                
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  flexWrap: 'wrap',
                }}>
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="tag-gold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ 
          textAlign: 'center',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.5s',
        }}>
          <Link to="/projects" className="btn-outline-ornate">
            View All Specimens
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes pulse-line {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.2); }
        }
      `}</style>
    </section>
  )
}

const featuredProjects = [
  {
    slug: 'fernfolio',
    title: 'Fernfolio',
    description: 'A digital herbarium interface for cataloging and sharing botanical collections with elegant visualization tools.',
    category: 'Web Application',
    year: '2026',
    technologies: ['React', 'D3.js', 'TypeScript'],
  },
  {
    slug: 'lunaria',
    title: 'Lunaria',
    description: 'An immersive storytelling platform that weaves narratives through interconnected botanical metaphors.',
    category: 'Creative Platform',
    year: '2025',
    technologies: ['Vue', 'WebGL', 'Node.js'],
  },
  {
    slug: 'sylvan-notes',
    title: 'Sylvan Notes',
    description: 'A contemplative writing environment designed to mirror the peaceful rhythm of a forest walk.',
    category: 'Productivity Tool',
    year: '2025',
    technologies: ['Electron', 'SQLite', 'Rust'],
  },
]

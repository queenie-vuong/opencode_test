import { useEffect, useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Atrium' },
  { path: '/projects', label: 'Specimens' },
  { path: '/writings', label: 'Herbarium' },
  { path: '/about', label: 'Study' },
  { path: '/contact', label: 'Correspondence' },
]

export default function Layout() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="layout">
      {/* Background Layers */}
      <div id="bg-layer" />
      <div id="texture-layer" />
      <div id="vine-layer">
        <svg className="vine vine-1" viewBox="0 0 400 600">
          <path d="M200,0 Q150,100 180,200 T200,400 T150,600" />
          <path d="M200,50 Q250,150 220,250 T200,450 T250,600" />
          <circle cx="180" cy="200" r="8" />
          <circle cx="220" cy="250" r="6" />
          <circle cx="200" cy="400" r="10" />
          <circle cx="150" cy="600" r="7" />
          <circle cx="250" cy="600" r="9" />
        </svg>
        <svg className="vine vine-2" viewBox="0 0 350 500">
          <path d="M175,0 Q125,80 160,160 T175,320 T120,500" />
          <path d="M175,40 Q225,120 190,200 T175,360 T230,500" />
          <circle cx="160" cy="160" r="7" />
          <circle cx="190" cy="200" r="5" />
          <circle cx="175" cy="320" r="8" />
          <circle cx="120" cy="500" r="6" />
          <circle cx="230" cy="500" r="7" />
        </svg>
      </div>

      {/* Header */}
      <header 
        className="header"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? '16px 32px' : '24px 32px',
          background: scrolled 
            ? 'rgba(245, 240, 230, 0.95)' 
            : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          boxShadow: scrolled ? '0 2px 20px rgba(0, 0, 0, 0.06)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <NavLink 
            to="/" 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none',
            }}
          >
            <span 
              className="display-title"
              style={{
                fontSize: '1.4rem',
                color: 'var(--forest)',
                letterSpacing: '0.08em',
              }}
            >
              kimi
            </span>
            <span 
              style={{
                fontFamily: 'var(--font-heading)',
                fontStyle: 'italic',
                fontSize: '0.9rem',
                color: 'var(--gold)',
              }}
            >
              k25
            </span>
          </NavLink>

          {/* Navigation */}
          <nav style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  padding: '10px 18px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  letterSpacing: '0.02em',
                  color: isActive ? 'var(--burgundy)' : 'var(--forest)',
                  borderBottom: isActive ? '2px solid var(--gold)' : '2px solid transparent',
                  transition: 'all 0.3s ease',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        minHeight: '100vh',
        paddingTop: '80px',
      }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{
        padding: '60px 32px 40px',
        borderTop: '1px solid var(--parchment-darker)',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}>
          <div className="divider-ornate" style={{ width: '200px', margin: 0 }}>
            <span className="ornament">✦</span>
          </div>
          
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            color: 'var(--sage)',
            letterSpacing: '0.05em',
          }}>
            The Digital Conservatory — Cultivated with care
          </p>
          
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--ink-light)',
            opacity: 0.6,
          }}>
            © 2026 kimi k25. All specimens preserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

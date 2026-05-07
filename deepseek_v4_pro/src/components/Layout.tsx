import { Outlet } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  useScrollReveal()

  return (
    <>
      <div id="bg-layer" />
      <div id="spectral-layer" />
      <div id="grid-layer" />
      <Particles />
      <Header />
      <main style={{ minHeight: 'calc(100vh - 80px)' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function Particles() {
  return (
    <div id="particles">
      {Array.from({ length: 24 }).map((_, i) => {
        const colors = ['amber', 'electric', 'ruby']
        const color = colors[i % 3]
        return (
          <div
            key={i}
            className={`particle ${color}`}
            style={{
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              animationDuration: `${12 + Math.random() * 18}s`,
              animationDelay: `${Math.random() * 12}s`,
            }}
          />
        )
      })}
    </div>
  )
}

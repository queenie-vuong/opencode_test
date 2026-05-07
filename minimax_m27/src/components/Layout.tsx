import { Outlet } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  useScrollReveal()

  return (
    <>
      <div id="bg-layer" />
      <div id="glow-layer" />
      <div id="grid-layer" />
      <div id="crt-layer" />
      <Particles />
      <Header />
      <main style={{ minHeight: 'calc(100dvh - 80px)' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function Particles() {
  return (
    <div id="particles">
      {Array.from({ length: 28 }).map((_, i) => {
        const colors = ['cyan', 'magenta', 'red']
        const color = colors[i % 3]
        return (
          <div
            key={i}
            className={`particle ${color}`}
            style={{
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              animationDuration: `${14 + Math.random() * 16}s`,
              animationDelay: `${Math.random() * 14}s`,
            }}
          />
        )
      })}
    </div>
  )
}
import { Outlet } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  useScrollReveal()

  return (
    <>
      <div id="bg-layer" />
      <div id="vignette-layer" />
      <div id="texture-layer" />
      <DustMotes />
      <Header />
      <main style={{ minHeight: 'calc(100vh - 80px)' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function DustMotes() {
  return (
    <div id="dust-motes">
      {Array.from({ length: 20 }).map((_, i) => {
        const colors = ['gold', 'burgundy']
        const color = colors[i % 2]
        return (
          <div
            key={i}
            className={`mote ${color}`}
            style={{
              left: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              animationDuration: `${15 + Math.random() * 20}s`,
              animationDelay: `${Math.random() * 15}s`,
            }}
          />
        )
      })}
    </div>
  )
}

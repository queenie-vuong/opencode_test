import { useEffect, useRef } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Features from './components/Features'
import Contact from './components/Contact'
import { useScrollReveal } from './hooks/useScrollReveal'
import './styles/theme.css'

function Particles() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const frag = document.createDocumentFragment()
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left = `${Math.random() * 100}%`
      p.style.width = `${2 + Math.random() * 3}px`
      p.style.height = p.style.width
      p.style.animationDuration = `${10 + Math.random() * 20}s`
      p.style.animationDelay = `${Math.random() * 15}s`
      const colors = ['var(--cyan)', 'var(--teal)', 'var(--pink)']
      p.style.background = colors[Math.floor(Math.random() * colors.length)]
      frag.appendChild(p)
    }
    el.appendChild(frag)
  }, [])

  return <div id="particles" ref={ref} />
}

export default function App() {
  useScrollReveal()

  return (
    <>
      <div id="bg-layer" />
      <div id="caustic-layer" />
      <div id="gradient-layer" />
      <Particles />

      <Hero />
      <hr className="divider" />
      <About />
      <hr className="divider" />
      <Capabilities />
      <hr className="divider" />
      <Features />
      <hr className="divider" />
      <Contact />
    </>
  )
}

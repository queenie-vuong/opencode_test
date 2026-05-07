import { Outlet } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  useScrollReveal()

  return (
    <>
      <div className="bg-layer bg-base" />
      <div className="bg-layer bg-atmosphere" />
      <div className="bg-layer bg-pattern" />
      <InkBlobs />
      <Header />
      <main style={{ minHeight: 'calc(100vh - 80px)' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function InkBlobs() {
  const positions = [
    { top: '15%', left: '8%', size: '40vw' },
    { top: '60%', left: '75%', size: '35vw' },
    { top: '40%', left: '45%', size: '25vw' },
    { top: '80%', left: '20%', size: '30vw' },
  ]

  return (
    <>
      {positions.map((pos, i) => (
        <div
          key={i}
          className="ink-blob"
          style={{
            top: pos.top,
            left: pos.left,
            width: pos.size,
            height: pos.size,
            animationDelay: `${i * 2.5}s`,
            animationDuration: `${10 + i * 2}s`,
          }}
        />
      ))}
    </>
  )
}
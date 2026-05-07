import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    )

    const container = mainRef.current
    if (!container) return

    const observeAll = () => {
      const elements = container.querySelectorAll('.reveal:not(.revealed)')
      elements.forEach(el => observer.observe(el))
    }

    observeAll()

    const mutationObserver = new MutationObserver(observeAll)
    mutationObserver.observe(container, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [location.pathname])

  return (
    <div className="layout">
      <div className="bg-layer" />
      <div className="gradient-layer" />
      <div className="noise-layer" />
      <Header />
      <main ref={mainRef}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

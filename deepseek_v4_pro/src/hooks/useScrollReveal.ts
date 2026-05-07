import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    )

    const observeElements = () => {
      document.querySelectorAll('.reveal:not([data-reveal-ob])').forEach((el) => {
        el.setAttribute('data-reveal-ob', '')
        obs.observe(el)
      })
    }

    observeElements()

    const mut = new MutationObserver(observeElements)
    mut.observe(document.body, { childList: true, subtree: true })

    return () => {
      obs.disconnect()
      mut.disconnect()
    }
  }, [])
}

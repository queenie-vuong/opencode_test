import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px' }
    )

    function processRevealElements() {
      const elements = document.querySelectorAll('.reveal:not(.visible)')
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const isInView = rect.top < window.innerHeight && rect.bottom > 0
        if (isInView) {
          el.classList.add('visible')
        } else {
          observer.observe(el)
        }
      })
    }

    processRevealElements()

    const mutationObserver = new MutationObserver((mutations) => {
      let hasNewNodes = false
      for (const mutation of mutations) {
        if (mutation.addedNodes.length > 0) {
          hasNewNodes = true
          break
        }
      }
      if (hasNewNodes) {
        requestAnimationFrame(processRevealElements)
      }
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })

    window.addEventListener('scroll', processRevealElements, { passive: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener('scroll', processRevealElements)
    }
  })
}

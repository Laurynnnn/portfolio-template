import { useEffect } from 'react'

/** Observes .reveal elements and adds .is-visible when they enter the viewport. */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    const watch = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((node) => {
        observer.observe(node)
      })
    }

    watch()
    const mutations = new MutationObserver(watch)
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])
}

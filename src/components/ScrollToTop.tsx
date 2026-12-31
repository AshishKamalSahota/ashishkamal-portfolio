import { useEffect } from 'react'
import { useLocation } from 'react-router'

/* A client-side route change keeps the window where it was, so a visitor who
   clicks "Book a month" from the foot of the home page would land at the foot of
   the contact form. This resets the window on every route change, except when
   the URL names an anchor (/#services, /#pricing), where it scrolls to that
   section instead. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      let raf = 0
      const scrollToHash = () => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
      // Defer one frame so navigating from another route mounts the target section first.
      raf = requestAnimationFrame(scrollToHash)
      return () => cancelAnimationFrame(raf)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

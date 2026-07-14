import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  useEffect(() => {
    if (!location.hash) {
      const scrollToTop = () => window.scrollTo({ top: 0, left: 0 })
      scrollToTop()

      const frame = window.requestAnimationFrame(scrollToTop)
      const timer = window.setTimeout(scrollToTop, 120)
      const lateTimer = window.setTimeout(scrollToTop, 500)

      return () => {
        window.cancelAnimationFrame(frame)
        window.clearTimeout(timer)
        window.clearTimeout(lateTimer)
      }
    }

    const targetId = decodeURIComponent(location.hash.slice(1))
    const scrollToTarget = () => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' })
    }

    const frame = window.requestAnimationFrame(scrollToTarget)
    const timer = window.setTimeout(scrollToTarget, 120)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [location.pathname, location.hash])

  return null
}

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0 })
      return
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

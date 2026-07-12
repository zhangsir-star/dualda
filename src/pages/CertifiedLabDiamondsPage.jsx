import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function CertifiedLabDiamondsPage() {
  const [frameHeight, setFrameHeight] = useState(4200)

  const syncHeight = (event) => {
    const frame = event.currentTarget
    const documentElement = frame.contentDocument?.documentElement
    if (!documentElement) return

    const updateHeight = () => setFrameHeight(documentElement.scrollHeight)
    updateHeight()

    const observer = new ResizeObserver(updateHeight)
    observer.observe(documentElement)
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <iframe
          src="/certified-lab-diamonds-content.html"
          title="Diamond Certification"
          className="block w-full border-0"
          style={{ height: `${frameHeight}px` }}
          scrolling="no"
          onLoad={syncHeight}
        />
      </main>
      <Footer />
    </div>
  )
}

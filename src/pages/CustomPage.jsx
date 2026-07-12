import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function CustomPage() {
  const [contentHeight, setContentHeight] = useState(4200)

  const resizeContent = (event) => {
    const height = event.currentTarget.contentDocument?.body.scrollHeight
    if (height) setContentHeight(height)
  }

  return (
    <>
      <Header />
      <main className="bg-cream">
        <iframe
          src="/custom-page-content.html"
          title="Alda bespoke custom process"
          className="w-full border-0"
          style={{ height: `${contentHeight}px` }}
          onLoad={resizeContent}
        />
      </main>
      <Footer />
    </>
  )
}

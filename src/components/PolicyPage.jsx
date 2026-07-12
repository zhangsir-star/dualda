import Header from './Header'
import Footer from './Footer'

export default function PolicyPage({ eyebrow = 'Customer Care', title, children }) {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main className="px-6 py-16 md:px-12 md:py-24 lg:px-24">
        <article className="mx-auto max-w-5xl border border-brown-200 bg-white px-7 py-12 shadow-[0_12px_40px_rgba(58,43,31,0.06)] md:px-14 md:py-16 lg:px-20">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-600">{eyebrow}</p>
          <h1 className="heading-serif mt-5 text-5xl text-brown-900 md:text-6xl">{title}</h1>
          <div className="mt-12 space-y-10 text-base leading-8 text-brown-700 md:text-lg">{children}</div>
        </article>
      </main>
      <Footer />
    </div>
  )
}

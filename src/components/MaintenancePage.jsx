import { useEffect } from 'react'

export default function MaintenancePage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Site Maintenance | ALDA'

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-[#fbfaf7] px-6 text-brown-900">
      <section className="w-full max-w-xl text-center" aria-labelledby="maintenance-title">
        <p className="font-serif text-4xl font-semibold tracking-[0.22em] md:text-5xl">
          ALDA
        </p>
        <div className="mx-auto my-10 h-px w-14 bg-brown-300" />
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.3em] text-brown-500">
          Official Website
        </p>
        <h1
          id="maintenance-title"
          className="font-serif text-3xl font-medium tracking-wide md:text-4xl"
        >
          We&rsquo;re currently updating our website
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm font-light leading-7 text-brown-600 md:text-base">
          Our website is temporarily unavailable while we make improvements.
          Please check back soon.
        </p>
      </section>
    </main>
  )
}

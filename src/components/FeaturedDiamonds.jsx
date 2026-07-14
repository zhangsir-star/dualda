import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import AboutInquiryForm from './AboutInquiryForm'

const featuredDiamonds = [
  ['001-Round-1.50-F-VVS2.webp', 'Round 1.50 Ct. F VVS2 Lab-Grown Diamond'],
  ['002-Round-1.31-D-VVS2.webp', 'Round 1.31 Ct. D VVS2 Lab-Grown Diamond'],
  ['003-Radiant-1.53-G-VS2.webp', 'Radiant 1.53 Ct. G VS2 Lab-Grown Diamond'],
  ['004-Round-1.38-D-VS1.webp', 'Round 1.38 Ct. D VS1 Lab-Grown Diamond'],
  ['005-Round-1.36-E-VS1.webp', 'Round 1.36 Ct. E VS1 Lab-Grown Diamond'],
  ['006-Oval-2.24-E-VS2.webp', 'Oval 2.24 Ct. E VS2 Lab-Grown Diamond'],
  ['007-Radiant-1.54-E-VS1.webp', 'Radiant 1.54 Ct. E VS1 Lab-Grown Diamond'],
  ['008-Round-2.36-D-VVS2.webp', 'Round 2.36 Ct. D VVS2 Lab-Grown Diamond'],
  ['009-Oval-1.37-D-VS1.webp', 'Oval 1.37 Ct. D VS1 Lab-Grown Diamond'],
  ['010-Round-1.24-E-VS1.webp', 'Round 1.24 Ct. E VS1 Lab-Grown Diamond'],
  ['011-Oval-1.35-F-VVS2.webp', 'Oval 1.35 Ct. F VVS2 Lab-Grown Diamond'],
  ['012-Emerald-2.30-D-VVS2-Lab-Grown-Di.webp', 'Emerald 2.30 Ct. D VVS2 Lab-Grown Diamond'],
  ['013-Round-1.37-E-VS1.webp', 'Round 1.37 Ct. E VS1 Lab-Grown Diamond'],
  ['014-Round-1.33-D-VS1.webp', 'Round 1.33 Ct. D VS1 Lab-Grown Diamond'],
  ['015-Round-2.37-D-VS1.webp', 'Round 2.37 Ct. D VS1 Lab-Grown Diamond'],
  ['016-Oval-1.24-E-VS1.webp', 'Oval 1.24 Ct. E VS1 Lab-Grown Diamond'],
  ['017-Round-2.40-E-VS1.webp', 'Round 2.40 Ct. E VS1 Lab-Grown Diamond'],
  ['018-Cushion-1.51-E-VS2.webp', 'Cushion 1.51 Ct. E VS2 Lab-Grown Diamond'],
  ['019-Emerald-1.09-H-VVS2-Lab-Grown-Di.webp', 'Emerald 1.09 Ct. H VVS2 Lab-Grown Diamond'],
].map(([file, name]) => ({
  image: `/images/featured-diamonds/${file}`,
  name,
}))

export default function FeaturedDiamonds() {
  const [requestOpen, setRequestOpen] = useState(false)
  const [selectedDiamond, setSelectedDiamond] = useState(null)
  const modalOpen = requestOpen || Boolean(selectedDiamond)

  useEffect(() => {
    if (!modalOpen) return undefined

    const closeWithEscape = (event) => {
      if (event.key === 'Escape') {
        setRequestOpen(false)
        setSelectedDiamond(null)
      }
    }
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeWithEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeWithEscape)
    }
  }, [modalOpen])

  useEffect(() => {
    const closeAfterTestSubmission = () => {
      setRequestOpen(false)
      setSelectedDiamond(null)
    }

    window.addEventListener('alda:test-submission', closeAfterTestSubmission)
    return () => window.removeEventListener('alda:test-submission', closeAfterTestSubmission)
  }, [])

  return (
    <section id="featured-diamonds" className="scroll-mt-16 border-t border-brown-200 bg-white px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="heading-serif mb-12 text-center text-4xl text-brown-900 md:mb-16 md:text-5xl">
          Featured Diamonds
        </h2>

        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 md:gap-y-16 lg:grid-cols-4 lg:gap-x-7">
          {featuredDiamonds.map(diamond => {
            return (
              <article key={diamond.image} className="flex min-w-0 flex-col text-center">
                <div className="aspect-square overflow-hidden bg-[#f4f4f2]">
                  <img
                    src={diamond.image}
                    alt={diamond.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-4 min-h-[3.5rem] text-sm font-light leading-relaxed text-brown-700 md:text-base">
                  {diamond.name}
                </h3>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedDiamond(diamond.name)}
                    className="inline-flex min-w-28 items-center justify-center bg-brown-900 px-5 py-1.5 text-xs font-medium tracking-[0.16em] text-white transition-colors hover:bg-brown-700 md:text-sm"
                  >
                    INQUIRY
                  </button>
                </div>
              </article>
            )
          })}
          <article className="flex min-w-0 flex-col text-center" aria-label="More diamond options">
            <div className="flex aspect-square items-center justify-center bg-[#f4f4f2] px-6">
              <button
                type="button"
                onClick={() => setRequestOpen(true)}
                className="font-serif text-lg text-brown-700 underline decoration-1 underline-offset-4 transition-colors hover:text-brown-900 md:text-xl"
              >
                Submit a request to access more
              </button>
            </div>
            <div className="min-h-[7.75rem]" aria-hidden="true" />
          </article>
        </div>
      </div>

      {selectedDiamond && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedDiamond} inquiry form`}
          onClick={() => setSelectedDiamond(null)}
        >
          <div
            className="relative max-h-[58dvh] w-[86%] max-w-[34rem] overflow-hidden bg-white shadow-2xl sm:w-[70%]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDiamond(null)}
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center bg-white text-brown-900 shadow-md transition-colors hover:bg-cream-dark"
              aria-label="Close diamond inquiry form"
            >
              <X size={20} />
            </button>
            <div className="max-h-[58dvh] overflow-y-auto overscroll-contain">
              <AboutInquiryForm diamondName={selectedDiamond} modal />
            </div>
          </div>
        </div>
      )}

      {requestOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="More diamond options inquiry form"
          onClick={() => setRequestOpen(false)}
        >
          <div
            className="relative h-[54dvh] min-h-[380px] w-[86%] max-w-2xl overflow-hidden bg-white shadow-2xl sm:w-[70%] max-md:min-h-0"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRequestOpen(false)}
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center bg-white text-brown-900 shadow-md transition-colors hover:bg-cream-dark"
              aria-label="Close inquiry form"
            >
              <X size={20} />
            </button>
            <iframe
              src="/more-options-inquiry-form.html"
              title="More diamond options inquiry form"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  )
}

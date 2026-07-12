import Header from '../components/Header'
import Footer from '../components/Footer'
import { useState } from 'react'

const colorDiamonds = [
  ['020-Round-2.31-Fancy-Intense-Pink-VV.webp', 'Round 2.31 Ct. Fancy Intense Pink Lab-Grown Diamond'],
  ['021-Round-1.46-Fancy-Vivid-Blue-VS1.webp', 'Round 1.46 Ct. Fancy Vivid Blue VS1 Lab-Grown Diamond'],
  ['022-Oval-1.35-Fancy-Vivid-Yellow-VS1.webp', 'Oval 1.35 Ct. Fancy Vivid Yellow VS1 Lab-Grown Diamond'],
  ['023-Round-1.41-Fancy-Vivid-Pink-IF-L.webp', 'Round 1.41 Ct. Fancy Vivid Pink IF Lab-Grown Diamond'],
  ['024-Emerald-1.43-Fancy-Vivid-Green-V.webp', 'Emerald 1.43 Ct. Fancy Vivid Green Lab-Grown Diamond'],
  ['025-Round-131-Fancy-Deep-Blue-VS2-La.webp', 'Round 1.31 Ct. Fancy Deep Blue VS2 Lab-Grown Diamond'],
  ['026-Oval-1.29-Fancy-Vivid-Pink-VS2-L.webp', 'Oval 1.29 Ct. Fancy Vivid Pink VS2 Lab-Grown Diamond'],
  ['027-Oval-0.43-Fancy-Vivid-Yellow-VVS.webp', 'Oval 0.43 Ct. Fancy Vivid Yellow Lab-Grown Diamond'],
].map(([file, name]) => ({
  image: `/images/color-diamonds/${file}`,
  name,
}))

export default function ColorDiamondsPage() {
  const [formHeight, setFormHeight] = useState(1050)

  const resizeFormFrame = (event) => {
    const documentHeight = event.currentTarget.contentDocument?.documentElement.scrollHeight
    if (documentHeight) setFormHeight(documentHeight)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <section className="bg-cream px-6 py-16 md:px-12 md:py-24 lg:px-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h1 className="heading-serif text-4xl leading-tight text-brown-900 md:text-5xl lg:text-6xl">
                Color Lab-Grown Diamonds
              </h1>
              <div className="mt-7 space-y-5 text-sm leading-7 text-brown-700 md:text-base">
                <p>
                  Discover a refined selection of fancy color lab-grown diamonds, available in pink, yellow, blue, green and other distinctive shades. Each diamond is carefully selected for its color, brilliance and overall beauty, with a wide range of shapes, sizes and specifications available.
                </p>
                <p>
                  As a direct manufacturer, we provide competitive factory pricing, personalized sourcing and one-to-one support throughout the selection process. Whether you are looking for a single stone or diamonds for a custom jewelry project, our team can help you find the right option based on your preferred color, shape, carat weight and budget.
                </p>
              </div>
            </div>

            <div className="overflow-hidden bg-brown-100">
              <video
                src="https://img.aldajewelry.com/dulimulu/712palayiba.mov"
                className="mx-auto aspect-[3/4] max-h-[600px] w-full object-contain"
                autoPlay
                muted
                loop
                playsInline
                controls
              />
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:px-12 md:py-24 lg:px-24">
          <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 md:gap-y-16 lg:grid-cols-4 lg:gap-x-7">
            {colorDiamonds.map(diamond => {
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
                  <h2 className="mt-4 min-h-[3.5rem] text-sm font-light leading-relaxed text-brown-700 md:text-base">
                    {diamond.name}
                  </h2>
                  <div className="mt-5">
                    <a
                      href="#color-inquiry-form"
                      className="inline-flex min-w-28 items-center justify-center bg-brown-900 px-5 py-1.5 text-xs font-medium tracking-[0.16em] text-white transition-colors hover:bg-brown-700 md:text-sm"
                    >
                      INQUIRY
                    </a>
                  </div>
                </article>
              )
            })}
          </div>

          <div id="color-inquiry-form" className="scroll-mt-24 mt-12 bg-cream-dark px-6 py-4 text-center text-sm tracking-wide text-brown-700 md:mt-16 md:px-8 md:py-5 md:text-base">
            Submit a request using the form below to inquire more.
          </div>

          <iframe
            src="/color-diamond-inquiry-form.html"
            title="Color diamond inquiry form"
            className="mt-8 w-full border-0"
            style={{ height: `${formHeight}px` }}
            onLoad={resizeFormFrame}
          />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

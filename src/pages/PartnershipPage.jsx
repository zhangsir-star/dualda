import { useState } from 'react'
import { Gem, MapPin, Sprout } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const partnershipPrograms = [
  {
    title: 'Custom Grow and Design',
    description: 'Create your unique lab-grown masterpiece. Can’t find a desired diamond? Contact our manager or leave a personal order and we’ll grow it just for you!',
    Icon: Gem,
  },
  {
    title: 'Donor Graphite Program',
    description: 'Do you want to make a unique piece of jewelry out of your wedding bouquet or a favorite book? We can turn simply anything into graphite to grow and cut a one-of-a-kind polished diamond out of it.',
    Icon: Sprout,
  },
  {
    title: 'Store Locator',
    description: 'Alda works with many jewelers across the globe. Send us information about your location and we will reveal the nearest retail store with our diamonds in your area.',
    Icon: MapPin,
  },
]

const buyerPaths = [
  {
    title: 'Loose Lab-Grown Diamonds',
    description: 'Explore our featured loose diamonds across a range of shapes, sizes and specifications.',
    image: 'https://img.aldajewelry.com/dulimulu/001-Round-1.50-F-VVS2.png',
    imageAlt: 'Loose round lab-grown diamond',
    href: '/#featured-diamonds',
  },
  {
    title: 'Color Lab-Grown Diamonds',
    description: 'Discover distinctive pink, blue, yellow, green and other fancy color diamonds.',
    image: 'https://img.aldajewelry.com/dulimulu/7125652.jpg',
    imageAlt: 'Fancy color lab-grown diamonds',
    href: '/color-diamonds',
  },
  {
    title: 'Personalized Jewelry',
    description: 'Create a one-of-a-kind piece with guidance from our design and production team.',
    image: 'https://img.aldajewelry.com/dulimulu/personalized_jewelry_custom_design.webp',
    imageAlt: 'Alda personalized jewelry design',
    href: '/custom',
  },
]

export default function PartnershipPage() {
  const [formHeight, setFormHeight] = useState(640)

  const resizeForm = (event) => {
    const height = event.currentTarget.contentDocument?.body.scrollHeight
    if (height) setFormHeight(height)
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main>
        <section className="overflow-hidden bg-cream">
          <div className="mx-auto grid min-h-[620px] max-w-[1500px] lg:grid-cols-2">
            <div className="flex items-center px-6 py-16 md:px-12 md:py-24 lg:px-20 xl:px-28">
              <div className="max-w-2xl">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">Grow With Alda</p>
                <h1 className="heading-serif text-5xl leading-tight text-brown-900 md:text-6xl">Become a Distributor</h1>
                <p className="mt-7 text-base leading-8 text-brown-700 md:text-lg">
                  With over a decade of experience and a trusted network of clients worldwide, we have been shaping the future of lab-grown diamonds since 2014. Our commitment to innovation and sustainable, eco-friendly production has made us a recognized name in the industry — and we invite you to grow with us.
                </p>
                <a href="#partnership-form" className="btn-primary mt-9 inline-flex">Start a Conversation</a>
              </div>
            </div>

            <div className="relative min-h-[420px] lg:min-h-full">
              <img
                src="https://img.aldajewelry.com/dulimulu/partnership_office_handshake_4x3.webp"
                alt="Alda partnership meeting"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-32 bg-gradient-to-r from-cream via-cream/70 to-transparent lg:block" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-cream to-transparent lg:hidden" />
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-16 md:px-12 md:py-24 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-600">Partnership Possibilities</p>
              <h2 className="heading-serif mt-4 text-4xl text-brown-900 md:text-5xl">Build with Alda</h2>
            </div>

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
              {partnershipPrograms.map(({ title, description, Icon }, index) => (
                <article key={title} className="border border-brown-200 bg-cream p-7 md:p-8">
                  <div className="flex items-center justify-between">
                    <Icon size={27} strokeWidth={1.3} className="text-gold-600" />
                    <span className="font-serif text-3xl text-brown-300">0{index + 1}</span>
                  </div>
                  <h3 className="heading-serif mt-9 text-2xl leading-tight text-brown-900">{title}</h3>
                  <p className="mt-5 text-sm leading-7 text-brown-700 md:text-base">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="partnership-form" className="scroll-mt-24 border-t border-brown-200 bg-cream px-6 py-16 md:px-12 md:py-24 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-600">Partner Inquiry</p>
              <h2 className="heading-serif mt-4 text-4xl text-brown-900 md:text-5xl">Let’s Work Together</h2>
            </div>
            <iframe
              src="/partnership-inquiry-form.html"
              title="Alda partnership inquiry form"
              className="w-full border-0 bg-white"
              style={{ height: `${formHeight}px` }}
              onLoad={resizeForm}
            />
          </div>
        </section>

        <section className="border-t border-brown-200 bg-white px-6 py-16 md:px-12 md:py-24 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="heading-serif text-4xl text-brown-900 md:text-5xl">Explore Alda</h2>
              <p className="mt-5 text-base leading-7 text-brown-700 md:text-lg">
                Whether you are creating something personal or sourcing a diamond, continue with the path that best fits your needs.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 lg:gap-8">
              {buyerPaths.map(path => (
                <article key={path.title} className="flex flex-col border border-brown-200 bg-cream">
                  <div className="aspect-[4/3] overflow-hidden bg-[#f4f4f2]">
                    <img
                      src={path.image}
                      alt={path.imageAlt}
                      className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-start p-6 md:p-7">
                    <h3 className="heading-serif text-2xl leading-tight text-brown-900 md:text-3xl">{path.title}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-brown-700 md:text-base">{path.description}</p>
                    <a href={path.href} className="mt-7 inline-flex bg-brown-900 px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-white transition-colors hover:bg-brown-700 md:text-sm">
                      EXPLORE
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { bracelets, earrings, necklaces, rings } from '../data'

const categories = [
  {
    id: 'rings',
    label: 'Rings',
    eyebrow: 'Symbols of Every Story',
    description: 'From refined solitaires to expressive statement settings, discover rings designed around lasting brilliance.',
    products: rings,
  },
  {
    id: 'earrings',
    label: 'Earrings',
    eyebrow: 'Light in Motion',
    description: 'Elegant lab-grown diamond earrings crafted to bring effortless radiance to everyday and occasion dressing.',
    products: earrings,
  },
  {
    id: 'necklaces',
    label: 'Necklaces',
    eyebrow: 'Brilliance, Close to You',
    description: 'Considered proportions, luminous stones and graceful lines come together in necklaces made to be remembered.',
    products: necklaces,
  },
  {
    id: 'bracelets',
    label: 'Bracelets',
    eyebrow: 'Modern Heirlooms',
    description: 'Explore diamond bracelets that balance quiet luxury with the precision of Alda in-house craftsmanship.',
    products: bracelets,
  },
]

export default function ProductPage() {
  const [searchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const initialCategory = categories.find(category => category.id === requestedCategory) || categories[0]
  const [activeCategory, setActiveCategory] = useState(initialCategory)

  useEffect(() => {
    const category = categories.find(item => item.id === requestedCategory)
    if (category) setActiveCategory(category)
  }, [requestedCategory])

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main>
        <section className="overflow-hidden bg-cream-dark">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:px-16 lg:py-28">
            <div className="max-w-xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">Alda Fine Jewelry</p>
              <h1 className="heading-serif text-5xl leading-[1.05] text-brown-900 md:text-6xl lg:text-7xl">
                Jewelry, made to be remembered
              </h1>
              <p className="mt-7 text-base leading-8 text-brown-700 md:text-lg">
                Designed with intention and crafted in-house, each Alda piece brings together lab-grown diamonds, refined proportions and personal expression.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#jewelry-collection" className="btn-primary">Explore the Collection</a>
                <a href="/custom" className="btn-outline">Create Something Personal</a>
              </div>
            </div>

            <div className="grid grid-cols-[1.08fr_0.92fr] gap-4 md:gap-6">
              <img
                src={rings[0].image}
                alt="Alda lab-grown diamond ring"
                className="mt-12 aspect-[4/5] w-full object-cover md:mt-20"
              />
              <div className="grid gap-4 pt-12 md:gap-6 md:pt-20">
                <img src={earrings[0].image} alt="Alda diamond earrings" className="aspect-square w-full object-cover" />
                <img src={necklaces[0].image} alt="Alda diamond necklace" className="aspect-square w-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section id="jewelry-collection" className="scroll-mt-24 bg-white px-6 py-16 md:px-12 md:py-24 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-600">The Collection</p>
              <h2 className="heading-serif mt-4 text-4xl text-brown-900 md:text-5xl">Find the piece that feels like yours</h2>
            </div>

            <nav className="mt-10 flex flex-wrap justify-center border-y border-brown-200 md:mt-14">
              {categories.map(category => (
                <button
                  key={category.id}
                  id={`category-${category.id}`}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-4 text-sm uppercase tracking-[0.16em] transition-colors md:px-8 ${
                    activeCategory.id === category.id
                      ? 'bg-brown-900 text-white'
                      : 'text-brown-700 hover:bg-cream-dark hover:text-brown-900'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </nav>

            <div className="mt-12 grid items-end gap-6 border-b border-brown-200 pb-10 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">{activeCategory.eyebrow}</p>
              <p className="max-w-3xl text-base leading-7 text-brown-700 md:text-lg">{activeCategory.description}</p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:gap-7 lg:grid-cols-3">
              {activeCategory.products.map(product => (
                <article key={product.id} className="group overflow-hidden border border-brown-200 bg-[#e8ded0] p-3 shadow-[0_8px_24px_rgba(58,43,31,0.06)] md:p-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    loading="lazy"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#EEE5D8] px-6 py-16 md:px-12 md:py-24 lg:px-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
            <img src="https://img.aldajewelry.com/dulimulu/61602.webp" alt="Alda bespoke jewelry craftsmanship" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-700">Made Around You</p>
              <h2 className="heading-serif mt-4 text-4xl leading-tight text-brown-900 md:text-5xl">A personal idea, crafted into something lasting</h2>
              <p className="mt-6 text-base leading-8 text-brown-700">
                Work directly with our team to refine the diamond, proportions, setting and finish. Every custom piece is guided with care and produced within our own jewelry ecosystem.
              </p>
              <a href="/custom" className="btn-primary mt-8 inline-flex">Discover Custom</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

const informationCards = [
  {
    title: 'Lab Diamonds Database',
    image: 'https://img.aldajewelry.com/dulimulu/001-Round-1.50-F-VVS2.png',
    imageAlt: 'Round lab-grown diamond from the Alda diamond database',
    cta: 'EMAIL',
    href: 'mailto:sales@aldajewelry.com',
  },
  {
    title: 'Fancy color diamonds',
    image: 'https://img.aldajewelry.com/dulimulu/7125652.jpg',
    imageAlt: 'Fancy color lab-grown diamonds',
    cta: 'EXPLORE',
    href: '/color-diamonds',
  },
  {
    title: 'Certified lab diamonds',
    image: 'https://img.aldajewelry.com/dulimulu/7121563.jpg',
    imageAlt: 'Certified lab-grown diamond',
    cta: 'EXPLORE',
    href: '/certified-lab-diamonds',
  },
]

export default function DiamondInformation() {
  return (
    <section className="border-t border-brown-200 bg-cream px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="heading-serif mb-10 text-center text-3xl text-brown-900 md:mb-14 md:text-5xl">
          More Information about Lab-Grown Diamonds
        </h2>

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {informationCards.map(card => (
            <article key={card.title} className="flex flex-col border border-brown-200 bg-white">
              <div className="aspect-[4/3] overflow-hidden bg-[#f4f4f2]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col items-start p-6 md:p-7">
                <h3 className="font-serif text-xl font-normal text-brown-900 md:text-2xl">
                  {card.title}
                </h3>
                <a
                  href={card.href}
                  className="mt-7 inline-flex items-center justify-center bg-brown-900 px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-brown-700 md:text-sm"
                >
                  {card.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

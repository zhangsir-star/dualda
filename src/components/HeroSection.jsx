import { t } from '../i18n'

export default function HeroSection() {
  const benefits = [t('hero.subtitle'), ...t('hero.description').split('\n')]

  return (
    <section className="relative overflow-hidden bg-cream">
      <img
        src="https://img.aldajewelry.com/dulimulu/diamond_hero_under_150k.webp"
        alt={t('hero.imageAlt')}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-white/40" />
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-28 text-center md:px-12 md:py-40 lg:px-20 lg:py-44">
        <div className="px-7 py-10 md:px-12 md:py-12">
          <h1 className="heading-serif text-4xl font-semibold leading-tight text-brown-900 md:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <div className="mt-9 grid gap-3 text-sm font-normal text-black md:grid-cols-3 md:text-base">
            {benefits.map(benefit => (
              <span key={benefit} className="flex items-center justify-center gap-2">
                <span className="text-2xl leading-none text-gold-600">·</span>
                <span>{benefit}</span>
              </span>
            ))}
          </div>
          <div className="mt-9 flex justify-center">
            <a href="/partnership" className="btn-primary">{t('hero.cta')}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

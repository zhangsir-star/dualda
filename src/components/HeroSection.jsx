import { t } from '../i18n'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <img
        src="https://img.aldajewelry.com/dulimulu/diamond_hero_under_150k.webp"
        alt={t('hero.imageAlt')}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.48)_0%,rgba(255,255,255,0.22)_46%,rgba(255,255,255,0.42)_100%)]" />
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 text-center md:px-12 md:py-40 lg:px-20 lg:py-44">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-6 text-center md:px-12 md:py-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700 md:text-xs">
            {t('hero.eyebrow')}
          </p>
          <h1 className="heading-serif mt-5 text-5xl font-semibold leading-[1.08] text-brown-900 md:mt-6 md:text-6xl lg:text-7xl">
            {t('hero.title')}
          </h1>
          <p className="mt-6 text-center text-sm font-normal tracking-wide text-brown-900 md:mt-8 md:text-base">
            {t('hero.subtitle')}
          </p>
          <div className="mt-8 flex justify-center md:mt-10">
            <a href="/partnership" className="btn-primary">{t('hero.cta')}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getCurrentLanguage, languageOptions, setLanguage as setAppLanguage, t } from '../i18n'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState(getCurrentLanguage())
  const [languageOpen, setLanguageOpen] = useState(false)
  const mobileMenuRef = useRef(null)
  const headerRef = useRef(null)
  const isHomePage = window.location.pathname === '/'

  useEffect(() => {
    const closeMenuFromOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false)
        setLanguageOpen(false)
      }
    }

    document.addEventListener('mousedown', closeMenuFromOutside)
    return () => document.removeEventListener('mousedown', closeMenuFromOutside)
  }, [])

  const selectLanguage = (nextLanguageCode) => {
    setLanguage(nextLanguageCode)
    setLanguageOpen(false)
    setAppLanguage(nextLanguageCode)
  }

  const selectedLanguage = languageOptions.find(option => option.code === language)

  const flag = (option, sizeClassName = 'h-5 w-5') => (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brown-100 ${sizeClassName}`}
    >
      <span className="text-[18px] leading-none scale-[1.35]">{option.flag}</span>
    </span>
  )

  const languageSelector = (buttonClassName, flagSizeClassName = 'h-5 w-5', chevronSize = 12) => (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setLanguageOpen(!languageOpen)
        }}
        className={`flex items-center gap-2 bg-transparent hover:text-brown-600 transition-colors ${buttonClassName}`}
        aria-expanded={languageOpen}
        aria-label="Select language"
      >
        {flag(selectedLanguage, flagSizeClassName)}
        <span>{selectedLanguage?.label}</span>
        <ChevronDown size={chevronSize} />
      </button>
      {languageOpen && (
        <div className="absolute right-0 top-full z-[80] mt-2 w-40 bg-cream border border-brown-200 shadow-lg">
          {languageOptions.map(option => (
            <button
              key={option.code}
              type="button"
              onClick={() => selectLanguage(option.code)}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-cream-dark ${
                language === option.code ? 'text-[#BABD8A]' : 'text-brown-900'
              }`}
            >
              {flag(option)}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Navigation */}
      <header ref={headerRef} className="sticky top-0 z-50 bg-cream border-b border-brown-200">
        {/* Desktop */}
        <div className="hidden md:block">
          <div className="flex items-center justify-between px-12 py-5">
            {/* Left: Navigation */}
            <nav className="flex items-center gap-8 text-base tracking-wider">
              <a href="/#featured-diamonds" className="hover:underline">{t('nav.diamonds')}</a>
              <a href="/custom" className="hover:underline">{t('nav.jewelry')}</a>
              <a href="/product" className="hover:underline">{t('nav.jewelryCatalog')}</a>
            </nav>

            <a href="/" className="absolute left-1/2 -translate-x-1/2 text-3xl font-serif font-bold tracking-wider text-brown-900">
              {t('site.brand')}
            </a>

            <div className="flex items-center gap-6">
              <a href="/partnership" className="text-base tracking-wider hover:underline">{t('nav.partnership')}</a>
              <a href="/about" className="text-base tracking-wider hover:underline">{t('nav.aboutUs')}</a>
              {languageSelector('py-1 text-sm tracking-wider')}
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div ref={mobileMenuRef} className="md:hidden">
          <div className="relative flex items-center justify-between px-6 py-5">
            <button 
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <a href="/" className="absolute left-1/2 -translate-x-1/2 text-2xl font-serif font-bold tracking-wider text-brown-900">
              {t('site.brand')}
            </a>

            {isHomePage ? (
              languageSelector('py-1 text-[10px] tracking-wide', 'h-4 w-4', 10)
            ) : (
              <a
                href="/about"
                className="text-sm tracking-wider text-brown-900 underline underline-offset-1 decoration-1"
              >
                {t('nav.about')}
              </a>
            )}
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <nav className="bg-cream border-t border-brown-200 px-6 py-4 space-y-3">
              <a href="/#featured-diamonds" className="block py-2 text-base tracking-wider">{t('nav.diamonds')}</a>
              <a href="/custom" className="block py-2 text-base tracking-wider">{t('nav.jewelry')}</a>
              <a href="/product" className="block py-2 text-base tracking-wider">{t('nav.jewelryCatalog')}</a>
              <a href="/partnership" className="block py-2 text-base tracking-wider">{t('nav.partnership')}</a>
              <a href="/about" className="block py-2 text-base tracking-wider">{t('nav.aboutUs')}</a>
            </nav>
          )}
        </div>
      </header>
    </>
  )
}

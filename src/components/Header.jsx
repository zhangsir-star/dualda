import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { getCurrentLanguage, languageOptions, setLanguage as setAppLanguage, t } from '../i18n'
import CountryFlag from './CountryFlag'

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

    const closeMenuWithEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setLanguageOpen(false)
      }
    }

    const frameCleanups = new Map()
    const attachFrame = (frame) => {
      if (frameCleanups.has(frame)) return

      let frameDocument
      const attachToFrameDocument = () => {
        frameDocument?.removeEventListener('pointerdown', closeMenuFromOutside)

        try {
          frameDocument = frame.contentDocument
          frameDocument?.addEventListener('pointerdown', closeMenuFromOutside)
        } catch {
          frameDocument = undefined
        }
      }

      frame.addEventListener('load', attachToFrameDocument)
      attachToFrameDocument()
      frameCleanups.set(frame, () => {
        frame.removeEventListener('load', attachToFrameDocument)
        frameDocument?.removeEventListener('pointerdown', closeMenuFromOutside)
      })
    }

    document.querySelectorAll('iframe').forEach(attachFrame)
    const frameObserver = new MutationObserver((mutations) => {
      mutations.forEach(mutation => mutation.addedNodes.forEach(node => {
        if (node.nodeType !== Node.ELEMENT_NODE) return
        if (node.matches?.('iframe')) attachFrame(node)
        node.querySelectorAll?.('iframe').forEach(attachFrame)
      }))
    })
    frameObserver.observe(document.body, { childList: true, subtree: true })

    document.addEventListener('pointerdown', closeMenuFromOutside)
    document.addEventListener('keydown', closeMenuWithEscape)

    return () => {
      frameObserver.disconnect()
      frameCleanups.forEach(cleanup => cleanup())
      document.removeEventListener('pointerdown', closeMenuFromOutside)
      document.removeEventListener('keydown', closeMenuWithEscape)
    }
  }, [])

  const selectLanguage = (nextLanguageCode) => {
    setLanguage(nextLanguageCode)
    setLanguageOpen(false)
    setAppLanguage(nextLanguageCode)
  }

  const selectedLanguage = languageOptions.find(option => option.code === language)

  const languageSelector = (buttonClassName, flagSizeClassName = 'h-5 w-5') => (
    <div className="relative ml-auto">
      <button
        type="button"
        onClick={() => {
          setLanguageOpen(!languageOpen)
          setMenuOpen(false)
        }}
        className={`flex items-center gap-2 bg-transparent hover:text-brown-600 transition-colors ${buttonClassName}`}
        aria-expanded={languageOpen}
        aria-label="Select language"
      >
        <CountryFlag code={selectedLanguage?.code} className={flagSizeClassName} />
        <span>{selectedLanguage?.label}</span>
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
              <CountryFlag code={option.code} />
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
              {languageSelector('min-w-[108px] justify-end py-1 text-sm tracking-wider')}
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div ref={mobileMenuRef} className="md:hidden">
          <div className="relative flex items-center justify-between px-6 py-5">
            <button 
              className="md:hidden"
              onClick={() => {
                setMenuOpen(!menuOpen)
                setLanguageOpen(false)
              }}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <a href="/" className="absolute left-1/2 -translate-x-1/2 text-2xl font-serif font-bold tracking-wider text-brown-900">
              {t('site.brand')}
            </a>

            {isHomePage ? (
              languageSelector('min-w-[72px] justify-end py-1 text-[10px] tracking-wide', 'h-4 w-4')
            ) : (
              <a
                href="/about"
                className="text-sm tracking-wider text-brown-900"
              >
                {t('nav.about')}
              </a>
            )}
          </div>

          {/* Mobile Menu */}
          <div
            aria-hidden={!menuOpen}
            className={`grid origin-top transition-[grid-template-rows,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              menuOpen
                ? 'grid-rows-[1fr] translate-y-0 opacity-100'
                : 'pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0'
            }`}
          >
            <nav className="min-h-0 divide-y divide-brown-200/70 overflow-hidden border-t border-brown-200/80 bg-cream/[0.92] px-6 shadow-[0_14px_30px_rgba(58,43,31,0.08)] backdrop-blur-xl">
              <a tabIndex={menuOpen ? 0 : -1} href="/#featured-diamonds" className="block py-4 text-base tracking-wider">{t('nav.diamonds')}</a>
              <a tabIndex={menuOpen ? 0 : -1} href="/custom" className="block py-4 text-base tracking-wider">{t('nav.jewelry')}</a>
              <a tabIndex={menuOpen ? 0 : -1} href="/product" className="block py-4 text-base tracking-wider">{t('nav.jewelryCatalog')}</a>
              <a tabIndex={menuOpen ? 0 : -1} href="/partnership" className="block py-4 text-base tracking-wider">{t('nav.partnership')}</a>
              <a tabIndex={menuOpen ? 0 : -1} href="/about" className="block py-4 text-base tracking-wider">{t('nav.aboutUs')}</a>
            </nav>
          </div>
        </div>
      </header>
    </>
  )
}

import { useEffect } from 'react'
import { getCurrentLanguage } from '../i18n'

const normalize = (value) => value.replace(/\s+/g, ' ').trim()

function translateDocument(targetDocument, dictionary) {
  if (!targetDocument?.body) return () => {}

  const translateTextNode = (node) => {
    const source = normalize(node.nodeValue || '')
    const translated = dictionary[source]
    if (!translated || translated === source) return

    const leading = node.nodeValue.match(/^\s*/)?.[0] || ''
    const trailing = node.nodeValue.match(/\s*$/)?.[0] || ''
    node.nodeValue = `${leading}${translated}${trailing}`
  }

  const translateElement = (element) => {
    for (const attribute of ['placeholder', 'title', 'aria-label']) {
      const value = element.getAttribute?.(attribute)
      const translated = value && dictionary[normalize(value)]
      if (translated) element.setAttribute(attribute, translated)
    }

    const walker = targetDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parentTag = node.parentElement?.tagName
        return parentTag === 'SCRIPT' || parentTag === 'STYLE'
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT
      },
    })

    let node = walker.nextNode()
    while (node) {
      translateTextNode(node)
      node = walker.nextNode()
    }
  }

  translateElement(targetDocument.body)

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') translateTextNode(mutation.target)
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node)
        if (node.nodeType === Node.ELEMENT_NODE) translateElement(node)
      })
    }
  })

  observer.observe(targetDocument.body, { childList: true, subtree: true, characterData: true })
  return () => observer.disconnect()
}

export default function AutoTranslate() {
  useEffect(() => {
    const language = getCurrentLanguage()
    document.documentElement.lang = language
    if (language === 'en') return undefined

    let disposed = false
    const cleanups = []
    let frameObserver

    import('../autoTranslations.generated.json').then(({ default: translations }) => {
      if (disposed) return

      const dictionary = translations[language] || {}
      cleanups.push(translateDocument(document, dictionary))

      const attachFrame = (frame) => {
        const translateFrame = () => {
          try {
            cleanups.push(translateDocument(frame.contentDocument, dictionary))
          } catch {
            // Cross-origin frames cannot be translated from the parent document.
          }
        }

        frame.addEventListener('load', translateFrame)
        translateFrame()
        cleanups.push(() => frame.removeEventListener('load', translateFrame))
      }

      document.querySelectorAll('iframe').forEach(attachFrame)

      frameObserver = new MutationObserver((mutations) => {
        mutations.forEach(mutation => mutation.addedNodes.forEach(node => {
          if (node.nodeType !== Node.ELEMENT_NODE) return
          if (node.matches?.('iframe')) attachFrame(node)
          node.querySelectorAll?.('iframe').forEach(attachFrame)
        }))
      })
      frameObserver.observe(document.body, { childList: true, subtree: true })
    })

    return () => {
      disposed = true
      frameObserver?.disconnect()
      cleanups.forEach(cleanup => cleanup())
    }
  }, [])

  return null
}

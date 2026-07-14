import { useCallback, useEffect, useRef, useState } from 'react'

const NOTICE_DURATION = 1500
const SUCCESS_MESSAGE = 'Thank you. We’ll get back to you as soon as possible.'
const REQUIRED_MESSAGE = 'Please complete all required fields.'

export default function TestSiteNotice() {
  const [message, setMessage] = useState('')
  const timerRef = useRef()

  const showNotice = useCallback((nextMessage) => {
    window.clearTimeout(timerRef.current)
    setMessage(nextMessage)
    timerRef.current = window.setTimeout(() => setMessage(''), NOTICE_DURATION)
  }, [])

  useEffect(() => {
    const cleanups = []
    const attachedFrames = new Set()

    const attachDocument = (targetDocument) => {
      if (!targetDocument) return () => {}

      const disableNativeValidation = (root) => {
        if (root?.tagName === 'FORM') root.noValidate = true
        root?.querySelectorAll?.('form').forEach(form => {
          form.noValidate = true
        })
      }

      disableNativeValidation(targetDocument)

      const handleSubmit = (event) => {
        const form = event.target
        if (form?.tagName !== 'FORM') return

        event.preventDefault()
        event.stopImmediatePropagation()

        if (!form.checkValidity()) {
          const firstInvalidField = Array.from(form.elements).find(field => (
            field.willValidate && !field.validity.valid
          ))
          firstInvalidField?.focus()
          showNotice(REQUIRED_MESSAGE)
          return
        }

        form.reset()
        showNotice(SUCCESS_MESSAGE)
        window.dispatchEvent(new Event('alda:test-submission'))
      }

      targetDocument.addEventListener('submit', handleSubmit, true)
      const FormObserver = targetDocument.defaultView?.MutationObserver || MutationObserver
      const formObserver = new FormObserver((mutations) => {
        mutations.forEach(mutation => mutation.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) disableNativeValidation(node)
        }))
      })
      formObserver.observe(targetDocument.documentElement, { childList: true, subtree: true })

      return () => {
        formObserver.disconnect()
        targetDocument.removeEventListener('submit', handleSubmit, true)
      }
    }

    const attachFrame = (frame) => {
      if (attachedFrames.has(frame)) return
      attachedFrames.add(frame)

      let removeDocumentListeners = () => {}
      const attachFrameDocument = () => {
        removeDocumentListeners()
        try {
          removeDocumentListeners = attachDocument(frame.contentDocument)
        } catch {
          removeDocumentListeners = () => {}
        }
      }

      frame.addEventListener('load', attachFrameDocument)
      attachFrameDocument()
      cleanups.push(() => {
        frame.removeEventListener('load', attachFrameDocument)
        removeDocumentListeners()
      })
    }

    cleanups.push(attachDocument(document))
    document.querySelectorAll('iframe').forEach(attachFrame)

    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => mutation.addedNodes.forEach(node => {
        if (node.nodeType !== Node.ELEMENT_NODE) return
        if (node.matches?.('iframe')) attachFrame(node)
        node.querySelectorAll?.('iframe').forEach(attachFrame)
      }))
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.clearTimeout(timerRef.current)
      observer.disconnect()
      cleanups.forEach(cleanup => cleanup())
    }
  }, [showNotice])

  if (!message) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 top-6 z-[200] flex justify-center px-4" role="status" aria-live="polite">
      <div className="max-w-md rounded-sm border border-white/20 bg-brown-900/80 px-6 py-3.5 text-center text-sm tracking-wide text-white shadow-[0_12px_35px_rgba(0,0,0,0.22)] backdrop-blur-md md:text-base">
        {message}
      </div>
    </div>
  )
}

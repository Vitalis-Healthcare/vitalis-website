'use client'

import { useEffect } from 'react'

// Tells Google Analytics that a phone, WhatsApp or care-request link was tapped.
// Only the kind of link and the page address (without any query) are sent.
// Never add names, numbers typed by visitors, or anything about health.
type GtagWindow = Window & { gtag?: (...args: unknown[]) => void }

export default function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest('a') : null
      const href = el?.getAttribute('href') ?? ''
      const event = href.startsWith('tel:')
        ? 'phone_tap'
        : href.startsWith('https://wa.me/')
          ? 'whatsapp_tap'
          : href.startsWith('https://getcare.vitalishealthcare.com')
            ? 'care_request_click'
            : null
      if (!event) return
      const w = window as GtagWindow
      if (typeof w.gtag === 'function') {
        w.gtag('event', event, { page_path: window.location.pathname, transport_type: 'beacon' })
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}

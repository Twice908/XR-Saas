'use client'

import { useEffect, useState } from 'react'

/** Phones only: matches Tailwind's default breakpoint, below `sm` (640px). Tablets and desktops are unaffected. */
export const MOBILE_QUERY = '(max-width: 639px)'

/** true on phones, false elsewhere, null until the browser has answered (first render, and on the server). */
export function useIsMobile(): boolean | null {
  const [mobile, setMobile] = useState<boolean | null>(null)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const update = () => setMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return mobile
}

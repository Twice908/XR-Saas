'use client'

import { MotionConfig } from 'motion/react'
import { useIsMobile } from '@/lib/useMobile'

/** Phones get calm motion: elements fade in without sliding or scaling. Larger screens are unchanged. */
export function Providers({ children }: { children: React.ReactNode }) {
  const mobile = useIsMobile()
  return <MotionConfig reducedMotion={mobile ? 'always' : 'never'}>{children}</MotionConfig>
}

'use client'

import dynamic from 'next/dynamic'
import type { ComponentProps } from 'react'
import { useIsMobile } from '@/lib/useMobile'

/** WebGL only exists in the browser: every 3D piece loads on the client. */
const StageImpl = dynamic(() => import('./Stage'), { ssr: false })
const ModelViewImpl = dynamic(() => import('./Stage').then((m) => m.ModelView), { ssr: false })
const HeroViewImpl = dynamic(() => import('./Stage').then((m) => m.HeroView), { ssr: false })

/*
 * On phones there is no WebGL at all: no canvas, no models downloaded, no shader. Each 3D slot shows a light
 * CSS stand-in instead, so scrolling stays smooth. Tablets and desktops get the full 3D page.
 */

export function Stage() {
  const mobile = useIsMobile()
  return mobile === false ? <StageImpl /> : null
}

type ModelProps = ComponentProps<typeof ModelViewImpl>

export function ModelView(props: ModelProps) {
  const mobile = useIsMobile()
  if (mobile === null) return <div className={`view-slot ${props.className ?? ''}`} />
  if (mobile)
    return (
      <div className={`view-slot ${props.className ?? ''}`} aria-hidden="true">
        <div className="model-fallback" />
      </div>
    )
  return <ModelViewImpl {...props} />
}

export function HeroView({ className = '' }: { className?: string }) {
  const mobile = useIsMobile()
  if (mobile === null) return <div className={`view-slot ${className}`} />
  if (mobile)
    return (
      <div className={`view-slot ${className}`} aria-hidden="true">
        <div className="beam-fallback" />
      </div>
    )
  return <HeroViewImpl className={className} />
}

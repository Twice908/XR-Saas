'use client'

import dynamic from 'next/dynamic'

/** WebGL only exists in the browser: every 3D piece loads on the client. */
export const Stage = dynamic(() => import('./Stage'), { ssr: false })
export const ModelView = dynamic(() => import('./Stage').then((m) => m.ModelView), { ssr: false })
export const HeroView = dynamic(() => import('./Stage').then((m) => m.HeroView), { ssr: false })

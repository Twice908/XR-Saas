'use client'

import { motion } from 'motion/react'
import { withBase } from '@/lib/paths'

export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export function Logo() {
  return (
    <a href={withBase('/')} className="flex items-center gap-2 text-white" aria-label="VORA LABS home">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#d5d8f6" />
          </linearGradient>
        </defs>
        <path d="M2 4h6l5 12 5-12h6L16 22h-6z" fill="url(#lg)" />
      </svg>
      <span className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-[-0.02em] whitespace-nowrap">VORA LABS</span>
    </a>
  )
}

/** A section heading in the reference's style: huge, tight, with a short lede under it. */
export function Heading({ title, lede, dark = false, className = '' }: { title: React.ReactNode; lede?: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Reveal className={className}>
      <h2 className={`display text-[44px] sm:text-[64px] lg:text-[80px] ${dark ? 'gradient-title' : 'text-ink-2'}`}>{title}</h2>
      {lede ? <p className={`mt-5 max-w-[560px] text-[17px] leading-[1.45] ${dark ? 'text-haze/80' : 'text-ink-2/80'}`}>{lede}</p> : null}
    </Reveal>
  )
}

'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { VIDEO_READY } from '@/lib/content'
import { Shot, hasShot } from '../Shot'
import { HeroView, ModelView } from '../three'
import { Arrow, Logo } from '../ui'
import { withBase } from '@/lib/paths'

const NAV = [
  { label: 'Labs', href: withBase('/labs/') },
  { label: 'Assessment', href: withBase('/#rubric') },
  { label: 'AI Coach', href: withBase('/#ai') },
  { label: 'The problem', href: withBase('/#problem') },
  { label: 'Dashboard', href: withBase('/#dashboard') },
  ...(VIDEO_READY ? [{ label: 'Watch a lab', href: withBase('/#video') }] : []),
]

/** Sticks to the top; turns into a frosted bar once the page has scrolled. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [shown, setShown] = useState(true)
  useEffect(() => {
    // Scrolling down hides the bar, scrolling up brings it back. Small jitters (under 6px) are ignored so the
    // bar never flickers, and it is always shown at the very top of the page.
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 24)
      if (y <= 24) {
        setShown(true)
      } else if (Math.abs(y - last) >= 6) {
        setShown(y < last)
      } else return
      last = y
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return (
    <header
      onFocusCapture={() => setShown(true)}
      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`fixed inset-x-0 top-0 z-40 transition-[transform,opacity,background-color,border-color] duration-700 will-change-transform ${
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
      } ${scrolled ? 'border-b border-white/[0.06] bg-[#090a0c]/75 backdrop-blur-xl' : 'border-b border-transparent'}`}
    >
      <div className="mx-auto flex h-16 max-w-[1216px] items-center justify-between px-5">
        <div className="flex items-center gap-14">
          <Logo />
          <nav className="hidden items-center gap-6 text-[14px] text-white/90 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {/* the wrapper hides it on phones; .ghost-pill's own display would override a utility on the link */}
          <span className="hidden sm:inline-flex">
            <a href="https://vora-labs.pages.dev" className="ghost-pill">
              Open the lab
            </a>
          </span>
          <a href={withBase('/#contact')} className="ghost-pill whitespace-nowrap">
            Book a pilot
          </a>
        </div>
      </div>
    </header>
  )
}

/** Views of the product: the 3D model for each, beside a real screenshot of that screen. */
const TABS = [
  { id: 'student', label: 'Learner · Lab', shot: '/snapshots/student-lab.png', model: 'proc:mirror', title: 'Predict, then test', text: 'The learner commits to an answer before the experiment runs.' },
  { id: 'teacher', label: 'Teacher · Evidence', shot: '/snapshots/teacher-session.png', model: 'oscilloscope', title: 'See the thinking', text: 'Each session shows the score, the six skills and the learner’s own explanations.' },
  { id: 'admin', label: 'School admin', shot: '/snapshots/school-admin.png', model: 'compass', title: 'Run the school', text: 'Add teachers and classes, and hand out QR login slips.' },
  { id: 'universe', label: 'Learner · Universe', shot: '/snapshots/student-universe.png', model: 'proc:atom', title: 'Pick a planet', text: 'Every lab is a planet. Choose one and begin.' },
] as const

/**
 * Faint lab interface drifting behind the beam. It is barely there until the pointer passes over it, when a
 * soft spotlight brings the nearest pieces up, like the reference's hero.
 */
function GhostPieces() {
  return (
    <div className="absolute inset-0 text-[12px] text-white">
      {/* the grid the pieces sit on */}
      <div className="absolute left-[56%] right-[2%] top-[14%] bottom-[6%] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:140px_140px] [mask-image:radial-gradient(70%_60%_at_50%_45%,#000,transparent)]" />
      <div className="absolute left-[67%] top-[24%] w-[240px] rounded-xl border border-white/60 p-3.5">
        <p>Prediction gate · Concave mirror</p>
        <p className="mt-2.5 flex gap-2">
          <span className="rounded-full border border-white/60 px-2 py-0.5 text-[10px]">Medium</span>
          <span className="rounded-full border border-white/60 px-2 py-0.5 text-[10px]">Optics</span>
        </p>
        <p className="mt-2.5 text-[11px]">◔ 50% · confidence 3 / 5</p>
      </div>
      <div className="absolute left-[67%] top-[50%] w-[240px] space-y-1.5">
        {['Observe the image', 'Anomaly trial', 'Explain-back'].map((t) => (
          <p key={t} className="rounded-lg border border-white/60 px-3 py-2">
            ☐ {t}
          </p>
        ))}
      </div>
      <div className="absolute right-[4%] top-[74%] flex gap-1 rounded-lg border border-white/60 p-1 max-xl:hidden">
        {['Predict', 'Act', 'Observe', 'Explain'].map((t) => (
          <span key={t} className="rounded-md border border-white/40 px-2 py-0.5 text-[11px]">
            {t}
          </span>
        ))}
      </div>
      <div className="absolute left-[66%] top-[80%] rounded-xl border border-white/60 px-3.5 py-2.5">
        <p className="text-[10px]">Sound &amp; Waves</p>
        <p className="mt-0.5 text-[18px] font-semibold tracking-tight">72 Hz</p>
      </div>
    </div>
  )
}

function GhostUi() {
  return (
    <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,transparent_50%,#000_64%)] max-lg:hidden" aria-hidden="true">
      <div className="absolute inset-0 opacity-[0.05]">
        <GhostPieces />
      </div>
      <div className="absolute inset-0 opacity-50 [mask-image:radial-gradient(240px_circle_at_var(--mx,-999px)_var(--my,-999px),#000,transparent_75%)]">
        <GhostPieces />
      </div>
    </div>
  )
}

export function Hero() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('student')
  const active = TABS.find((t) => t.id === tab)!
  return (
    <section id="top" className="relative overflow-hidden bg-ink pt-16">
      <div className="relative" onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}>
      <GhostUi />
      <HeroView className="!absolute inset-0 !h-full" />
      <div className="relative mx-auto max-w-[1216px] px-5 pt-[96px] sm:pt-[112px]">
        <motion.h1
          className="display gradient-title max-w-[720px] text-[52px] sm:text-[72px] lg:text-[84px]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          The science lab
          <br />
          your learners can walk into
        </motion.h1>
        <motion.p
          className="mt-6 max-w-[470px] text-[18px] leading-[1.4] text-haze"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          VORA LABS puts physics, chemistry and biology into VR headsets and any web browser, and scores how every learner thinks, not just what
          they answer.
        </motion.p>
        <motion.div className="mt-11 flex flex-wrap items-center gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>
          <a href={VIDEO_READY ? '#video' : '#dashboard'} className="glow-pill">
            See it in action <Arrow />
          </a>
          <span className="mono-label text-white/50">WebXR · Meta Quest · Laptop · Chromebook</span>
        </motion.div>
        <div className="h-[90px] sm:h-[110px]" />
      </div>
      </div>

      <div className="relative mx-auto max-w-[1216px] px-5">
        <div className="product-window overflow-hidden">
          <div className="flex items-center gap-1 overflow-x-auto border-b border-white/5 px-3 py-2">
            <span className="mr-3 flex gap-1.5 pl-1">
              <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </span>
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`shrink-0 rounded-md px-3 py-1.5 text-[12px] transition-colors ${t.id === tab ? 'bg-white/[0.08] text-white' : 'text-white/45 hover:text-white/80'}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div key={active.id} className={`grid aspect-[16/9] max-sm:aspect-[4/5] ${hasShot(active.shot) ? 'grid-cols-[1fr_2.4fr] max-sm:grid-cols-1' : 'grid-cols-1'}`}>
            <div className={`relative min-h-0 ${hasShot(active.shot) ? 'max-sm:hidden' : ''}`}>
              <ModelView model={active.model} className="!absolute inset-0" distance={5.8} />
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-[family-name:var(--font-display)] text-[22px] text-white">{active.title}</p>
                <p className="mt-1 max-w-[320px] text-[13px] leading-[1.45] text-white/60">{active.text}</p>
              </div>
            </div>
            {hasShot(active.shot) ? (
              <div className="min-h-0 border-l border-white/5 p-3">
                <Shot src={active.shot} alt={active.label} className="h-full w-full rounded-lg object-contain" />
              </div>
            ) : null}
          </div>
        </div>
        <div className="mt-6 pb-16 text-[14px]">
          <p className="text-white/60">
            Everything a science class needs ·{' '}
            <a href={withBase('/labs/')} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              see all labs
            </a>
          </p>
          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-medium text-white">
            {['20+ immersive labs', 'Rubric engine', 'AI coach', 'Teacher evidence', 'School admin', 'Learning rings', 'QR logins'].map((s, i) => (
              <span key={s} className="flex items-center gap-3">
                {i ? <span className="text-white/30">·</span> : null}
                {s}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

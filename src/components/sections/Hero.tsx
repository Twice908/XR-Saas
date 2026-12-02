'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { SNAPSHOTS_READY } from '@/lib/content'
import { HeroView, ModelView } from '../three'
import { Arrow, Logo } from '../ui'
import { withBase } from '@/lib/paths'

const NAV = [
  { label: 'Labs', href: withBase('/labs/') },
  { label: 'Assessment', href: withBase('/#rubric') },
  { label: 'AI Coach', href: withBase('/#ai') },
  { label: 'Pricing', href: withBase('/#pricing') },
  { label: 'Watch a lab', href: withBase('/#video') },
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
          <a href={withBase('/#pricing')} className="ghost-pill whitespace-nowrap">
            Book a pilot
          </a>
        </div>
      </div>
    </header>
  )
}

/** Views of the product. A real snapshot from /public/snapshots replaces each mock once it exists. */
const TABS = [
  { id: 'student', label: 'Student · Lab', snapshot: '/snapshots/student-lab.png' },
  { id: 'teacher', label: 'Teacher · Evidence', snapshot: '/snapshots/teacher-dashboard.png' },
  { id: 'admin', label: 'School admin', snapshot: '/snapshots/school-admin.png' },
  { id: 'universe', label: 'Student · Universe', snapshot: '/snapshots/student-universe.png' },
] as const

function Snapshot({ src, children }: { src: string; children: React.ReactNode }) {
  if (!SNAPSHOTS_READY.has(src)) return <>{children}</>
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={withBase(src)} alt="" className="h-full w-full object-cover object-top" />
}

function LabMock() {
  return (
    <div className="grid h-full grid-cols-[200px_1fr_260px] text-[12px] max-lg:grid-cols-[1fr]">
      <aside className="border-r border-white/5 p-4 max-lg:hidden">
        <p className="mono-label text-white/40">Light &amp; Mirrors</p>
        <ol className="mt-4 space-y-2">
          {['Laws of reflection', 'Ray rules', 'Concave mirror', 'Convex mirror', 'Transfer probe'].map((s, i) => (
            <li key={s} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${i === 2 ? 'bg-white/[0.06] text-white' : 'text-white/50'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${i < 2 ? 'bg-[#7ee0a3]' : i === 2 ? 'bg-[#6b7cff]' : 'bg-white/20'}`} />
              {s}
            </li>
          ))}
        </ol>
      </aside>
      <div className="relative">
        <ModelView model="proc:mirror" className="!absolute inset-0" distance={5.2} />
        <div className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/60 p-3 backdrop-blur">
          <p className="mono-label text-[#ffaa81]">Prediction gate</p>
          <p className="mt-1 max-w-[240px] text-white/80">Object between F and C. Where will the image form?</p>
          <div className="mt-2 flex gap-1.5">
            {['Beyond C', 'At C', 'Between F & C'].map((o, i) => (
              <span key={o} className={`rounded-full border px-2 py-0.5 ${i === 0 ? 'border-[#6b7cff] text-white' : 'border-white/15 text-white/50'}`}>
                {o}
              </span>
            ))}
          </div>
        </div>
      </div>
      <aside className="border-l border-white/5 p-4 max-lg:hidden">
        <p className="mono-label text-white/40">Coach</p>
        <div className="mt-3 space-y-2">
          <p className="rounded-lg bg-white/[0.05] p-2 text-white/70">What do the two ray rules tell you about where the reflected rays meet?</p>
          <p className="ml-6 rounded-lg bg-[#6b7cff]/20 p-2 text-white/90">They cross further out than C?</p>
          <p className="rounded-lg bg-white/[0.05] p-2 text-white/70">Test it. Move the object and watch the crossing point.</p>
        </div>
        <p className="mono-label mt-6 text-white/40">Rubric · live</p>
        {['Predict', 'Revise', 'Explain', 'Calibrate'].map((d, i) => (
          <div key={d} className="mt-2">
            <div className="flex justify-between text-white/60">
              <span>{d}</span>
              <span>{[3, 2, 2, 3][i]}/3</span>
            </div>
            <div className="mt-1 h-1 rounded-full bg-white/10">
              <div className="h-1 rounded-full bg-gradient-to-r from-[#6b7cff] to-[#b06cff]" style={{ width: `${[100, 66, 66, 100][i]}%` }} />
            </div>
          </div>
        ))}
      </aside>
    </div>
  )
}

function TeacherMock() {
  const rows = [
    ['Aarav', 86, 'Revised for the right reason'],
    ['Diya', 72, 'Low confidence, mostly correct'],
    ['Kabir', 54, 'Missed the anomaly trial'],
    ['Meera', 95, 'Transfer solved first try'],
    ['Rohan', 41, 'Answered in under 3 s, twice'],
  ] as const
  return (
    <div className="h-full p-6 text-[13px]">
      <div className="flex items-end justify-between">
        <div>
          <p className="mono-label text-white/40">Class 8B · Sound &amp; Waves</p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-[22px] text-white">Session evidence</p>
        </div>
        <span className="rounded-full border border-white/15 px-3 py-1 text-white/60">28 students</span>
      </div>
      <div className="mt-5 divide-y divide-white/5 rounded-xl border border-white/5">
        {rows.map(([n, p, flag]) => (
          <div key={n} className="grid grid-cols-[120px_1fr_70px] items-center gap-4 px-4 py-3 max-sm:grid-cols-[1fr_60px]">
            <span className="text-white">{n}</span>
            <span className="text-white/50 max-sm:hidden">{flag}</span>
            <span className={`text-right font-medium ${p >= 85 ? 'text-[#7ee0a3]' : p >= 65 ? 'text-white' : 'text-[#ffaa81]'}`}>{p}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AdminMock() {
  return (
    <div className="grid h-full grid-cols-3 gap-4 p-6 text-[13px] max-sm:grid-cols-1">
      {[
        ['Teachers', '12', 'Invite with a one-time QR'],
        ['Students', '486', 'Across 14 classes'],
        ['Labs open', '16', 'Physics, Chemistry, Biology'],
      ].map(([k, v, s]) => (
        <div key={k} className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
          <p className="mono-label text-white/40">{k}</p>
          <p className="mt-3 font-[family-name:var(--font-display)] text-[44px] font-semibold tracking-[-0.04em] text-white">{v}</p>
          <p className="text-white/50">{s}</p>
        </div>
      ))}
      <div className="col-span-3 rounded-xl border border-white/5 p-5 max-sm:col-span-1">
        <p className="mono-label text-white/40">This week · learning rings closed</p>
        <div className="mt-4 flex h-24 items-end gap-2">
          {[40, 62, 55, 78, 70, 88, 64, 92, 81, 74, 95, 69, 84, 90].map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#6b7cff]/30 to-[#b06cff]" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function UniverseMock() {
  return (
    <div className="relative h-full">
      <ModelView model="proc:atom" className="!absolute inset-0" distance={3.2} />
      <div className="absolute left-6 top-6">
        <p className="mono-label text-white/40">Your universe</p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-[28px] text-white">Hi, Meera</p>
        <p className="max-w-[280px] text-[13px] text-white/60">Choose a planet to start an experiment. How you think matters more than the final answer.</p>
      </div>
    </div>
  )
}

const MOCKS: Record<(typeof TABS)[number]['id'], () => React.ReactNode> = {
  student: () => <LabMock />,
  teacher: () => <TeacherMock />,
  admin: () => <AdminMock />,
  universe: () => <UniverseMock />,
}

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
      <div className="absolute right-[4%] top-[18%] text-center max-xl:hidden">
        <div className="flex justify-center -space-x-3">
          {['AK', 'DS', 'MR', '+8'].map((a) => (
            <span key={a} className="grid h-10 w-10 place-items-center rounded-full border-2 border-white/70 bg-white/20 text-[11px] font-semibold">
              {a}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[11px]">🎧 Class 8B · live in VR</p>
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
          your students can walk into
        </motion.h1>
        <motion.p
          className="mt-6 max-w-[470px] text-[18px] leading-[1.4] text-haze"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          VORA LABS puts Class 6+ physics, chemistry and biology into VR headsets and any web browser, and scores how every student thinks, not just what
          they answer.
        </motion.p>
        <motion.div className="mt-11 flex flex-wrap items-center gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>
          <a href="#video" className="glow-pill">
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
          <div className="relative aspect-[16/9] max-sm:aspect-[4/5]">
            <Snapshot key={active.id} src={active.snapshot}>
              {MOCKS[active.id]()}
            </Snapshot>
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
            {['16 immersive labs', 'Rubric engine', 'AI coach', 'Teacher evidence', 'Learning rings', 'Card packs', 'QR logins'].map((s, i) => (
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

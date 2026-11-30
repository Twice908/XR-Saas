'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { LABS, type Subject } from '@/lib/content'
import { ModelView } from '../three'
import { Heading } from '../ui'

const FILTERS: ('All' | Subject)[] = ['All', 'Physics', 'Chemistry', 'Biology']
const LIGHT: Record<Subject, string> = { Physics: 'rgba(107,124,255,0.55)', Chemistry: 'rgba(255,130,60,0.55)', Biology: 'rgba(126,224,163,0.45)' }

const GRADES = [
  { g: '6', labs: 'Matter · Simple Machines · Magnetism · Cells · Skeleton' },
  { g: '7', labs: 'Acids & Bases · Digestion · Respiration · Light' },
  { g: '8', labs: 'Sound · Circuits · Metals · Cells' },
  { g: '9', labs: 'Motion & Gravitation · Atom Builder · Fundamentals' },
  { g: '10', labs: 'Mirrors · Ionic Bonding · Electromagnetism · Life processes' },
  { g: '11+', labs: 'Mechanics · Bohr model (coming soon)' },
]

export function Labs() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const labs = LABS.filter((l) => filter === 'All' || l.subject === filter)
  const live = LABS.filter((l) => l.status !== 'soon').length
  return (
    <section id="labs" className="bg-paper pb-[120px] pt-[72px] text-ink-2 sm:pb-[160px] sm:pt-[96px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Heading title={<>{live} labs, live today</>} lede="Physics, Chemistry and Biology for Class 6 and above. Each one is a full lesson of 6 to 100 minutes, with its own coach, narration and rubric." />
          <div className="flex gap-1 rounded-full bg-black/[0.05] p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${filter === f ? 'bg-ink-2 text-white' : 'text-ink-2/60 hover:text-ink-2'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {labs.map((lab) => (
              <motion.li
                layout
                key={lab.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="bento group h-[230px] sm:h-[380px]"
                style={{ ['--lx' as string]: '50%', ['--ly' as string]: '0%', ['--lc' as string]: LIGHT[lab.subject] }}
              >
                <div className="light transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70" />
                <div className="grain" />
                <ModelView model={lab.model} className="!absolute inset-x-0 top-2 !h-[110px] sm:!h-[210px]" size={1.9} distance={3.3} />
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="mono-label text-white/50">{lab.subject}</span>
                  {lab.status === 'soon' ? (
                    <span className="rounded-full border border-white/20 px-2 py-0.5 text-[11px] text-white/60">Coming soon</span>
                  ) : (
                    <span className="text-[12px] text-white/50">{lab.minutes} min</span>
                  )}
                </div>
                <div className="absolute inset-x-5 bottom-5">
                  <p className="mono-label text-[#ffaa81]">{lab.grades}</p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-[21px] font-medium leading-tight tracking-[-0.02em] text-white">{lab.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-[1.45] text-white/55">{lab.summary}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-20">
          <p className="mono-label text-ink-2/50">Built for Class 6 and above</p>
          <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-black/10 sm:grid-cols-3 lg:grid-cols-6">
            {GRADES.map((g) => (
              <div key={g.g} className="bg-paper p-5">
                <p className="font-[family-name:var(--font-display)] text-[40px] font-semibold tracking-[-0.04em]">{g.g}</p>
                <p className="mt-1 text-[13px] leading-[1.45] text-ink-2/60">{g.labs}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

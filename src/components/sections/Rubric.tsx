'use client'

import { motion } from 'motion/react'
import { useState } from 'react'
import { BANDS, DIMENSIONS, MASTERY, RARITY } from '@/lib/content'
import { ModelView } from '../three'
import { Heading, Reveal } from '../ui'

const band = (ratio: number): number => (ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio >= 0.35 ? 1 : 0)

/** A hexagon radar of the six dimensions, 0-3 each. */
function Radar({ scores }: { scores: number[] }) {
  const R = 130
  const pt = (i: number, r: number) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 6
    return [Math.cos(a) * r, Math.sin(a) * r]
  }
  const poly = scores.map((s, i) => pt(i, (s / 3) * R).join(',')).join(' ')
  return (
    <svg viewBox="-190 -170 380 340" className="w-full max-w-[420px]">
      {[1, 2, 3].map((l) => (
        <polygon key={l} points={Array.from({ length: 6 }, (_, i) => pt(i, (l / 3) * R).join(',')).join(' ')} fill="none" stroke="rgba(255,255,255,0.1)" />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const [x, y] = pt(i, R)
        const [lx, ly] = pt(i, R + 26)
        return (
          <g key={i}>
            <line x1={0} y1={0} x2={x} y2={y} stroke="rgba(255,255,255,0.08)" />
            <text x={lx} y={ly} fill="rgba(255,255,255,0.6)" fontSize="12" textAnchor="middle" dominantBaseline="middle">
              {DIMENSIONS[i].short}
            </text>
          </g>
        )
      })}
      <defs>
        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b7cff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#b06cff" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <motion.polygon animate={{ points: poly }} transition={{ duration: 0.5 }} fill="url(#rg)" stroke="#c9d0ff" strokeWidth="1.5" />
    </svg>
  )
}

/** The rubric engine, with a live example a student can be dragged through. */
export function Rubric() {
  const [ratios, setRatios] = useState([0.95, 0.7, 0.66, 0.92, 0.4, 0.8])
  const scores = ratios.map(band)
  const points = scores.reduce((a, b) => a + b, 0)
  const percent = Math.round((points / 18) * 100)
  const level = [...MASTERY].reverse().find((m) => percent >= m.from)!.level
  return (
    <section id="rubric" className="relative overflow-hidden bg-coal py-[120px] sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading
          dark
          title={
            <>
              Assess how they think,
              <br />
              not what they click
            </>
          }
          lede="The rubric engine reads every prediction, revision, pause and spoken explanation, then scores six dimensions of scientific thinking. It is deterministic: same evidence, same score, every time, and every score links back to the moment that earned it."
        />

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="space-y-5">
              {DIMENSIONS.map((d, i) => (
                <div key={d.key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor={`dim-${i}`} className="text-[15px] text-white">
                      {d.key}
                    </label>
                    <span className="font-[family-name:var(--font-mono)] text-[13px] text-white/60">
                      {Math.round(ratios[i] * 100)}% → <b className="text-white">{scores[i]}</b>/3
                    </span>
                  </div>
                  <p className="text-[13px] text-white/45">{d.detail}</p>
                  <input
                    id={`dim-${i}`}
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(ratios[i] * 100)}
                    onChange={(e) => setRatios((r) => r.map((v, j) => (j === i ? Number(e.target.value) / 100 : v)))}
                    className="mt-2 w-full accent-[#6b7cff]"
                  />
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="product-window flex flex-col items-center p-8" style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 -20px 100px -30px rgba(107,124,255,0.6)' }}>
              <Radar scores={scores} />
              <div className="mt-4 grid w-full grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-white/[0.04] p-3">
                  <p className="mono-label text-white/40">Points</p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-[28px] text-white">{points}/18</p>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-3">
                  <p className="mono-label text-white/40">Overall</p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-[28px] text-white">{percent}%</p>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-3">
                  <p className="mono-label text-white/40">Mastery</p>
                  <p className="mt-2 flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((l) => (
                      <i key={l} className={`h-2.5 w-2.5 rounded-full ${l <= level ? 'bg-[#ffc44d]' : 'bg-white/15'}`} />
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <p className="mono-label text-white/40">From evidence to score</p>
          <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 lg:grid-cols-4">
            {BANDS.map((b) => (
              <div key={b.score} className="bg-coal p-5">
                <p className="font-[family-name:var(--font-display)] text-[40px] font-semibold tracking-[-0.04em] text-white">{b.score}</p>
                <p className="text-[14px] text-white">{b.label}</p>
                <p className="text-[13px] text-white/50">{b.score ? `${b.from}% or more of the evidence` : 'below 35%'}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-[760px] text-[13px] text-white/45">
            Overall = points ÷ (3 × dimensions assessed). A student who stops early is scored against every dimension the lab assesses, so quitting on
            the easy items never looks like a high score.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Ring({ value, color, label, detail, r }: { value: number; color: string; label: string; detail: string; r: number }) {
  const c = 2 * Math.PI * r
  return (
    <>
      <circle r={r} fill="none" stroke={color} strokeOpacity={0.15} strokeWidth={14} />
      <motion.circle
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c * (1 - value) }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
        transform="rotate(-90)"
      >
        <title>{`${label}: ${detail}`}</title>
      </motion.circle>
    </>
  )
}

/** Light band: how points turn into mastery, rings and collectible cards. */
export function Points() {
  return (
    <section id="points" className="bg-paper py-[120px] text-ink-2 sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading title="Points that mean something" lede="Rewards follow the rubric, not screen time. Students earn by thinking well, and teachers set the weekly goals." />
        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Reveal>
            <div className="bento h-full p-7" style={{ ['--lx' as string]: '50%', ['--ly' as string]: '0%', ['--lc' as string]: 'rgba(255,196,77,0.45)' }}>
              <div className="light" />
              <p className="mono-label relative text-white/50">Mastery · per lab</p>
              <div className="relative mt-6 space-y-3">
                {MASTERY.map((m) => (
                  <div key={m.level} className="flex items-center gap-3">
                    <span className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((l) => (
                        <i key={l} className={`h-2 w-2 rounded-full ${l <= m.level ? 'bg-[#ffc44d]' : 'bg-white/15'}`} />
                      ))}
                    </span>
                    <span className="text-[14px] text-white/80">{m.from ? `Best score ${m.from}%+` : 'First attempt'}</span>
                  </div>
                ))}
              </div>
              <p className="relative mt-8 text-[14px] leading-[1.5] text-white/55">
                <b className="font-medium text-white">Five levels per lab.</b> Students replay a lab to beat their own best, not each other.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bento h-full p-7" style={{ ['--lx' as string]: '50%', ['--ly' as string]: '30%', ['--lc' as string]: 'rgba(107,124,255,0.45)' }}>
              <div className="light" />
              <p className="mono-label relative text-white/50">Weekly learning rings</p>
              <svg viewBox="-110 -110 220 220" className="relative mx-auto mt-4 w-[200px]">
                <Ring r={92} value={0.82} color="#ff7a5c" label="Explore" detail="60 active minutes" />
                <Ring r={72} value={0.5} color="#7ee0a3" label="Master" detail="2 labs at 80%" />
                <Ring r={52} value={1} color="#6b7cff" label="Complete" detail="3 labs finished" />
              </svg>
              <ul className="relative mt-4 space-y-1 text-[13px] text-white/70">
                <li>
                  <b className="text-[#ff7a5c]">Explore</b> 60 active minutes (idle time never counts)
                </li>
                <li>
                  <b className="text-[#7ee0a3]">Master</b> 2 labs scored 80% or more
                </li>
                <li>
                  <b className="text-[#6b7cff]">Complete</b> 3 labs finished
                </li>
              </ul>
              <p className="relative mt-4 text-[13px] text-white/50">Close all three for a bonus pack. Teachers pick light, standard or stretch goals.</p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="bento h-full" style={{ ['--lx' as string]: '50%', ['--ly' as string]: '0%', ['--lc' as string]: 'rgba(176,108,255,0.5)' }}>
              <div className="light" />
              <ModelView model="proc:ionic" className="!absolute inset-x-0 top-6 !h-[150px]" distance={3} />
              <div className="relative p-7 pt-[60px] sm:pt-[180px]">
                <p className="mono-label text-white/50">Science card packs</p>
                <div className="mt-4 space-y-2">
                  {RARITY.map((r) => (
                    <div key={r.name} className="flex items-center gap-3 text-[13px]">
                      <span className="w-20" style={{ color: r.color }}>
                        {r.name}
                      </span>
                      <span className="h-1.5 flex-1 rounded-full bg-white/10">
                        <span className="block h-1.5 rounded-full" style={{ width: `${Math.max(r.odds, 3)}%`, background: r.color }} />
                      </span>
                      <span className="w-10 text-right text-white/60">{r.odds}%</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[13px] leading-[1.5] text-white/55">
                  <b className="font-medium text-white">3 cards a pack</b> of real elements, formulas and organs. Score 90%+ for a guaranteed rare. Duplicates
                  become shards for foil cards.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

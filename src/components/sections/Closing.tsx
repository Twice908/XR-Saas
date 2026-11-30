'use client'

import { motion } from 'motion/react'
import { useState } from 'react'
import { FLOW, PLANS } from '@/lib/content'
import { HeroView, ModelView } from '../three'
import { Arrow, Heading, Logo, Reveal } from '../ui'

/**
 * A full walkthrough of one lab. Drop the file at /public/video/optics-walkthrough.mp4 (and a poster at
 * /public/video/optics-poster.jpg); until then the player shows a placeholder.
 */
const VIDEO_SRC = '/video/optics-walkthrough.mp4'
const CHAPTERS = FLOW.map((f, i) => ({ ...f, at: ['0:00', '1:40', '3:05', '4:30', '6:10', '7:20', '9:05'][i] }))

export function Video() {
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)
  return (
    <section id="video" className="relative bg-ink py-[120px] sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading
          dark
          title={
            <>
              Watch one lab,
              <br />
              start to finish
            </>
          }
          lede="Light: Reflection & Spherical Mirrors, played by a Class 10 student on a Meta Quest, with the teacher's evidence view alongside."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <Reveal>
            <div className="product-window relative aspect-video overflow-hidden">
              {playing && !missing ? (
                <video src={VIDEO_SRC} poster="/video/optics-poster.jpg" controls autoPlay className="h-full w-full bg-black object-cover" onError={() => setMissing(true)} />
              ) : (
                <>
                  <ModelView model="proc:mirror" className="!absolute inset-0" distance={5.4} />
                  <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,transparent,rgba(9,10,12,0.8))]" />
                  <button
                    onClick={() => setPlaying(true)}
                    className="group absolute left-1/2 top-1/2 z-[31] grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#d1d1d1] text-ember shadow-[0_0_0_1px_rgba(255,170,129,0.4),0_0_50px_rgba(255,140,80,0.6)] transition-transform hover:scale-105"
                    aria-label="Play the lab walkthrough"
                  >
                    <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
                      <path d="M2 1.5v21L21 12z" fill="currentColor" />
                    </svg>
                  </button>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <span className="mono-label text-white/60">Full lab · 11 min</span>
                    {missing ? <span className="rounded-full bg-black/60 px-3 py-1 text-[12px] text-white/70">Video coming soon</span> : null}
                  </div>
                </>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="space-y-1">
              {CHAPTERS.map((c, i) => (
                <li key={c.step} className="flex items-start gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.04]">
                  <span className="mt-0.5 font-[family-name:var(--font-mono)] text-[12px] text-white/40">{c.at}</span>
                  <span>
                    <span className="text-[15px] text-white">
                      {String(i + 1).padStart(2, '0')} · {c.step}
                    </span>
                    <span className="block text-[12px] leading-[1.4] text-white/45">{c.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** Two audiences: schools and tuition academies. */
export function Audience() {
  const cards = [
    {
      tag: 'For schools',
      title: 'A science lab in every classroom',
      points: ['Run a lab for a whole section in one period', 'Labs mapped to your syllabus, Class 6 – 12', 'Admin console: teachers, classes, seats', 'Evidence for parent-teacher meetings'],
      model: 'oscilloscope',
      light: 'rgba(107,124,255,0.55)',
    },
    {
      tag: 'For tuition academies',
      title: 'The edge your batches can feel',
      points: ['Something no other centre in town offers', 'Students join a batch by scanning a QR', 'Homework labs on any phone or laptop', 'Progress reports parents actually read'],
      model: 'compass',
      light: 'rgba(255,130,60,0.55)',
    },
  ]
  return (
    <section className="bg-paper py-[120px] text-ink-2 sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading title="Made for how you teach" lede="Whether you run a school of two thousand or a tuition centre with five batches, MMAXR fits the timetable you already have." />
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.tag} delay={i * 0.08}>
              <div className="bento grid min-h-[420px] grid-cols-1 sm:grid-cols-[1fr_200px]" style={{ ['--lx' as string]: '80%', ['--ly' as string]: '20%', ['--lc' as string]: c.light }}>
                <div className="light" />
                <div className="grain" />
                <div className="relative p-8">
                  <p className="mono-label text-[#ffaa81]">{c.tag}</p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-white">{c.title}</h3>
                  <ul className="mt-6 space-y-2.5 text-[14px] text-white/70">
                    {c.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative h-[200px] sm:h-auto">
                  <ModelView model={c.model} className="!absolute inset-0" size={1.8} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')

/** The three plans, and a calculator for what a year costs. */
export function Pricing() {
  const [students, setStudents] = useState(120)
  const [headsets, setHeadsets] = useState(4)
  const academyYear = students * 149 * 12
  const schoolYear = students * 999
  const kit = headsets * 32000
  return (
    <section id="pricing" className="relative overflow-hidden bg-coal py-[120px] sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading
          dark
          title={
            <>
              Simple plans,
              <br />
              start free
            </>
          }
          lede="Every plan includes every live lab and the full rubric engine. Pay per student, add VR headsets only when you want them."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-7 ${p.featured ? 'border-[#ffaa81]/40 bg-[#16120f]' : 'border-white/10 bg-white/[0.02]'}`}
                style={p.featured ? { boxShadow: '0 -20px 80px -30px rgba(255,140,80,0.6)' } : undefined}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-[-0.03em] text-white">{p.name}</h3>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${p.featured ? 'bg-[#ffaa81] text-ember' : 'bg-white/10 text-white/70'}`}>{p.tag}</span>
                </div>
                <p className="mt-1 text-[14px] text-white/50">{p.audience}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className="font-[family-name:var(--font-display)] text-[52px] font-semibold tracking-[-0.04em] text-white">{p.price}</span>
                  <span className="text-[14px] text-white/50">{p.unit}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[14px] text-white/75">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <svg className="mt-1 shrink-0" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 7.5 5.5 11 12 3" fill="none" stroke={p.featured ? '#ffaa81' : '#9aa6ff'} strokeWidth="1.8" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`mt-8 ${p.featured ? 'glow-pill' : 'ghost-pill justify-center !h-10'}`}>
                  {p.cta} {p.featured ? <Arrow /> : null}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-white/[0.02] p-7 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="mono-label text-white/40">Costs panel</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[28px] font-semibold tracking-[-0.03em] text-white">What would a year cost you?</h3>
              <label className="mt-6 block text-[14px] text-white/70">
                Students <b className="float-right text-white">{students}</b>
                <input type="range" min={20} max={1500} step={10} value={students} onChange={(e) => setStudents(Number(e.target.value))} className="mt-2 w-full accent-[#ffaa81]" />
              </label>
              <label className="mt-5 block text-[14px] text-white/70">
                VR headsets (optional) <b className="float-right text-white">{headsets}</b>
                <input type="range" min={0} max={40} value={headsets} onChange={(e) => setHeadsets(Number(e.target.value))} className="mt-2 w-full accent-[#6b7cff]" />
              </label>
              <p className="mt-5 text-[12px] leading-[1.5] text-white/40">
                Indicative pricing for the pilot. Headsets at about ₹32,000 each (Meta Quest 3S class), bought once and set up by us. Taxes extra.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { k: 'Academy plan', v: inr(academyYear), s: `${inr(149)} × ${students} × 12 months` },
                { k: 'School plan', v: inr(schoolYear), s: `${inr(999)} × ${students} students` },
                { k: 'Headset kit, one time', v: inr(kit), s: headsets ? `${headsets} headsets, setup included` : 'Browser only, no hardware' },
              ].map((c) => (
                <div key={c.k} className="rounded-xl bg-white/[0.04] p-5">
                  <p className="mono-label text-white/40">{c.k}</p>
                  <motion.p key={c.v} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 font-[family-name:var(--font-display)] text-[28px] font-semibold tracking-[-0.03em] text-white">
                    {c.v}
                  </motion.p>
                  <p className="mt-1 text-[12px] text-white/45">{c.s}</p>
                </div>
              ))}
              <div className="rounded-xl border border-[#7ee0a3]/30 bg-[#7ee0a3]/5 p-5 sm:col-span-3">
                <p className="text-[14px] text-[#bdf3d0]">
                  School plan per student per month: <b>{inr(999 / 12)}</b>, less than one practical-record notebook. A physical lab of this range costs
                  ₹8–15 lakh to set up.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Cta() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-ink">
      <div className="relative">
        <HeroView className="!absolute inset-0 !h-full opacity-80" />
        <div className="relative mx-auto max-w-[1216px] px-5 py-[160px] sm:py-[200px]">
          <div className="max-w-[520px]">
            <h2 className="display gradient-title text-[56px] sm:text-[80px]">
              Bring the lab
              <br />
              to your class
            </h2>
            <p className="mt-5 text-[17px] text-haze/80">Start with a free 30-day pilot for one class. We set everything up and train your teachers.</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="mailto:hello@mmaxr.in?subject=MMAXR%20pilot" className="glow-pill">
                Book a pilot <Arrow />
              </a>
              <a href="https://mmaxr.pages.dev" className="ghost-pill !h-10">
                Try a lab now
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-6 border-t border-white/5 px-5 py-8 text-[13px] text-white/40">
        <Logo />
        <span>Immersive science labs · Class 6 and above</span>
        <span>© {new Date().getFullYear()} MMAXR</span>
      </div>
    </footer>
  )
}

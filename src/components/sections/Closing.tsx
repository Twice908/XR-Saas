'use client'

import { VIDEO_READY } from '@/lib/content'
import { ModelView } from '../three'
import { Arrow, Heading, Logo, Reveal } from '../ui'
import { withBase } from '@/lib/paths'

/** A recorded walkthrough of one lab. Shown only once VIDEO_READY is set in content.ts. */
const VIDEO_SRC = withBase('/video/lab-walkthrough.mp4')

export function Video() {
  if (!VIDEO_READY) return null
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
          lede="Ionic Bonding, run in the browser from start to finish: about three minutes, with sound."
        />
        <Reveal>
          <div className="product-window mt-14 aspect-[1600/1006] overflow-hidden">
            <video src={VIDEO_SRC} poster={withBase('/video/lab-poster.jpg')} controls preload="metadata" playsInline className="h-full w-full bg-black object-contain" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** Who it is for: institutions, and teachers or learning centres of any size. */
export function Audience() {
  const cards = [
    {
      tag: 'For institutions',
      title: 'A science lab in every classroom',
      points: ['Run a lab for a whole section in one period', 'Labs that map to the curriculum you teach', 'Admin console: teachers, classes, seats', 'Evidence for progress conversations'],
      model: 'oscilloscope',
      light: 'rgba(107,124,255,0.55)',
    },
    {
      tag: 'For teachers and learning centres',
      title: 'The edge your learners can feel',
      points: ['Something no other classroom offers', 'Learners join a class by scanning a QR', 'Homework labs on any phone or laptop', 'Progress reports that are easy to share'],
      model: 'compass',
      light: 'rgba(255,130,60,0.55)',
    },
  ]
  return (
    <section className="bg-paper py-[120px] text-ink-2 sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading title="Made for how you teach" lede="Whether you lead an institution of thousands or teach a single group, VORA LABS fits the timetable you already have." />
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
                <div className="relative hidden h-[200px] sm:block sm:h-auto">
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

const FOOTER_LINKS = [
  { head: 'Product', links: [['Labs', '/labs/'], ['Rubric engine', '/#rubric'], ['AI coach', '/#ai'], ['Points & rings', '/#points']] },
  { head: 'Learn more', links: [['What it is', '/#what'], ['The problem', '/#problem'], ['How it solves it', '/#solution'], ['What it teaches', '/#teaches']] },
  { head: 'Try it', links: [['Open the lab', 'https://vora-labs.pages.dev'], ['The dashboard', '/#dashboard'], ['Book a pilot', '#contact']] },
]

/** Closing call to action over a glowing horizon, then the site map. */
export function Cta() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-ink">
      <div className="relative">
        {/* a planet's edge rising out of the dark */}
        <div className="pointer-events-none absolute left-1/2 top-[74%] h-[1400px] w-[2200px] -translate-x-1/2 rounded-[50%] bg-ink shadow-[0_-2px_0_0_rgba(255,255,255,0.85),0_-10px_40px_-4px_rgba(150,160,255,0.9),0_-60px_160px_-20px_rgba(107,124,255,0.7),0_-160px_300px_-60px_rgba(176,108,255,0.45)]" />
        <div className="pointer-events-none absolute left-1/2 top-[74%] h-[260px] w-[900px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0.55),rgba(150,160,255,0.25)_35%,transparent_70%)] blur-xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:6px_6px] opacity-20 [mask-image:radial-gradient(60%_50%_at_50%_55%,#000,transparent)]" />
        <div className="relative mx-auto max-w-[1216px] px-5 pb-[260px] pt-[140px] text-center sm:pb-[300px] sm:pt-[170px]">
          <Reveal>
            <p className="mono-label text-white/50">Start with one class</p>
            <h2 className="display gradient-title mx-auto mt-5 max-w-[880px] text-[56px] sm:text-[96px]">Bring the lab to your class</h2>
            <p className="mx-auto mt-6 max-w-[520px] text-[18px] text-haze/80">We set everything up, train your teachers and hand you a rubric report for every learner.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="mailto:twicerajput@gmail.com.in?subject=VORA%20LABS%20pilot" className="glow-pill">
                Book a pilot <Arrow />
              </a>
              <a href="https://vora-labs.pages.dev" className="ghost-pill !h-10">
                Try a lab now
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="relative mx-auto grid max-w-[1216px] grid-cols-2 gap-10 border-t border-white/[0.07] px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-[280px] text-[14px] leading-[1.5] text-white/45">Immersive science labs for every learner, in VR headsets and any web browser.</p>
        </div>
        {FOOTER_LINKS.map((c) => (
          <div key={c.head}>
            <p className="mono-label text-white/35">{c.head}</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={withBase(href)} className="text-white/70 transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] px-5 py-6 text-[12px] text-white/35">
        <span>© {new Date().getFullYear()} VORA LABS. All rights reserved.</span>
        <span>Made for classrooms everywhere</span>
      </div>
    </footer>
  )
}

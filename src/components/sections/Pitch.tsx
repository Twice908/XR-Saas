'use client'

import { CURRICULUM, DIMENSIONS, FACTS, PROBLEMS, SOLUTIONS } from '@/lib/content'
import { Heading, Reveal } from '../ui'

const SUBJECT_LIGHT: Record<string, string> = { Physics: 'rgba(107,124,255,0.5)', Chemistry: 'rgba(255,130,60,0.5)', Biology: 'rgba(126,224,163,0.4)' }

/** What VORA LABS is, in one statement and four numbers. */
export function What() {
  return (
    <section id="what" className="bg-ink py-[100px] sm:py-[140px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Reveal>
          <p className="mono-label text-white/50">What is VORA LABS</p>
          <h2 className="display gradient-title mt-5 max-w-[960px] text-[40px] sm:text-[64px] lg:text-[76px]">
            A science lab that teaches learners to think
          </h2>
          <p className="mt-6 max-w-[680px] text-[18px] leading-[1.5] text-haze/80">
            VORA LABS is an immersive learning platform. Learners step into virtual labs in a VR headset or a web browser, run real experiments with their own
            hands, and are assessed on how they reason, not just on what they answer. Teachers get the evidence behind every result.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 lg:grid-cols-4">
          {FACTS.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06} className="bg-ink">
              <div className="p-6 sm:p-8">
                <p className="font-[family-name:var(--font-display)] text-[56px] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[72px]">{f.n}</p>
                <p className="mt-3 text-[15px] font-medium text-white">{f.label}</p>
                <p className="mt-1 text-[13px] leading-[1.4] text-white/50">{f.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** The problem: four things that quietly break science education. */
export function Problem() {
  return (
    <section id="problem" className="relative overflow-hidden bg-coal py-[120px] sm:py-[160px]">
      <div className="pointer-events-none absolute -left-40 top-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,140,80,0.16),transparent_65%)]" />
      <div className="relative mx-auto max-w-[1216px] px-5">
        <Heading
          dark
          title={
            <>
              The problem with
              <br />
              learning science today
            </>
          }
          lede="Science is a subject you do, but most classrooms can only describe it. Four gaps keep learners from really understanding."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-8">
                <span className="font-[family-name:var(--font-mono)] text-[13px] text-[#ffaa81]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-white">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-white/60">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** The solution: each problem, paired with how VORA LABS answers it. */
export function Solution() {
  return (
    <section id="solution" className="bg-paper py-[120px] text-ink-2 sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading
          title={
            <>
              How VORA LABS
              <br />
              solves it
            </>
          }
          lede="One platform, built around four answers. Each one meets a gap head on."
        />
        <div className="mt-14 divide-y divide-black/10 border-y border-black/10">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04}>
              <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
                <div>
                  <p className="mono-label text-ink-2/45">Problem {String(i + 1).padStart(2, '0')} · {PROBLEMS[i].title}</p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[38px]">{s.title}</h3>
                </div>
                <p className="self-end text-[16px] leading-[1.55] text-ink-2/75">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** What it teaches: the science covered, and the thinking skills built alongside it. */
export function Teaches() {
  return (
    <section id="teaches" className="bg-ink py-[120px] sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading
          dark
          title={
            <>
              What it teaches
            </>
          }
          lede="Core science concepts, and the habits of mind that make them stick. Every lab builds both at once."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {CURRICULUM.map((c, i) => (
            <Reveal key={c.subject} delay={i * 0.08}>
              <div className="bento h-full p-7" style={{ ['--lx' as string]: '50%', ['--ly' as string]: '0%', ['--lc' as string]: SUBJECT_LIGHT[c.subject] }}>
                <div className="light" />
                <div className="grain" />
                <div className="relative">
                  <p className="mono-label text-[#ffaa81]">{c.subject}</p>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-[24px] leading-[1.15] tracking-[-0.02em] text-white">{c.blurb}</p>
                  <ul className="mt-6 space-y-2 text-[14px] text-white/65">
                    {c.concepts.map((k) => (
                      <li key={k} className="flex gap-3">
                        <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-white/50" />
                        {k}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <p className="mono-label text-white/50">Alongside the science, six thinking skills</p>
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {DIMENSIONS.map((d) => (
              <div key={d.key} className="bg-ink p-6">
                <h3 className="font-[family-name:var(--font-display)] text-[20px] text-white">{d.key}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-white/55">{d.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

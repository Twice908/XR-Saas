'use client'

import { motion } from 'motion/react'
import { FLOW } from '@/lib/content'
import { ModelView } from '../three'
import { Heading, Reveal } from '../ui'

function Bento({ title, text, light, className = '', children }: { title: string; text: string; light: { x: string; y: string; c: string }; className?: string; children?: React.ReactNode }) {
  return (
    <Reveal className={className}>
      <div className="bento h-full min-h-[230px] sm:min-h-[440px] lg:min-h-[500px]" style={{ ['--lx' as string]: light.x, ['--ly' as string]: light.y, ['--lc' as string]: light.c }}>
        <div className="light" />
        <div className="grain" />
        <div className="absolute inset-0">{children}</div>
        <p className="absolute inset-x-6 bottom-6 max-w-[420px] text-[14px] leading-[1.45] text-white/60">
          <b className="font-medium text-white">{title}.</b> {text}
        </p>
      </div>
    </Reveal>
  )
}

/** Light band, dark lit cards: why AR/VR changes how science is taught. */
export function Teaching() {
  return (
    <section id="teaching" className="bg-paper py-[120px] text-ink-2 sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading
          title={
            <>
              Teaching, <br className="sm:hidden" />
              re-imagined
            </>
          }
          lede="Textbooks describe a concave mirror. VORA LABS hands one to your student. Every lab is a place to stand in, with equipment to pick up and a result that can surprise them."
        />
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-[1fr_1.5fr]">
          <Bento title="Hands on, in VR" text="Pick up a magnet, tilt a mirror, light a burner. Meta Quest headsets run every lab in full 3D, at the student's own scale." light={{ x: '50%', y: '0%', c: 'rgba(255,130,60,0.6)' }}>
            <ModelView model="bunsen-burner" className="!absolute inset-x-0 top-0 !h-[74%]" size={1.9} />
          </Bento>
          <Bento title="Same lab, in the browser" text="No headset? The same labs run in Chrome on a school laptop or Chromebook. One login, one record, any device." light={{ x: '70%', y: '10%', c: 'rgba(107,124,255,0.6)' }}>
            <ModelView model="human-skull" className="!absolute inset-x-0 top-0 !h-[74%]" size={2.2} cool="#8e9bff" />
          </Bento>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[1.5fr_1fr]">
          <Bento title="Labs that are unsafe or impossible" text="Ride inside the lungs, pause a ripple tank, drop a feather in a vacuum. The experiment a school can never stock." light={{ x: '30%', y: '0%', c: 'rgba(176,108,255,0.55)' }}>
            <ModelView model="human-lungs" className="!absolute inset-x-0 top-0 !h-[74%]" size={2.1} warm="#ff7a90" />
          </Bento>
          <Bento title="Every class, the same quality" text="A guided flow, a coach and a rubric in every lab, so a new teacher runs a lab as well as the department head." light={{ x: '50%', y: '0%', c: 'rgba(255,170,129,0.55)' }}>
            <ModelView model="tesla-coil" className="!absolute inset-x-0 top-0 !h-[74%]" size={2} />
          </Bento>
        </div>
      </div>
    </section>
  )
}

/** Dark band: the seven-step lesson pattern every lab follows. */
export function Flow() {
  return (
    <section className="bg-coal py-[120px] sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Reveal>
          <h2 className="display text-[44px] font-medium tracking-[-0.02em] text-white sm:text-[72px]">
            Predict. Test.
            <br />
            Explain. Transfer.
          </h2>
          <p className="mt-5 max-w-[560px] text-[17px] text-white/70">
            Every lab runs the same research-backed loop. Students can&apos;t click through to the answer: they commit, they test, they meet an anomaly,
            and they explain it in their own voice.
          </p>
        </Reveal>
        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" />
          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-7 lg:gap-6">
            {FLOW.map((f, i) => (
              <motion.li
                key={f.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative"
              >
                <span
                  className="relative grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-[#16181d] font-[family-name:var(--font-mono)] text-[13px] text-white"
                  style={{ boxShadow: i === 3 ? '0 0 24px rgba(255,140,80,0.6)' : '0 0 24px rgba(107,124,255,0.25)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 font-[family-name:var(--font-display)] text-[24px] leading-tight text-white">{f.step}</h3>
                <p className="mt-2 text-[14px] leading-[1.45] text-white/55">{f.detail}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

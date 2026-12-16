'use client'

import { Shot, hasShot } from '../Shot'
import { ModelView } from '../three'
import { Heading, Reveal } from '../ui'

const VIEWS = [
  { shot: '/snapshots/teacher-dashboard.png', title: 'Your students at a glance', text: 'Who has run a lab, how often, and which class they are in. Open any student to see their sessions.' },
  { shot: '/snapshots/teacher-session.png', title: 'One session, in full', text: 'An overall score, six thinking skills scored separately, the learner’s explanations in their own words and a timeline of what they did.' },
  { shot: '/snapshots/school-admin.png', title: 'The school, in one place', text: 'Teachers, classes and login codes. Students sign in by scanning a QR slip.' },
]

/** What a teacher and a school see after a lab has been run. */
export function Dashboard() {
  return (
    <section id="dashboard" className="bg-paper py-[120px] text-ink-2 sm:py-[160px]">
      <div className="mx-auto max-w-[1216px] px-5">
        <Heading
          title={
            <>
              The dashboard:
              <br />
              what happened in the lab
            </>
          }
          lede="Every lab a learner runs becomes a record their teacher can open. No marking by hand."
        />
        <Reveal>
          <div className="relative mt-12 h-[300px] overflow-hidden rounded-[20px] bg-[radial-gradient(80%_80%_at_50%_40%,#2c3a7a,#121633_60%,#0b0d18)]">
            <ModelView model="oscilloscope" className="!absolute inset-0" size={2.1} distance={3.4} />
          </div>
        </Reveal>
        <div className="mt-6 space-y-4">
          {VIEWS.map((v) => (
            <Reveal key={v.title}>
              <div className={`grid grid-cols-1 gap-6 rounded-2xl border border-black/10 p-6 ${hasShot(v.shot) ? 'lg:grid-cols-[1fr_2fr]' : ''}`}>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-[1.1] tracking-[-0.03em]">{v.title}</h3>
                  <p className="mt-3 max-w-[520px] text-[15px] leading-[1.55] text-ink-2/70">{v.text}</p>
                </div>
                <Shot src={v.shot} alt={v.title} className="w-full rounded-lg border border-black/10" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

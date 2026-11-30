'use client'

import { motion } from 'motion/react'
import { ModelView } from '../three'
import { Reveal } from '../ui'

const STUDENTS = [
  { name: 'Aarav Mehta', device: 'Quest', hue: '#6b7cff', speaking: true },
  { name: 'Diya Sharma', device: 'Laptop', hue: '#ff8a5c', speaking: false },
  { name: 'Kabir Rao', device: 'Quest', hue: '#7ee0a3', speaking: true },
]

function Avatars({ names }: { names: string[] }) {
  return (
    <span className="flex justify-center -space-x-2">
      {names.map((n, i) => (
        <span key={n} className="grid h-8 w-8 place-items-center rounded-full border-2 border-white text-[11px] font-semibold text-white" style={{ background: ['#6b7cff', '#ff8a5c', '#b06cff', '#7ee0a3'][i % 4] }}>
          {n}
        </span>
      ))}
    </span>
  )
}

/** A faded room card beside the main window, lit by a soft blue glow. */
function Room({ title, note, names, className }: { title: string; note?: string; names: string[]; className: string }) {
  return (
    <div className={`absolute hidden w-[230px] text-center lg:block ${className}`} aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(120,200,255,0.55),rgba(160,215,255,0.2)_45%,transparent_70%)] blur-md" />
      <div className="relative">
        {note ? <p className="text-[13px] text-white/90">{note}</p> : <p className="text-white">• ● •</p>}
        <p className="mt-1 font-[family-name:var(--font-display)] text-[20px] font-medium tracking-[-0.02em] text-white [text-shadow:0_0_12px_rgba(80,150,255,0.6)]">{title}</p>
        <div className="mt-3 opacity-90">
          <Avatars names={names} />
        </div>
      </div>
    </div>
  )
}

function ControlButton({ children, danger = false, label }: { children: React.ReactNode; danger?: boolean; label: string }) {
  return (
    <span title={label} className={`grid h-9 w-9 place-items-center rounded-full ${danger ? 'bg-[#ff4b4b]' : 'bg-white/25 backdrop-blur'} text-white`}>
      {children}
    </span>
  )
}

/** "Work together. Like in the office." reimagined: a whole class in one live lab. */
export function Together() {
  return (
    <section className="relative overflow-hidden bg-paper py-[90px] text-ink-2 sm:py-[110px]">
      {/* white architectural panels behind everything */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-0 top-[44%] h-[220px] w-[30%] rounded-r-xl border-y-[10px] border-r-[10px] border-white shadow-[0_10px_40px_rgba(120,150,200,0.18)]" />
        <div className="absolute left-0 top-[71%] h-[190px] w-[28%] rounded-r-xl border-y-[10px] border-r-[10px] border-white shadow-[0_10px_40px_rgba(120,150,200,0.18)]" />
        <div className="absolute right-0 top-[30%] h-[290px] w-[26%] rounded-l-xl border-y-[10px] border-l-[10px] border-white shadow-[0_10px_40px_rgba(120,150,200,0.18)]" />
        <div className="absolute right-0 top-[68%] h-[220px] w-[24%] rounded-l-xl border-y-[10px] border-l-[10px] border-white shadow-[0_10px_40px_rgba(120,150,200,0.18)]" />
        <div className="absolute right-[10%] top-0 h-[30%] w-[14px] bg-white shadow-[0_0_30px_rgba(120,150,200,0.15)]" />
        <div className="absolute left-[9%] top-0 h-[42%] w-[14px] bg-white shadow-[0_0_30px_rgba(120,150,200,0.15)]" />
      </div>

      <div className="relative mx-auto max-w-[1216px] px-5">
        <Reveal className="mx-auto max-w-[740px]">
          <h2 className="display text-[40px] text-ink-2 sm:text-[60px] lg:text-[72px]">
            Learn together.
            <br />
            Like in a real lab.
          </h2>
          <p className="mt-5 max-w-[540px] text-[17px] leading-[1.4] text-ink-2/85">
            Run one lab for the whole class: students in headsets and on laptops share the same bench, and the teacher sees every hand that goes up.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-[760px]">
          <Room title="Physics Lab" names={['AK', 'DS', 'MR', 'PV']} className="-left-[250px] top-[14%]" />
          <Room title="Biology Bay" note="Starts at 10:30 IST" names={['RS', 'NK', 'TJ']} className="-left-[250px] top-[62%]" />
          <Room title="Staff room" names={['MS', 'AG']} className="-right-[250px] top-[4%]" />
          <Room title="Chem Bench" names={['YB', 'IL']} className="-right-[250px] top-[72%]" />

          <Reveal>
            <div className="rounded-[20px] bg-white/70 p-2.5 shadow-[0_0_0_1px_rgba(255,255,255,0.9),0_0_60px_rgba(130,180,255,0.45),0_30px_80px_rgba(80,110,170,0.25)] backdrop-blur">
              <div className="relative aspect-[16/9.4] overflow-hidden rounded-[18px] bg-[radial-gradient(80%_80%_at_40%_40%,#2c3a7a,#121633_60%,#0b0d18)] max-sm:aspect-[4/5]">
                <ModelView model="oscilloscope" className="!absolute inset-y-0 left-0 !w-[78%] max-sm:!w-full" size={2.1} distance={3.4} />
                <div className="absolute left-6 top-5 text-white">
                  <p className="font-[family-name:var(--font-display)] text-[18px] sm:text-[20px]">Sound &amp; Waves · Class 9A</p>
                  <p className="mt-1 flex items-center gap-2 text-[13px] text-white/75">
                    <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
                      <circle cx="5" cy="3" r="2.5" fill="currentColor" />
                      <circle cx="11" cy="3.5" r="2" fill="currentColor" />
                      <path d="M0 12c0-3 2-5 5-5s5 2 5 5zM9 12c0-2 1-4 3-4s4 1.5 4 4z" fill="currentColor" />
                    </svg>
                    28 students · 9 in VR
                  </p>
                </div>
                <div className="absolute bottom-3 right-3 top-3 hidden w-[21%] flex-col gap-3 sm:flex">
                  {STUDENTS.map((s, i) => (
                    <motion.div
                      key={s.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.12 }}
                      className="relative flex-1 overflow-hidden rounded-xl border border-white/20"
                      style={{ background: `radial-gradient(90% 90% at 50% 30%, ${s.hue}, #10131f 75%)` }}
                    >
                      <span className="absolute left-1/2 top-[42%] grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-[14px] font-semibold text-white backdrop-blur">
                        {s.name
                          .split(' ')
                          .map((p) => p[0])
                          .join('')}
                      </span>
                      <span className={`absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full ${s.speaking ? 'bg-[#3d7bff]' : 'bg-white/25'}`}>
                        <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden="true">
                          <rect x="2" width="4" height="8" rx="2" fill="#fff" />
                          <path d="M0 6a4 4 0 0 0 8 0M4 10v2" stroke="#fff" fill="none" />
                        </svg>
                      </span>
                      <span className="absolute bottom-1.5 left-2 text-[10px] text-white/90">
                        {s.name} · {s.device}
                      </span>
                    </motion.div>
                  ))}
                </div>
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2.5 sm:left-[39%]">
                  <ControlButton label="Share your bench">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="2" y="3" width="14" height="10" rx="1.5" />
                      <path d="M6 16h6" />
                    </svg>
                  </ControlButton>
                  <ControlButton label="Mute the class">
                    <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="5" y="1" width="6" height="10" rx="3" />
                      <path d="M2 8a6 6 0 0 0 12 0M8 14v3M1 1l14 16" />
                    </svg>
                  </ControlButton>
                  <ControlButton label="End the lab" danger>
                    <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                      <path d="M3 3l10 10M13 3 3 13" />
                    </svg>
                  </ControlButton>
                  <ControlButton label="Spotlight a student">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <circle cx="9" cy="9" r="3" />
                      <path d="M9 1v3M9 14v3M1 9h3M14 9h3" />
                    </svg>
                  </ControlButton>
                  <ControlButton label="Full screen">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M10 1h5v5M15 1 9 7M6 15H1v-5M1 15l6-6" />
                    </svg>
                  </ControlButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

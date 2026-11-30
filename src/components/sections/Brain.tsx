'use client'

import { Reveal } from '../ui'

/** A dark card in the "brain" grid: bold lead, grey rest, then a visual. */
function Card({ lead, rest, className = '', glow, children }: { lead: string; rest: string; className?: string; glow?: string; children?: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-[#0c0d10] shadow-[0_0_0_6px_#f6f6f6] ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] bg-[size:5px_5px] opacity-25 [mask-image:radial-gradient(60%_60%_at_50%_60%,#000,transparent)]" />
      {glow ? <div className="pointer-events-none absolute inset-0" style={{ background: glow }} /> : null}
      <p className="relative px-8 pt-8 text-[19px] leading-[1.3] text-white/55">
        <b className="font-medium text-white">{lead}</b> {rest}
      </p>
      <div className="relative">{children}</div>
    </div>
  )
}

const avatarColors = ['#6b7cff', '#ff8a5c', '#b06cff', '#7ee0a3', '#ffc44d']
function Dot({ text, i, size = 30 }: { text: string; i: number; size?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full border-2 border-[#0c0d10] font-semibold text-white" style={{ width: size, height: size, fontSize: size * 0.36, background: avatarColors[i % avatarColors.length] }}>
      {text}
    </span>
  )
}

/** "Huly MetaBrain" reimagined: everything a teacher needs, around one student record. */
export function Brain() {
  return (
    <section className="relative overflow-hidden bg-paper py-[120px] text-ink-2 sm:py-[150px]">
      {/* faint light trails on the left, and colour bleeding between the cards */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {[9, 11, 13, 16].map((l, i) => (
          <div key={l} className="absolute top-0 h-[70%] w-px bg-gradient-to-b from-transparent via-[#7fd3ff] to-transparent" style={{ left: `${l}%`, opacity: 0.25 + i * 0.1 }} />
        ))}
        <div className="absolute left-[14%] top-[52%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(70,120,255,0.55),rgba(120,210,255,0.25)_40%,transparent_70%)] blur-2xl" />
        <div className="absolute right-[6%] top-[40%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,140,160,0.3),transparent_70%)] blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5">
        <Reveal className="mx-auto max-w-[1216px] lg:pl-[110px]">
          <h2 className="display text-[48px] text-ink-2 sm:text-[80px] lg:text-[96px]">Classroom Brain</h2>
          <p className="mt-5 max-w-[700px] text-[19px] leading-[1.4] text-ink-2/85">
            Every prediction, explanation and score lands in one record per student. Teachers plan, assign and follow up from one place, and the
            report for the parent meeting writes itself.
          </p>
        </Reveal>

        {/* Row 1: three cards and the calendar disc, starting under the heading */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:ml-[7%] lg:grid-cols-[1fr_1fr_0.9fr_1fr]">
          <Reveal>
            <Card lead="Assign labs." rest="Schedule any lab for a class or a batch." className="h-[340px]" glow="radial-gradient(70% 50% at 20% 100%, rgba(80,130,255,0.35), transparent)">
              <div className="mt-8 space-y-3 pl-16 pr-2">
                {[
                  ['Light & Mirrors · 10A', true],
                  ['Acids & Bases · 7B', false],
                  ['Simple Machines · 6C', false],
                ].map(([t, done], i) => (
                  <p key={t as string} className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[14px] text-white/80" style={{ opacity: 1 - i * 0.28, marginLeft: i === 1 ? -36 : 0 }}>
                    <span className={`grid h-5 w-5 place-items-center rounded border ${done ? 'border-white bg-white/10' : 'border-white/40'}`}>{done ? '✓' : ''}</span>
                    <span className={done ? 'line-through decoration-white/50' : ''}>{t as string}</span>
                  </p>
                ))}
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.06}>
            <Card lead="Plan your week." rest="Every lab on your timetable." className="h-[340px]">
              <div className="mt-8 px-8">
                <div className="rounded-lg border border-white/15 bg-[#15171c] p-4">
                  <p className="text-[15px] text-white">Sound &amp; Waves, ripple tank and sonar</p>
                  <p className="mt-1 text-[13px] text-white/50">Class 9A · 10:30 – 11:10</p>
                  <div className="mt-3 flex items-center -space-x-2">
                    {['AK', 'DS', 'MR'].map((a, i) => (
                      <Dot key={a} text={a} i={i} size={26} />
                    ))}
                    <span className="pl-4 text-[12px] text-white/50">+25</span>
                  </div>
                </div>
                <div className="ml-14 mt-2 h-16 rounded-lg border border-white/10 opacity-50" />
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative mx-auto grid aspect-square w-full max-w-[340px] place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#2a2c33,#0c0d10_70%)] shadow-[0_0_0_6px_#f6f6f6]">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] bg-[size:5px_5px] opacity-25" />
              <div className="text-center">
                <p
                  className="font-[family-name:var(--font-display)] text-[130px] font-semibold leading-none tracking-[-0.06em] xl:text-[150px]"
                  style={{ backgroundImage: 'linear-gradient(180deg,#fff 35%,#9a9ca3)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
                >
                  08
                </p>
                <p className="mt-1 text-[24px] text-white">December</p>
                <p className="mt-1 text-[12px] text-white/45">Next lab: Ionic Bonding</p>
              </div>
              <span className="absolute bottom-6 right-6 grid h-16 w-16 place-items-center rounded-full border-4 border-[#f6f6f6] bg-[#0c0d10] text-[30px] font-light text-white">+</span>
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <Card lead="Ask the coach." rest="It answers with a question, never the answer." className="h-[340px]" glow="radial-gradient(70% 50% at 70% 100%, rgba(255,120,90,0.3), transparent)">
              <div className="mt-8 space-y-3 px-6">
                <div className="ml-auto flex items-start justify-end gap-2">
                  <p className="max-w-[190px] rounded-lg bg-[#d9dade] px-3 py-2 text-[13px] text-[#111]">
                    <b className="font-medium text-[#6b7cff]">Coach</b> Which way did the needle swing?
                  </p>
                  <Dot text="AI" i={0} size={28} />
                </div>
                <div className="flex items-start gap-2">
                  <Dot text="DS" i={1} size={28} />
                  <p className="max-w-[190px] rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-[13px] text-white/80">
                    <b className="font-medium text-[#ff8a5c]">Diya</b> Left, so current flows the other way?
                  </p>
                </div>
                <p className="rounded-full border border-white/15 px-4 py-2.5 text-[13px] text-white/40">Ask the coach…</p>
              </div>
            </Card>
          </Reveal>
        </div>

        {/* Row 2: the first card reaches further left, the middle one is wide */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mr-[3%] lg:grid-cols-[0.95fr_1.85fr_1.5fr]">
          <Reveal>
            <Card lead="Lab journal." rest="Every prediction and revision, saved as they think." className="h-[340px]" glow="radial-gradient(80% 60% at 100% 0%, rgba(80,130,255,0.45), transparent)">
              <div className="mx-8 mt-6 rounded-lg border border-white/15 bg-white/[0.03] p-3">
                <p className="text-[12px] text-white/40">Entry · Concave mirror</p>
                {[
                  ['P', 'Prediction', 'Image beyond C, inverted'],
                  ['R', 'Revision', 'Between F and C after the test'],
                  ['E', 'Explain-back', '48 s, voice'],
                ].map(([k, t, s]) => (
                  <div key={t} className="mt-3 flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-md border border-white/20 text-[13px] text-white">{k}</span>
                    <span>
                      <span className="block text-[14px] text-white">{t}</span>
                      <span className="block text-[11px] text-white/40">{s}</span>
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.06}>
            <Card lead="Speak your answer." rest="Voice explain-backs, recorded as evidence the teacher can replay." className="h-[340px]" glow="radial-gradient(60% 60% at 50% 110%, rgba(90,110,255,0.8), rgba(150,100,255,0.25) 50%, transparent 75%)">
              <div className="relative mt-4 h-[230px]">
                {[
                  ['AN', 18, 50, 54, false],
                  ['MR', 31, 82, 58, true],
                  ['KR', 66, 80, 58, true],
                  ['TJ', 79, 34, 52, false],
                  ['SV', 31, 16, 40, false],
                  ['PL', 88, 75, 40, false],
                ].map(([t, x, y, s, lit], i) => (
                  <span key={t as string} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%`, opacity: lit ? 1 : 0.55 }}>
                    <Dot text={t as string} i={i} size={s as number} />
                  </span>
                ))}
                <span className="absolute left-1/2 top-[45%] grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[#8ea0ff] bg-[#0c0d10] shadow-[0_0_40px_rgba(110,130,255,0.9),inset_0_0_30px_rgba(110,130,255,0.5)]">
                  <svg width="34" height="46" viewBox="0 0 34 46" fill="none" stroke="#fff" strokeWidth="2.6" aria-hidden="true">
                    <rect x="9" y="2" width="16" height="28" rx="8" />
                    <path d="M2 22a15 15 0 0 0 30 0M17 37v7" />
                  </svg>
                </span>
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.12}>
            <Card lead="Manage classes." rest="Classes, batches and seats, joined with a QR code." className="h-[340px]">
              <div className="relative mt-6 h-[220px]">
                <div className="absolute left-6 top-8 w-[44%] rounded-lg border border-white/10 bg-white/[0.03] p-3 opacity-50">
                  <p className="text-[14px] text-white">Class 7B</p>
                  <p className="mt-2 text-[12px] text-white/50">31 students</p>
                </div>
                <div className="absolute right-4 top-8 w-[40%] rounded-lg border border-white/10 bg-white/[0.03] p-3 opacity-50">
                  <p className="text-[14px] text-white">Batch · JEE</p>
                  <p className="mt-2 text-[12px] text-white/50">18 students</p>
                </div>
                <div className="absolute left-1/2 top-0 w-[56%] -translate-x-1/2 rounded-lg bg-[#f2f2f4] p-3 text-[#111] shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
                  <p className="flex justify-between text-[15px] font-medium">
                    Class 8B <span className="text-[#ff8a5c]">★</span>
                  </p>
                  <div className="mt-2 rounded-md border border-black/10 bg-white p-2.5">
                    <p className="text-[13px]">Science · Mrs. Iyer</p>
                    <p className="mt-1 flex items-center gap-2 text-[11px] text-black/50">
                      28 students
                      <span className="flex -space-x-1.5">
                        {['A', 'D', 'K'].map((a, i) => (
                          <Dot key={a} text={a} i={i} size={20} />
                        ))}
                      </span>
                    </p>
                  </div>
                  <ul className="mt-2 space-y-1 text-[12px] text-black/60">
                    <li>▤ Labs assigned · 6</li>
                    <li>◎ Rings closed this week · 21</li>
                    <li>⌗ Join code · QR</li>
                  </ul>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

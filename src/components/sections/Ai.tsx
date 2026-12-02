'use client'

import { motion } from 'motion/react'
import { Heading, Reveal } from '../ui'

const RULES = [
  { title: 'It never gives the answer', text: 'Guardrails written in code, not in a prompt, block the coach from leaking an answer, a formula fill-in or a multiple-choice letter.' },
  { title: 'It asks why', text: 'The coach answers a question with a better question, pointing the student back at what they just saw in the lab.' },
  { title: 'It never grades', text: 'Scores come from a deterministic rubric engine with evidence links. No AI decides a mark, so every score can be checked by a teacher.' },
  { title: 'It notices copy-paste', text: 'Pasted text, tab switching and three-second answers are flagged as evidence, so effort shows up in the report.' },
]

const CHAT = [
  { from: 'student', text: 'Just tell me if it’s an acid' },
  { from: 'coach', text: 'What colour did the red cabbage turn when you added it?' },
  { from: 'student', text: 'Pink-ish red' },
  { from: 'coach', text: 'And in the solution you already know is an acid?' },
  { from: 'student', text: 'Also red. So it’s an acid!' },
  { from: 'coach', text: 'Lock in your prediction, then check it with pH paper.' },
]

/** AI as a tool, not a crutch. */
export function Ai() {
  return (
    <section id="ai" className="relative overflow-hidden bg-ink py-[120px] sm:py-[160px]">
      <div className="pointer-events-none absolute -right-40 top-20 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(107,124,255,0.25),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-[1216px] grid-cols-1 gap-16 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Heading
            dark
            title={
              <>
                AI as a tool,
                <br />
                not a crutch
              </>
            }
            lede="Students already have chatbots that do their homework. The VORA LABS coach does the opposite: it makes them think harder, and it shows the teacher exactly how hard they thought."
          />
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
            {RULES.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <h3 className="font-[family-name:var(--font-display)] text-[20px] text-white">{r.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-white/55">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1}>
          <div className="product-window mx-auto max-w-[460px] p-5" style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 -20px 90px -20px rgba(255,140,80,0.45)' }}>
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="mono-label text-white/50">Coach · Acids &amp; Bases</span>
              <span className="flex items-center gap-1.5 text-[11px] text-[#7ee0a3]">
                <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7ee0a3]" /> Voice on
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              {CHAT.map((m, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.35 }}
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-[14px] ${m.from === 'coach' ? 'bg-white/[0.06] text-white/80' : 'ml-auto bg-[#6b7cff]/25 text-white'}`}
                >
                  {m.text}
                </motion.p>
              ))}
            </div>
            <div className="mt-5 rounded-xl border border-[#ffaa81]/30 bg-[#ffaa81]/5 p-3 text-[12px] text-[#ffd2bd]">
              <b className="font-medium">Guardrail held:</b> answer request redirected. Logged as evidence for <i>retrieval effort</i>.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

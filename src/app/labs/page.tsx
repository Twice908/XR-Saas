import type { Metadata } from 'next'
import { Cta } from '@/components/sections/Closing'
import { Nav } from '@/components/sections/Hero'
import { Labs } from '@/components/sections/Labs'
import { Stage } from '@/components/three'

export const metadata: Metadata = {
  title: 'Labs — VORA LABS',
  description: 'Every VORA LABS lab: Physics, Chemistry and Biology for Class 6 and above, in VR headsets and any web browser.',
}

export default function LabsPage() {
  return (
    <main>
      <Nav />
      <header className="relative overflow-hidden bg-ink pb-20 pt-[150px] sm:pt-[180px]">
        <div className="pointer-events-none absolute left-1/2 top-[-260px] h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(107,124,255,0.45),rgba(176,108,255,0.15)_55%,transparent)] blur-2xl" />
        <div className="relative mx-auto max-w-[1216px] px-5">
          <p className="mono-label text-white/50">The VORA LABS library</p>
          <h1 className="display gradient-title mt-5 max-w-[860px] text-[52px] sm:text-[80px]">
            Every lab, ready
            <br />
            for your class
          </h1>
          <p className="mt-6 max-w-[540px] text-[18px] leading-[1.45] text-haze/80">
            Each lab is a complete lesson with its own narration, coach and rubric. Open any of them in a Meta Quest headset or a browser, today.
          </p>
        </div>
      </header>
      <Labs />
      <Cta />
      <Stage />
    </main>
  )
}

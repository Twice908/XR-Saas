import { Ai } from '@/components/sections/Ai'
import { Audience, Cta, Pricing, Video } from '@/components/sections/Closing'
import { Hero, Nav } from '@/components/sections/Hero'
import { Brain } from '@/components/sections/Brain'
import { Labs } from '@/components/sections/Labs'
import { Together } from '@/components/sections/Together'
import { Points, Rubric } from '@/components/sections/Rubric'
import { Flow, Teaching } from '@/components/sections/Teaching'
import { Stage } from '@/components/three'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Teaching />
      <Together />
      <Brain />
      <Flow />
      <Ai />
      <Labs />
      <Rubric />
      <Points />
      <Video />
      <Audience />
      <Pricing />
      <Cta />
      <Stage />
    </main>
  )
}

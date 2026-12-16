import { Ai } from '@/components/sections/Ai'
import { Audience, Cta, Video } from '@/components/sections/Closing'
import { Hero, Nav } from '@/components/sections/Hero'
import { Dashboard } from '@/components/sections/Together'
import { Points, Rubric } from '@/components/sections/Rubric'
import { Flow, Teaching } from '@/components/sections/Teaching'
import { Problem, Solution, Teaches, What } from '@/components/sections/Pitch'
import { Stage } from '@/components/three'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <What />
      <Problem />
      <Solution />
      <Teaches />
      <Teaching />
      <Dashboard />
      <Flow />
      <Ai />
      <Rubric />
      <Points />
      <Video />
      <Audience />
      <Cta />
      <Stage />
    </main>
  )
}

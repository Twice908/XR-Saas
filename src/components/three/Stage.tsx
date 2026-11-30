'use client'

import { Environment, Float, Lightformer, PerspectiveCamera, Sparkles, View } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Beam } from './Beam'
import { LabVisual } from './models'

/** Where the pointer is, -1..1, for parallax. Shared by every view. */
const pointer = { x: 0, y: 0 }

/**
 * One WebGL canvas for the whole page. Every 3D block on the page is a drei <View>: a div that this canvas paints
 * into, so twenty models cost one context. The canvas sits above the page and ignores the mouse.
 */
export default function Stage() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setReady(true)
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  if (!ready) return null
  return (
    <Canvas
      style={{ position: 'fixed', inset: 0, zIndex: 30, pointerEvents: 'none' }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={document.body}
    >
      <View.Port />
    </Canvas>
  )
}

function StudioLights({ warm = '#ff9a5c', cool = '#6b7cff' }: { warm?: string; cool?: string }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 4, 3]} intensity={1.6} />
      <pointLight position={[-3, 1, 2]} intensity={18} color={cool} />
      <pointLight position={[3, -1, -2]} intensity={14} color={warm} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} color={cool} position={[-4, 0, 1]} scale={[2, 6, 1]} />
        <Lightformer form="rect" intensity={2} color={warm} position={[4, 0, -1]} scale={[2, 6, 1]} />
      </Environment>
    </>
  )
}

function Spin({ children, speed = 0.35, tilt = 0.12 }: { children: React.ReactNode; speed?: number; tilt?: number }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (!g.current) return
    g.current.rotation.y += dt * speed
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, tilt + pointer.y * 0.15, 0.05)
  })
  return <group ref={g}>{children}</group>
}

/** A single lab model turning slowly in its own box. */
export function ModelView({ model, className = '', size = 2.1, distance = 3.4, warm, cool }: { model: string; className?: string; size?: number; distance?: number; warm?: string; cool?: string }) {
  return (
    <View className={`view-slot ${className}`}>
      <PerspectiveCamera makeDefault position={[0, 0, distance]} fov={40} />
      <StudioLights warm={warm} cool={cool} />
      <Suspense fallback={null}>
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.6}>
          <Spin>
            <LabVisual model={model} size={size} />
          </Spin>
        </Float>
      </Suspense>
    </View>
  )
}

/** Models orbiting the beam, pushed around a little by the pointer. */
function Orbiters({ items }: { items: { model: string; position: [number, number, number]; size: number; speed: number }[] }) {
  const root = useRef<THREE.Group>(null)
  useFrame(() => {
    if (!root.current) return
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, pointer.x * 0.12, 0.04)
    root.current.position.y = THREE.MathUtils.lerp(root.current.position.y, -pointer.y * 0.15, 0.04)
  })
  return (
    <group ref={root}>
      {items.map((it) => (
        <Float key={it.model} speed={it.speed} rotationIntensity={0.6} floatIntensity={1.2} position={it.position}>
          <Spin speed={0.25 + it.speed * 0.08}>
            <LabVisual model={it.model} size={it.size} />
          </Spin>
        </Float>
      ))}
    </group>
  )
}

/** The hero: falling light, smoke, sparks and lab equipment drifting in it. */
export function HeroView({ className = '' }: { className?: string }) {
  return (
    <View className={`view-slot ${className}`}>
      <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={38} />
      <Beam x={0.62} />
      <StudioLights warm="#ff9a5c" cool="#7d8bff" />
      <pointLight position={[1.6, 3, 1]} intensity={60} color="#b8c1ff" distance={9} />
      <Sparkles count={140} scale={[5, 7, 3]} position={[1.6, 0.5, 0]} size={2.2} speed={0.35} color="#c9d0ff" opacity={0.8} />
      <Suspense fallback={null}>
        <Orbiters
          items={[
            { model: 'dna', position: [3.9, 1.3, -0.5], size: 2.2, speed: 1.2 },
            { model: 'erlenmeyer_flask', position: [0.75, -0.7, 1.6], size: 0.9, speed: 1.6 },
            { model: 'horseshoe-magnet', position: [5.0, -1.5, 0.2], size: 1.0, speed: 1.4 },
            { model: 'proc:atom', position: [2.5, 2.7, -1.6], size: 1, speed: 1.1 },
            { model: 'newtons-cradle', position: [2.5, -2.0, 1.2], size: 1.0, speed: 1.8 },
          ]}
        />
      </Suspense>
    </View>
  )
}

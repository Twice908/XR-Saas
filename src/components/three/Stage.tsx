'use client'

import { Environment, Float, Lightformer, PerspectiveCamera, View } from '@react-three/drei'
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

/** Pointer position inside the hero, as 0-1 UV with y up, for the shader. */
const heroMouse = { x: -1, y: -1 }

/** The hero: falling light, sparks and smoke. Nothing else competes with the headline. */
export function HeroView({ className = '' }: { className?: string }) {
  const track = useRef<HTMLDivElement>(null!)
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = track.current?.getBoundingClientRect()
      if (!r) return
      heroMouse.x = (e.clientX - r.left) / r.width
      heroMouse.y = 1 - (e.clientY - r.top) / r.height
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div ref={track} className={`view-slot ${className}`}>
      <View className="view-slot">
        <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={38} />
        <Beam x={0.62} mouse={heroMouse} />
      </View>
    </div>
  )
}

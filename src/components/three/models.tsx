'use client'

import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { withBase } from '@/lib/paths'

/** A lab model from /public/models, centred and scaled so its longest side is `size`. */
export function LabModel({ name, size = 2 }: { name: string; size?: number }) {
  const { scene } = useGLTF(withBase(`/models/${name}.glb`), false, true)
  const { object, scale, offset } = useMemo(() => {
    const object = scene.clone(true)
    object.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        mesh.castShadow = false
        mesh.frustumCulled = false
      }
    })
    const box = new THREE.Box3().setFromObject(object)
    const dims = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const scale = size / Math.max(dims.x, dims.y, dims.z, 1e-6)
    return { object, scale, offset: center.multiplyScalar(-1) }
  }, [scene, size])
  return (
    <group scale={scale}>
      <primitive object={object} position={offset} />
    </group>
  )
}

const glass = { color: '#9fb0ff', metalness: 0.2, roughness: 0.15, emissive: '#2a2f7a', emissiveIntensity: 0.4 }

/** Atom: a nucleus and three tilted electron shells. */
export function AtomModel() {
  const shells = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    shells.current?.children.forEach((g, i) => (g.rotation.z += dt * (0.8 + i * 0.35)))
  })
  const nucleus = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / 9)
        const theta = Math.PI * (1 + Math.sqrt(5)) * i
        return [Math.sin(phi) * Math.cos(theta) * 0.22, Math.sin(phi) * Math.sin(theta) * 0.22, Math.cos(phi) * 0.22] as [number, number, number]
      }),
    [],
  )
  return (
    <group>
      {nucleus.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color={i % 2 ? '#ff8a5c' : '#e9ecff'} roughness={0.3} metalness={0.1} />
        </mesh>
      ))}
      <group ref={shells}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[Math.PI / 2 + i * 0.9, i * 0.6, 0]}>
            <mesh>
              <torusGeometry args={[0.95, 0.008, 8, 120]} />
              <meshBasicMaterial color="#8e9bff" transparent opacity={0.6} />
            </mesh>
            <mesh position={[0.95, 0, 0]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color="#cfe0ff" emissive="#6b7cff" emissiveIntensity={2} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

/** Ionic bonding: an electron hops from sodium to chlorine and back. */
export function IonicModel() {
  const electron = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    const t = (Math.sin(clock.elapsedTime * 1.4) + 1) / 2
    if (electron.current) electron.current.position.set(-0.55 + t * 1.1, Math.sin(t * Math.PI) * 0.45, 0)
  })
  return (
    <group>
      <mesh position={[-0.6, 0, 0]}>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color="#b9a6ff" roughness={0.35} />
      </mesh>
      <mesh position={[0.65, 0, 0]}>
        <sphereGeometry args={[0.5, 48, 48]} />
        <meshStandardMaterial color="#7ee0a3" roughness={0.35} />
      </mesh>
      <mesh ref={electron}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#fff" emissive="#ffd27a" emissiveIntensity={3} />
      </mesh>
    </group>
  )
}

/** A concave mirror on a stand: three parallel laser rays reflect and meet at the focus. */
export function MirrorModel() {
  const R = 1.6
  const f = R / 2
  const rays = [-0.35, 0, 0.35].map((y) => {
    const hitZ = -Math.sqrt(R * R - y * y) + R * 0.98
    return [
      [[-0.2, y, 1.6], [-0.2, y, hitZ]],
      [[-0.2, y, hitZ], [-0.2 + (0.2 * (f - 0)) / f, 0, R * 0.98 - f]],
    ] as [number, number, number][][]
  })
  return (
    <group rotation={[0.1, -0.55, 0]} position={[0, 0.1, -0.2]}>
      <group position={[0, 0, R * 0.98]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <sphereGeometry args={[R, 64, 16, 0, Math.PI * 2, 0, 0.46]} />
          <meshPhysicalMaterial color="#e8edff" metalness={0.95} roughness={0.12} clearcoat={1} side={THREE.DoubleSide} envMapIntensity={2.5} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.17]}>
        <torusGeometry args={[0.71, 0.03, 12, 96]} />
        <meshStandardMaterial color="#2a2d36" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.1, 0.17]}>
        <cylinderGeometry args={[0.035, 0.035, 0.8]} />
        <meshStandardMaterial color="#2a2d36" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, -1.5, 0.17]}>
        <cylinderGeometry args={[0.35, 0.4, 0.06, 48]} />
        <meshStandardMaterial color="#2a2d36" metalness={0.8} roughness={0.35} />
      </mesh>
      {rays.flat().map(([a, b], i) => {
        const va = new THREE.Vector3(...a)
        const vb = new THREE.Vector3(...b)
        const mid = va.clone().add(vb).multiplyScalar(0.5)
        const len = va.distanceTo(vb)
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize())
        return (
          <mesh key={i} position={mid} quaternion={q}>
            <cylinderGeometry args={[0.012, 0.012, len, 8]} />
            <meshBasicMaterial color="#ff4d4d" toneMapped={false} />
          </mesh>
        )
      })}
      <mesh position={[0, 0, R * 0.98 - f]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#ffd0d0" toneMapped={false} />
      </mesh>
    </group>
  )
}

/** A lever on a fulcrum with a load and an effort. */
export function LeverModel() {
  const beam = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (beam.current) beam.current.rotation.z = Math.sin(clock.elapsedTime * 1.2) * 0.12
  })
  return (
    <group>
      <mesh position={[0, -0.35, 0]}>
        <coneGeometry args={[0.28, 0.5, 3]} />
        <meshStandardMaterial color="#ff8a5c" roughness={0.5} />
      </mesh>
      <group ref={beam} position={[0, -0.08, 0]}>
        <mesh>
          <boxGeometry args={[2.2, 0.06, 0.22]} />
          <meshStandardMaterial color="#c9b38a" roughness={0.6} />
        </mesh>
        <mesh position={[-0.9, 0.2, 0]}>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <meshStandardMaterial color="#6b7cff" roughness={0.4} />
        </mesh>
        <mesh position={[0.95, 0.14, 0]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#e9ecff" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}

export function GlassOrb() {
  return (
    <mesh>
      <icosahedronGeometry args={[0.8, 4]} />
      <meshStandardMaterial {...glass} />
    </mesh>
  )
}

/** Any lab's visual: a real model, or a procedural one for labs that have none. */
export function LabVisual({ model, size = 2 }: { model: string; size?: number }) {
  switch (model) {
    case 'proc:atom':
      return <AtomModel />
    case 'proc:ionic':
      return <IonicModel />
    case 'proc:mirror':
      return <MirrorModel />
    case 'proc:lever':
      return <LeverModel />
    default:
      return <LabModel name={model} size={size} />
  }
}

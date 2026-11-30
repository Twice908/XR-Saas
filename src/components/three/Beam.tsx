'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/**
 * The hero's falling light: a white-hot core, a blue halo that widens as it falls, a violet splash where it
 * lands, and slow drifting smoke. Drawn as one additive quad that fills the view.
 */
const fragment = /* glsl */ `
uniform float uTime;
uniform float uX;
uniform float uAspect;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  float x = (uv.x - uX) * uAspect;
  float y = uv.y;                     // 0 at the bottom of the hero, 1 at the top
  float land = 0.015;                 // where the beam lands: the bottom of the view, the window's top edge
  float above = smoothstep(land - 0.01, land + 0.02, y);

  float flicker = 0.92 + 0.08 * sin(uTime * 3.1) * sin(uTime * 1.7);
  float core = exp(-abs(x) / 0.0035) * above * flicker;
  float inner = exp(-abs(x) / 0.018) * above;
  float width = 0.05 + 0.55 * pow(1.0 - clamp((y - land) / (1.0 - land), 0.0, 1.0), 4.0);
  float halo = exp(-abs(x) / width) * above;

  // The splash where it lands, spreading sideways along the window's edge.
  float dy = y - land;
  float splash = exp(-abs(dy) * 22.0) * exp(-abs(x) * 1.6) * 1.3;
  float bloom = exp(-length(vec2(x * 0.9, dy * 2.2)) * 4.0);

  // Smoke: two layers of fbm drifting upward, strongest around the beam.
  vec2 q = vec2(x * 2.2, y * 1.6 - uTime * 0.035);
  float smoke = fbm(q * 2.0 + fbm(q * 1.5 + uTime * 0.02));
  smoke = smoothstep(0.35, 0.95, smoke) * exp(-abs(x) * 1.2) * smoothstep(0.0, 0.5, y + 0.1);
  float grain = hash(uv * 900.0 + uTime) * 0.06;

  vec3 white = vec3(1.0);
  vec3 blue = vec3(0.36, 0.45, 1.0);
  vec3 violet = vec3(0.62, 0.47, 1.0);
  vec3 col = core * white * 1.6
           + inner * mix(white, blue, 0.4) * 0.55
           + halo * blue * 0.38
           + splash * mix(white, violet, 0.35)
           + bloom * violet * 0.55
           + smoke * mix(blue, violet, uv.x) * 0.55 * (1.0 + grain);
  // The canvas floats over the page: dark pixels must stay see-through so the hero text shows.
  col = min(col, vec3(1.0));
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
}
`

const vertex = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

export function Beam({ x = 0.6 }: { x?: number }) {
  const size = useThree((s) => s.size)
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uX: { value: x }, uAspect: { value: 1 } }), [x])
  useFrame(({ clock }) => {
    if (!material.current) return
    material.current.uniforms.uTime.value = clock.elapsedTime
    material.current.uniforms.uAspect.value = size.width / Math.max(1, size.height)
  })
  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

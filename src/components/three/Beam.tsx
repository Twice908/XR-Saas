'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/**
 * The hero's falling light. A hair-thin white core that flares into a bell as it nears the product window,
 * soft blue and violet glow around it, sparks accelerating down the stream, a splash along the window's top
 * edge, and slow smoke across the whole hero that stays clear of the headline.
 */
const fragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uX;
uniform float uAspect;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float hash1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) { v += a * noise(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

// Width of the stream at height t (0 = where it lands, 1 = top): thin, then a smooth bell near the bottom.
float streamWidth(float t) {
  return 0.0022 + 0.006 * pow(1.0 - t, 2.0) + 0.13 * pow(1.0 - t, 12.0);
}

void main() {
  vec2 uv = vUv;
  float x = (uv.x - uX) * uAspect;
  float land = 0.004;
  float t = clamp((uv.y - land) / (1.0 - land), 0.0, 1.0);
  float above = smoothstep(land - 0.004, land + 0.012, uv.y);
  float w = streamWidth(t);

  // Core and glow: soft-edged profiles that all widen together, so the flare reads as one shape.
  float core = exp(-pow(abs(x) / w, 1.6)) * above;
  float glow = exp(-abs(x) / (w * 2.5 + 0.007)) * above;
  float halo = exp(-abs(x) / (w * 5.0 + 0.035)) * above;
  float fog = exp(-abs(x) / (0.18 + 0.3 * pow(1.0 - t, 2.0))) * above;

  // Splash along the window's edge: violet to the left, blue to the right.
  float edge = exp(-max(uv.y - land, 0.0) * 55.0) * smoothstep(-0.01, 0.002, uv.y - land + 0.002);
  float spread = exp(-abs(x) * 1.7);
  float splash = edge * spread;
  float bell = exp(-length(vec2(x * 1.1, (uv.y - land) * 3.2)) * 5.0);

  // Sparks falling down the stream, accelerating as they go, each a short vertical streak.
  float sparks = 0.0;
  for (int i = 0; i < 48; i++) {
    float fi = float(i);
    float rate = 0.18 + 0.22 * hash1(fi * 3.1);
    float phase = fract(uTime * rate + hash1(fi * 7.7));
    float yp = 1.0 - phase * phase;                       // falls faster and faster
    float tp = yp;
    float xp = (hash1(fi * 13.3) - 0.5) * 2.4 * streamWidth(tp) + (hash1(fi * 5.1) - 0.5) * 0.006;
    float py = land + yp * (1.0 - land);
    float len = 0.004 + 0.05 * phase;                    // longer streaks at speed
    vec2 d = vec2((x - xp) / 0.0016, (uv.y - py) / len);
    float s = exp(-dot(d, d)) * smoothstep(0.0, 0.15, phase) * (0.6 + 0.4 * hash1(fi));
    sparks += s;
  }

  // Smoke: large soft clouds over the whole hero, drifting slowly, kept off the headline (top-left).
  vec2 q = vec2(uv.x * uAspect * 1.3, uv.y * 1.4);
  float n = fbm(q * 1.4 + vec2(uTime * 0.012, -uTime * 0.02) + fbm(q * 0.9 - uTime * 0.01));
  float smoke = smoothstep(0.40, 0.90, n);
  float headline = smoothstep(0.62, 0.30, uv.x) * smoothstep(0.30, 0.62, uv.y);
  float nearBeam = 0.55 + 0.9 * exp(-abs(x) * 1.4);
  smoke *= (1.0 - 0.9 * headline) * nearBeam;
  // The pointer stirs the smoke a little brighter where it passes.
  vec2 m = vec2((uv.x - uMouse.x) * uAspect, uv.y - uMouse.y);
  smoke *= 1.0 + 0.8 * exp(-dot(m, m) * 18.0);

  vec3 white = vec3(1.0);
  vec3 blue = vec3(0.30, 0.42, 1.0);
  vec3 violet = vec3(0.62, 0.46, 1.0);
  vec3 side = mix(violet, blue, smoothstep(-0.25, 0.25, x));

  vec3 col = core * white * 1.7
           + glow * mix(white, blue, 0.5) * 0.6
           + halo * mix(blue, side, 0.4) * 0.32
           + fog * vec3(0.08, 0.12, 0.45) * 0.35
           + splash * mix(white, side, 0.45) * 1.5
           + bell * mix(white, side, 0.3) * 0.9
           + sparks * vec3(0.9, 0.95, 1.0) * 1.3
           + smoke * mix(vec3(0.10, 0.17, 0.65), side * 0.5, 0.3) * 0.7;

  col = min(col, vec3(1.0));
  // The canvas floats over the page: dark pixels stay see-through so the hero text shows.
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
}
`

const vertex = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

export function Beam({ x = 0.62, mouse }: { x?: number; mouse?: { x: number; y: number } }) {
  const size = useThree((s) => s.size)
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uX: { value: x }, uAspect: { value: 1 }, uMouse: { value: new THREE.Vector2(-1, -1) } }), [x])
  useFrame(({ clock }) => {
    const u = material.current?.uniforms
    if (!u) return
    u.uTime.value = clock.elapsedTime
    u.uAspect.value = size.width / Math.max(1, size.height)
    if (mouse) u.uMouse.value.lerp(new THREE.Vector2(mouse.x, mouse.y), 0.08)
  })
  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}

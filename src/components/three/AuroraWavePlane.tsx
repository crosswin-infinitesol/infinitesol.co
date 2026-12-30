'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollTelemetry } from '@/store/useSceneStore';

const waveVert = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float waveA = sin(pos.x * 0.42 + uTime * 0.65) * cos(pos.y * 0.36 + uTime * 0.5);
    float waveB = sin((pos.x + pos.y) * 0.28 - uTime * 0.9);
    float boost = 1.0 + clamp(abs(uVelocity) * 0.015, 0.0, 1.4);
    float elevation = (waveA * 0.85 + waveB * 0.45) * boost;
    pos.z += elevation;
    vElevation = elevation;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const waveFrag = /* glsl */ `
  uniform float uOpacity;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - 0.5;
    float edgeFade = smoothstep(0.5, 0.14, length(centered));
    vec3 deepViolet = vec3(0.43, 0.34, 1.0);
    vec3 glacier = vec3(0.13, 0.94, 0.85);
    vec3 coral = vec3(1.0, 0.48, 0.27);

    float h = clamp((vElevation + 1.2) / 2.4, 0.0, 1.0);
    vec3 col = mix(deepViolet, glacier, smoothstep(0.25, 0.82, h));
    col = mix(col, coral, smoothstep(0.84, 1.0, h) * 0.45);

    gl_FragColor = vec4(col, edgeFade * uOpacity * (0.28 + h * 0.72));
  }
`;

export function AuroraWavePlane({ opacityRef }: { opacityRef: React.RefObject<number> }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uOpacity: { value: 0.18 },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uVelocity.value = scrollTelemetry.velocity;
    matRef.current.uniforms.uOpacity.value = opacityRef.current ?? 0.2;
  });

  return (
    <mesh position={[0, -3.4, -2.5]} rotation={[-Math.PI / 2.25, 0, 0]}>
      <planeGeometry args={[28, 18, 64, 42]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={waveVert}
        fragmentShader={waveFrag}
        uniforms={uniforms}
        wireframe
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

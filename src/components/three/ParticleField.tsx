'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollTelemetry } from '@/store/useSceneStore';

export function ParticleField({ count = 680 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#8e7aff'),
      new THREE.Color('#22f0d8'),
      new THREE.Color('#f4f5f8'),
      new THREE.Color('#3bc9f5'),
      new THREE.Color('#ff7a45'),
    ];

    // Deterministic pseudo-random distribution so renders stay consistent
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 26;
      pos[i * 3 + 1] = (rand() - 0.5) * 18;
      pos[i * 3 + 2] = (rand() - 0.5) * 16 - 2;

      const pick = rand();
      const c =
        pick < 0.34
          ? palette[0]
          : pick < 0.64
            ? palette[1]
            : pick < 0.84
              ? palette[2]
              : pick < 0.95
                ? palette[3]
                : palette[4];

      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y += dt * 0.018 + scrollTelemetry.velocity * 0.00018;
    pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.06 + scrollTelemetry.mouseY * 0.06;
    pointsRef.current.position.y = scrollTelemetry.progress * 2.2 - 1.0;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

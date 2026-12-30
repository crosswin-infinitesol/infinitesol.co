'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function WorldSystemsBay({ position = [0, 0, -24] as [number, number, number] }) {
  const ringRef = useRef<THREE.Group>(null);
  const blocksRef = useRef<(THREE.Mesh | null)[]>([]);

  const pillars = useMemo(
    () => [
      { x: 2.2, z: -1.8, h: 2.8, w: 0.72, c: '#6e56ff' },
      { x: 3.3, z: 0.4, h: 4.1, w: 0.84, c: '#22f0d8' },
      { x: 1.5, z: 1.6, h: 1.9, w: 0.65, c: '#9d8cff' },
      { x: 4.1, z: -2.4, h: 3.2, w: 0.78, c: '#3bc9f5' },
      { x: 2.9, z: -3.8, h: 2.4, w: 0.68, c: '#ff7a45' },
      { x: -3.6, z: -2.2, h: 2.5, w: 0.72, c: '#6e56ff' },
      { x: -4.2, z: 1.1, h: 3.4, w: 0.78, c: '#22f0d8' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      ringRef.current.rotation.y += dt * 0.22;
      ringRef.current.rotation.x = Math.sin(t * 0.35) * 0.14;
    }
    blocksRef.current.forEach((m, i) => {
      if (!m) return;
      m.position.y = pillars[i].h * 0.5 - 2.1 + Math.sin(t * 0.9 + i * 0.9) * 0.16;
    });
  });

  return (
    <group position={position}>
      {/* Floor architectural blueprint ring & grid */}
      <gridHelper args={[18, 18, '#6e56ff', '#1b203a']} position={[0, -2.35, 0]} />

      {/* Interlocking modular ERP/software monolith towers */}
      {pillars.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]}>
          <mesh
            ref={(el) => {
              blocksRef.current[i] = el;
            }}
            position={[0, p.h * 0.5 - 2.1, 0]}
          >
            <boxGeometry args={[p.w, p.h, p.w]} />
            <meshPhysicalMaterial
              color="#101326"
              metalness={0.82}
              roughness={0.18}
              clearcoat={1}
              emissive={p.c}
              emissiveIntensity={0.28}
            />
          </mesh>
          {/* Glowing vertical data edge rail */}
          <mesh position={[0, p.h * 0.5 - 2.1, 0]}>
            <boxGeometry args={[p.w + 0.05, p.h + 0.05, p.w + 0.05]} />
            <meshBasicMaterial
              color={p.c}
              wireframe
              transparent
              opacity={0.42}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}

      {/* Central orbiting workflow connector rings right-side */}
      <group ref={ringRef} position={[2.6, 0.75, -0.8]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.1, 0.025, 14, 96]} />
          <meshBasicMaterial
            color="#22f0d8"
            transparent
            opacity={0.62}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh rotation={[0.5, 0.8, 0]}>
          <torusGeometry args={[1.45, 0.02, 12, 84]} />
          <meshBasicMaterial
            color="#6e56ff"
            transparent
            opacity={0.68}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.55, 0]} />
          <meshPhysicalMaterial
            color="#151735"
            metalness={0.9}
            roughness={0.12}
            clearcoat={1}
            iridescence={1}
            emissive="#6e56ff"
            emissiveIntensity={0.55}
          />
        </mesh>
      </group>
    </group>
  );
}

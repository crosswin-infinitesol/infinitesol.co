'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function PortalGate({
  position,
  colorA = '#6e56ff',
  colorB = '#22f0d8',
  radius = 4.6,
  speed = 0.25,
}: {
  position: [number, number, number];
  colorA?: string;
  colorB?: string;
  radius?: number;
  speed?: number;
}) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) outerRef.current.rotation.z += dt * speed;
    if (innerRef.current) innerRef.current.rotation.z -= dt * speed * 1.6;
  });

  return (
    <group position={position}>
      {/* Main architectural halo */}
      <mesh ref={outerRef}>
        <torusGeometry args={[radius, 0.045, 16, 6]} />
        <meshBasicMaterial
          color={colorA}
          transparent
          opacity={0.72}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Inner counter-rotating smooth ring */}
      <mesh ref={innerRef}>
        <torusGeometry args={[radius * 0.84, 0.022, 12, 96]} />
        <meshBasicMaterial
          color={colorB}
          transparent
          opacity={0.62}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Soft radial edge shimmer */}
      <mesh>
        <torusGeometry args={[radius * 1.06, 0.012, 8, 96]} />
        <meshBasicMaterial
          color={colorB}
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

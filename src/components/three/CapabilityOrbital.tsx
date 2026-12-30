'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';

const MODULE_COLORS = ['#6e56ff', '#9d8cff', '#22f0d8', '#3bc9f5', '#ff7a45', '#c084fc'];

export function CapabilityOrbital({
  groupRef,
}: {
  groupRef: React.RefObject<THREE.Group | null>;
}) {
  const hoveredCapability = useSceneStore((s) => s.hoveredCapability);
  const meshRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    meshRefs.current.forEach((node, i) => {
      if (!node) return;
      const isHovered = hoveredCapability === i;
      const baseAngle = (i / 6) * Math.PI * 2 + t * 0.12;
      const radius = isHovered ? 2.55 : 3.2;
      const targetX = Math.cos(baseAngle) * radius;
      const targetY = Math.sin(baseAngle) * (isHovered ? 1.5 : 1.75) + Math.sin(t * 1.1 + i) * 0.18;
      const targetZ = Math.sin(baseAngle * 2) * 0.75 + (isHovered ? 0.9 : 0);

      node.position.x = THREE.MathUtils.lerp(node.position.x, targetX, dt * 4);
      node.position.y = THREE.MathUtils.lerp(node.position.y, targetY, dt * 4);
      node.position.z = THREE.MathUtils.lerp(node.position.z, targetZ, dt * 4);

      const spinSpeed = isHovered ? 1.9 : 0.45;
      node.rotation.x += dt * spinSpeed * 0.6;
      node.rotation.y += dt * spinSpeed;

      const targetScale = isHovered ? 1.55 : 1.0;
      node.scale.setScalar(THREE.MathUtils.lerp(node.scale.x, targetScale, dt * 5));
    });
  });

  return (
    <group ref={groupRef} scale={0.01} visible={false}>
      {MODULE_COLORS.map((color, i) => (
        <group
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
        >
          {/* Solid iridescent crystal core */}
          <mesh>
            {i % 3 === 0 ? (
              <octahedronGeometry args={[0.38, 0]} />
            ) : i % 3 === 1 ? (
              <icosahedronGeometry args={[0.36, 0]} />
            ) : (
              <dodecahedronGeometry args={[0.35, 0]} />
            )}
            <meshPhysicalMaterial
              color="#14162c"
              metalness={0.85}
              roughness={0.18}
              clearcoat={1}
              emissive={color}
              emissiveIntensity={hoveredCapability === i ? 1.35 : 0.45}
            />
          </mesh>
          {/* Outer glowing wireframe halo */}
          <mesh scale={1.38}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshBasicMaterial
              color={color}
              wireframe
              transparent
              opacity={hoveredCapability === i ? 0.95 : 0.38}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

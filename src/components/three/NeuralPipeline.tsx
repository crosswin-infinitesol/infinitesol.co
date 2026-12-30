'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollTelemetry } from '@/store/useSceneStore';

export function NeuralPipeline({
  groupRef,
}: {
  groupRef: React.RefObject<THREE.Group | null>;
}) {
  const packetsRef = useRef<(THREE.Mesh | null)[]>([]);
  const nodesRef = useRef<(THREE.Mesh | null)[]>([]);

  const { curve, tubeGeo, nodePositions } = useMemo(() => {
    const positions = [
      new THREE.Vector3(-2.6, 2.2, 0.2),
      new THREE.Vector3(-1.3, 1.3, -0.6),
      new THREE.Vector3(0.1, 0.45, 0.5),
      new THREE.Vector3(-0.9, -0.45, -0.5),
      new THREE.Vector3(0.85, -1.35, 0.35),
      new THREE.Vector3(2.4, -2.15, -0.2),
    ];
    const c = new THREE.CatmullRomCurve3(positions);
    const tube = new THREE.TubeGeometry(c, 120, 0.025, 10, false);
    return { curve: c, tubeGeo: tube, nodePositions: positions };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Highlight sequential nodes across AI section (~0.56 to 0.74 scroll)
    const localProgress = THREE.MathUtils.clamp((scrollTelemetry.progress - 0.55) / 0.18, 0, 1);

    packetsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const u = (t * 0.22 + idx * 0.25) % 1;
      const pos = curve.getPointAt(u);
      mesh.position.copy(pos);
    });

    nodesRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const threshold = idx / 5;
      const active = localProgress >= threshold - 0.06;
      const pulse = active ? 1.28 + Math.sin(t * 3.5 + idx) * 0.18 : 0.85;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <group ref={groupRef} scale={0.01} visible={false}>
      {/* Spine conduit */}
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial
          color="#6e56ff"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 6 Neural stage nodes */}
      {nodePositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh
            ref={(el) => {
              nodesRef.current[idx] = el;
            }}
          >
            <icosahedronGeometry args={[0.2, 1]} />
            <meshPhysicalMaterial
              color="#151735"
              metalness={0.8}
              roughness={0.18}
              emissive={idx % 2 === 0 ? '#22f0d8' : '#6e56ff'}
              emissiveIntensity={1.15}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.3 * idx, 0]}>
            <torusGeometry args={[0.38, 0.012, 8, 48]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? '#22f0d8' : '#9d8cff'}
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}

      {/* Traveling light packets */}
      {[0, 1, 2, 3].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetsRef.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.085, 12, 12]} />
          <meshBasicMaterial
            color={idx % 2 === 0 ? '#22f0d8' : '#ff7a45'}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

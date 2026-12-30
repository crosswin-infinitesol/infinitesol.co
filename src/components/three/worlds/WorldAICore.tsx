'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function WorldAICore({ position = [0, 0, -96] as [number, number, number] }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { helixA, helixB, tubeA, tubeB, stageNodes } = useMemo(() => {
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      const angle = t * Math.PI * 4.5;
      const r = 3.2 - Math.sin(t * Math.PI) * 0.8;
      const z = (t - 0.5) * 14;
      ptsA.push(new THREE.Vector3(Math.cos(angle) * r + 1.1, Math.sin(angle) * r, z));
      ptsB.push(new THREE.Vector3(Math.cos(angle + Math.PI) * r + 1.1, Math.sin(angle + Math.PI) * r, z));
    }
    const cA = new THREE.CatmullRomCurve3(ptsA);
    const cB = new THREE.CatmullRomCurve3(ptsB);
    const nodes = [0.12, 0.27, 0.42, 0.58, 0.73, 0.88].map((u) => cA.getPointAt(u));
    return {
      helixA: cA,
      helixB: cB,
      tubeA: new THREE.TubeGeometry(cA, 120, 0.025, 8, false),
      tubeB: new THREE.TubeGeometry(cB, 120, 0.025, 8, false),
      stageNodes: nodes,
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.55;
      coreRef.current.rotation.x += dt * 0.28;
      coreRef.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.08);
    }
    if (shellRef.current) {
      shellRef.current.rotation.y -= dt * 0.3;
      shellRef.current.rotation.z += dt * 0.18;
    }
    packetRefs.current.forEach((m, idx) => {
      if (!m) return;
      const curve = idx % 2 === 0 ? helixA : helixB;
      const u = (t * 0.28 + idx * 0.17) % 1;
      m.position.copy(curve.getPointAt(u));
    });
  });

  return (
    <group position={position}>
      {/* Twin helical neural pathways enveloping the tunnel */}
      <mesh geometry={tubeA}>
        <meshBasicMaterial
          color="#6e56ff"
          transparent
          opacity={0.58}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh geometry={tubeB}>
        <meshBasicMaterial
          color="#22f0d8"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 6 sequential AI stage nodes */}
      {stageNodes.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh>
            <icosahedronGeometry args={[0.26, 1]} />
            <meshPhysicalMaterial
              color="#14162f"
              metalness={0.85}
              roughness={0.14}
              emissive={i % 3 === 0 ? '#6e56ff' : i % 3 === 1 ? '#22f0d8' : '#ff7a45'}
              emissiveIntensity={1.25}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, i * 0.4, 0]}>
            <torusGeometry args={[0.45, 0.012, 8, 48]} />
            <meshBasicMaterial
              color="#ff7a45"
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}

      {/* Central pulsing AI crystalline brain core */}
      <group position={[1.9, 0.15, -1.8]}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshPhysicalMaterial
            color="#1a1842"
            metalness={0.88}
            roughness={0.12}
            clearcoat={1}
            iridescence={1}
            emissive="#6e56ff"
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.48, 2]} />
          <meshBasicMaterial
            color="#22f0d8"
            wireframe
            transparent
            opacity={0.42}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* High-speed traveling light packets */}
      {[0, 1, 2, 3, 4, 5].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshBasicMaterial
            color={idx % 3 === 0 ? '#22f0d8' : idx % 3 === 1 ? '#ff7a45' : '#9d8cff'}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function latLonToVec3(lat: number, lon: number, radius: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export function WorldGlobalHub({ position = [0, 0, -120] as [number, number, number] }) {
  const globeGroupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const { dubaiPos, coimbatorePos, arcGeo, arcCurve } = useMemo(() => {
    const r = 2.65;
    const dubai = latLonToVec3(25.2, 55.27, r);
    const coimbatore = latLonToVec3(11.0168, 76.9558, r);
    const mid = dubai.clone().add(coimbatore).multiplyScalar(0.5).normalize().multiplyScalar(r * 1.48);
    const curve = new THREE.QuadraticBezierCurve3(dubai, mid, coimbatore);
    const geo = new THREE.TubeGeometry(curve, 64, 0.035, 8, false);
    return { dubaiPos: dubai, coimbatorePos: coimbatore, arcGeo: geo, arcCurve: curve };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (globeGroupRef.current) {
      // Gently oscillate centered facing India ↔ UAE hemisphere
      globeGroupRef.current.rotation.y = -2.15 + Math.sin(t * 0.25) * 0.28;
      globeGroupRef.current.rotation.x = 0.25 + Math.cos(t * 0.2) * 0.06;
    }
    if (pulseRef.current) {
      const u = (t * 0.55) % 1;
      pulseRef.current.position.copy(arcCurve.getPointAt(u));
    }
    void dt;
  });

  return (
    <group position={position}>
      <group ref={globeGroupRef} position={[0, -0.35, -2.5]}>
        {/* Dark sapphire globe core */}
        <mesh>
          <sphereGeometry args={[2.58, 40, 40]} />
          <meshPhysicalMaterial
            color="#0b0f26"
            metalness={0.78}
            roughness={0.28}
            clearcoat={1}
            emissive="#18124a"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Holographic geodesic wireframe */}
        <mesh>
          <icosahedronGeometry args={[2.66, 3]} />
          <meshBasicMaterial
            color="#6e56ff"
            wireframe
            transparent
            opacity={0.34}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Glowing Dubai ↔ Coimbatore flight arc */}
        <mesh geometry={arcGeo}>
          <meshBasicMaterial
            color="#22f0d8"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Traveling ping between Dubai & Coimbatore */}
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshBasicMaterial color="#ff7a45" blending={THREE.AdditiveBlending} />
        </mesh>

        {/* Dubai Beacon */}
        <mesh position={dubaiPos}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color="#22f0d8" blending={THREE.AdditiveBlending} />
        </mesh>
        {/* Coimbatore Beacon */}
        <mesh position={coimbatorePos}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color="#ff7a45" blending={THREE.AdditiveBlending} />
        </mesh>
      </group>

      {/* Surrounding orbital rings */}
      <mesh position={[0, -0.35, -2.5]} rotation={[1.28, 0.25, 0]}>
        <torusGeometry args={[3.9, 0.018, 12, 120]} />
        <meshBasicMaterial
          color="#22f0d8"
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[0, -0.35, -2.5]} rotation={[0.52, -0.45, 0]}>
        <torusGeometry args={[4.4, 0.012, 12, 120]} />
        <meshBasicMaterial
          color="#6e56ff"
          transparent
          opacity={0.38}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const filamentVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const filamentFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec2 vUv;

  void main() {
    float wave1 = sin((vUv.x * 12.56637) - uTime * 1.8);
    float pulse1 = smoothstep(0.25, 0.98, wave1);
    float wave2 = sin((vUv.x * 25.13274) + uTime * 2.9);
    float pulse2 = smoothstep(0.65, 1.0, wave2) * 0.65;

    vec3 col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(vUv.x * 6.28318 - uTime * 0.6));
    col = mix(col, uColorC, pulse2);

    float alpha = (0.38 + pulse1 * 0.62) * uEnergy;
    gl_FragColor = vec4(col * (1.2 + pulse1 * 1.4), alpha);
  }
`;

/**
 * Procedural 3D InfiniteSol Knot inspired directly by the brand's
 * sweeping upper-left loop + angled geometric return arcs (`favicon.png`).
 */
export function InfiniteSolKnot({
  groupRef,
  ringOuterRef,
  ringInnerRef,
  energy = 1,
}: {
  groupRef: React.RefObject<THREE.Group | null>;
  ringOuterRef: React.RefObject<THREE.Mesh | null>;
  ringInnerRef: React.RefObject<THREE.Mesh | null>;
  energy?: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const beadGroupRef = useRef<THREE.Group>(null);

  const { outerGeo, innerGeo, filamentGeo, ringBeads } = useMemo(() => {
    // Closed sculptural curve echoing the InfiniteSol infinity-knot silhouette
    const pts = [
      new THREE.Vector3(-0.08, -0.02, 0.16), // center crossing front
      new THREE.Vector3(-0.55, 0.28, 0.34),  // rising into upper-left arc
      new THREE.Vector3(-1.12, 0.88, 0.26),
      new THREE.Vector3(-0.98, 1.42, -0.08),
      new THREE.Vector3(-0.34, 1.46, -0.32),
      new THREE.Vector3(0.14, 0.92, -0.22),
      new THREE.Vector3(0.06, 0.18, -0.14),  // center crossing back
      new THREE.Vector3(-0.32, -0.58, 0.18), // bottom triangle loop
      new THREE.Vector3(-0.92, -1.26, 0.28),
      new THREE.Vector3(-1.42, -0.62, 0.05),
      new THREE.Vector3(-0.96, -0.12, -0.18),
      new THREE.Vector3(-0.18, -0.18, -0.26),
      new THREE.Vector3(0.72, -0.16, -0.12), // extending into right triangle
      new THREE.Vector3(1.48, -0.12, 0.18),
      new THREE.Vector3(0.92, 0.68, 0.34),
      new THREE.Vector3(0.46, 0.56, 0.22),
    ];

    const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.45);
    const outer = new THREE.TubeGeometry(curve, 220, 0.155, 28, true);
    const inner = new THREE.TubeGeometry(curve, 180, 0.048, 12, true);
    const filament = new THREE.TubeGeometry(curve, 220, 0.185, 16, true);

    const beads: [number, number, number][] = [
      [2.35, 0, 0],
      [-2.35, 0, 0],
      [0, 2.35, 0],
      [0, -2.35, 0],
    ];

    return { outerGeo: outer, innerGeo: inner, filamentGeo: filament, ringBeads: beads };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: energy },
      uColorA: { value: new THREE.Color('#6e56ff') },
      uColorB: { value: new THREE.Color('#22f0d8') },
      uColorC: { value: new THREE.Color('#ff7a45') },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uEnergy.value = energy;
    }
    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += dt * 0.16;
      ringOuterRef.current.rotation.x = 1.15 + Math.sin(t * 0.35) * 0.08;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= dt * 0.24;
      ringInnerRef.current.rotation.y = 0.65 + Math.cos(t * 0.4) * 0.12;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.1) * 0.12;
      coreRef.current.scale.setScalar(pulse);
    }
    if (beadGroupRef.current) {
      beadGroupRef.current.rotation.z += dt * 0.16;
      beadGroupRef.current.rotation.x = 1.15 + Math.sin(t * 0.35) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main liquid-chrome iridescent InfiniteSol ribbon */}
      <mesh geometry={outerGeo} castShadow={false} receiveShadow={false}>
        <meshPhysicalMaterial
          color="#171936"
          metalness={0.86}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.07}
          iridescence={1}
          iridescenceIOR={1.9}
          iridescenceThicknessRange={[180, 620]}
          emissive="#251660"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Luminous energy filament wrapped tightly around the ribbon */}
      <mesh geometry={filamentGeo}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={filamentVertexShader}
          fragmentShader={filamentFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          wireframe
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Bright core wire inside the knot */}
      <mesh geometry={innerGeo}>
        <meshBasicMaterial
          color="#22f0d8"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Glowing core singularity */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.24, 2]} />
        <meshBasicMaterial
          color="#8e7aff"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.52, 24, 24]} />
        <meshBasicMaterial
          color="#6e56ff"
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer precision gimbal ring */}
      <mesh ref={ringOuterRef} rotation={[1.15, 0.25, 0]}>
        <torusGeometry args={[2.35, 0.014, 16, 140]} />
        <meshBasicMaterial
          color="#6e56ff"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbiting anchor beads along outer ring */}
      <group ref={beadGroupRef} rotation={[1.15, 0.25, 0]}>
        {ringBeads.map((pos, i) => (
          <mesh key={i} position={pos}>
            <octahedronGeometry args={[0.075, 0]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? '#22f0d8' : '#ff7a45'}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>

      {/* Inner dashed-feel tilted orbital ring */}
      <mesh ref={ringInnerRef} rotation={[0.45, 0.65, 0.2]}>
        <torusGeometry args={[1.88, 0.008, 12, 120]} />
        <meshBasicMaterial
          color="#22f0d8"
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

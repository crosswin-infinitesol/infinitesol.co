'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  RoundedBox,
} from '@react-three/drei';
import * as THREE from 'three';
import { mapFlightProgress } from '@/data/worlds';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';

/* Shared photorealistic studio materials (ZERO wireframes, ZERO drawn lines) */
function useStudioMaterials() {
  return useMemo(() => {
    const porcelain = new THREE.MeshPhysicalMaterial({
      color: '#f7f9fc',
      metalness: 0.04,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.4,
    });
    const ceramicSlate = new THREE.MeshPhysicalMaterial({
      color: '#dfe6f0',
      metalness: 0.18,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5,
    });
    const liquidChrome = new THREE.MeshPhysicalMaterial({
      color: '#f4f7fb',
      metalness: 1,
      roughness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      iridescence: 0.65,
      iridescenceIOR: 1.5,
      envMapIntensity: 1.9,
    });
    const cyanGlass = new THREE.MeshPhysicalMaterial({
      color: '#38bdf8',
      metalness: 0.25,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      iridescence: 1,
      iridescenceIOR: 1.65,
      emissive: '#0284c7',
      emissiveIntensity: 0.35,
      envMapIntensity: 1.8,
    });
    const cobaltCore = new THREE.MeshPhysicalMaterial({
      color: '#0b66e4',
      metalness: 0.6,
      roughness: 0.1,
      clearcoat: 1,
      emissive: '#0093d5',
      emissiveIntensity: 0.55,
      envMapIntensity: 1.6,
    });
    return { porcelain, ceramicSlate, liquidChrome, cyanGlass, cobaltCore };
  }, []);
}

/** 01 · Monumental Oblivion-style Alien Quantum Core */
function ArtifactQuantumCore({
  mats,
  position,
}: {
  mats: ReturnType<typeof useStudioMaterials>;
  position: [number, number, number];
}) {
  const outerRing = useRef<THREE.Group>(null);
  const midRing = useRef<THREE.Group>(null);
  const innerRing = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (outerRing.current) {
      outerRing.current.rotation.y += dt * 0.22;
      outerRing.current.rotation.z = Math.sin(t * 0.4) * 0.14;
    }
    if (midRing.current) {
      midRing.current.rotation.x += dt * 0.32;
      midRing.current.rotation.y -= dt * 0.18;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= dt * 0.44;
      innerRing.current.rotation.x = Math.cos(t * 0.5) * 0.25;
    }
    if (core.current) {
      core.current.rotation.y += dt * 0.28;
    }
  });

  return (
    <group position={position}>
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.3}>
        {/* Outer sculpted porcelain stabilizer ring */}
        <group ref={outerRing}>
          <mesh material={mats.porcelain}>
            <torusGeometry args={[2.15, 0.24, 36, 120]} />
          </mesh>
          {/* Polished chrome accent nodes embedded around ring */}
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 2.15, Math.sin(a) * 2.15, 0]}
                material={mats.cyanGlass}
              >
                <sphereGeometry args={[0.17, 24, 24]} />
              </mesh>
            );
          })}
        </group>

        {/* Mid liquid-chrome gimbal shell */}
        <group ref={midRing} rotation={[0.55, 0.4, 0]}>
          <mesh material={mats.liquidChrome}>
            <torusGeometry args={[1.56, 0.13, 32, 100]} />
          </mesh>
        </group>

        {/* Inner cobalt optical collar */}
        <group ref={innerRing} rotation={[1.1, -0.35, 0.2]}>
          <mesh material={mats.cobaltCore}>
            <torusGeometry args={[1.1, 0.085, 28, 90]} />
          </mesh>
        </group>

        {/* Central morphing alien liquid-chrome ferrofluid core */}
        <mesh ref={core}>
          <sphereGeometry args={[0.78, 64, 64]} />
          <MeshDistortMaterial
            color="#e8f1fb"
            metalness={1}
            roughness={0.06}
            clearcoat={1}
            distort={0.28}
            speed={2.1}
            envMapIntensity={2.0}
          />
        </mesh>

        {/* Delicate floating porcelain blades */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, a, 0.2]}>
              <RoundedBox
                args={[0.14, 0.85, 0.42]}
                radius={0.05}
                smoothness={4}
                position={[2.68, Math.sin(i * 1.3) * 0.2, 0]}
                material={i % 2 === 0 ? mats.ceramicSlate : mats.porcelain}
              />
            </group>
          );
        })}
      </Float>
    </group>
  );
}

/** 02 · Sculpted White Ceramic Alien Server Monolith */
function ArtifactMainframe({
  mats,
  position,
}: {
  mats: ReturnType<typeof useStudioMaterials>;
  position: [number, number, number];
}) {
  const stackRef = useRef<THREE.Group>(null);
  const slabs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (stackRef.current) stackRef.current.rotation.y += dt * 0.14;
    slabs.current.forEach((g, i) => {
      if (!g) return;
      g.rotation.y = Math.sin(t * 0.55 + i * 0.65) * 0.18;
      g.position.y = (i - 2.5) * 0.62 + Math.sin(t * 0.9 + i * 0.5) * 0.04;
    });
  });

  return (
    <group position={position} ref={stackRef}>
      {/* Central glowing sapphire coolant spine */}
      <mesh material={mats.cobaltCore}>
        <cylinderGeometry args={[0.24, 0.24, 4.1, 36]} />
      </mesh>
      {/* 6 interlocking curved ceramic compute blades */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <group
          key={i}
          ref={(el) => {
            slabs.current[i] = el;
          }}
          position={[0, (i - 2.5) * 0.62, 0]}
        >
          <RoundedBox
            args={[2.35 - (i % 2) * 0.35, 0.34, 1.55]}
            radius={0.11}
            smoothness={4}
            material={i % 2 === 0 ? mats.porcelain : mats.ceramicSlate}
          />
          <RoundedBox
            args={[2.42 - (i % 2) * 0.35, 0.07, 1.62]}
            radius={0.03}
            smoothness={3}
            position={[0, 0, 0]}
            material={i % 3 === 0 ? mats.cyanGlass : mats.liquidChrome}
          />
        </group>
      ))}
      {/* Hovering chrome collar rings */}
      <mesh position={[0, 2.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.liquidChrome}>
        <torusGeometry args={[1.1, 0.055, 24, 80]} />
      </mesh>
      <mesh position={[0, -2.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.liquidChrome}>
        <torusGeometry args={[1.35, 0.065, 24, 80]} />
      </mesh>
    </group>
  );
}

/** 03 · Futuristic Alien Floating Console Blade & Chrome Orb */
function ArtifactConsoleBlade({
  mats,
  position,
}: {
  mats: ReturnType<typeof useStudioMaterials>;
  position: [number, number, number];
}) {
  const groupRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = 0.28 + Math.sin(t * 0.42) * 0.14;
      groupRef.current.rotation.x = Math.cos(t * 0.35) * 0.06;
    }
    if (orbRef.current) {
      orbRef.current.position.y = Math.sin(t * 1.1) * 0.18 + 0.35;
      orbRef.current.rotation.y += dt * 0.45;
    }
  });

  return (
    <group position={position}>
      <Float speed={1.5} floatIntensity={0.25} rotationIntensity={0.05}>
        <group ref={groupRef}>
          {/* Sculpted tilted porcelain deck base */}
          <RoundedBox
            args={[3.5, 0.22, 1.9]}
            radius={0.1}
            smoothness={4}
            position={[0, -0.95, 0]}
            rotation={[0.08, 0, 0]}
            material={mats.porcelain}
          />
          {/* Curved floating glossy optical glass display blade */}
          <RoundedBox
            args={[3.35, 1.95, 0.12]}
            radius={0.08}
            smoothness={4}
            position={[0, 0.32, -0.35]}
            rotation={[-0.08, 0, 0]}
            material={mats.cyanGlass}
          />
          <RoundedBox
            args={[3.5, 2.1, 0.06]}
            radius={0.09}
            smoothness={4}
            position={[0, 0.32, -0.44]}
            rotation={[-0.08, 0, 0]}
            material={mats.liquidChrome}
          />
          {/* Companion floating pocket monolith orb */}
          <mesh ref={orbRef} position={[2.25, 0.35, 0.55]} material={mats.liquidChrome}>
            <sphereGeometry args={[0.52, 48, 48]} />
          </mesh>
          <mesh position={[2.25, 0.35, 0.55]} rotation={[1.15, 0.35, 0]} material={mats.cobaltCore}>
            <torusGeometry args={[0.76, 0.04, 24, 72]} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

/** 04 · Alien Multi-Node Quantum Capsule Matrix */
function ArtifactMatrix({
  mats,
  position,
}: {
  mats: ReturnType<typeof useStudioMaterials>;
  position: [number, number, number];
}) {
  const cluster = useRef<THREE.Group>(null);
  const capsules = useRef<(THREE.Group | null)[]>([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (cluster.current) cluster.current.rotation.y += dt * 0.18;
    capsules.current.forEach((c, i) => {
      if (!c) return;
      c.position.y = Math.sin(t * 0.85 + i * 1.1) * 0.45;
      c.rotation.z = Math.cos(t * 0.6 + i) * 0.15;
    });
  });

  return (
    <group position={position} ref={cluster}>
      {/* Central mirror-chrome hub */}
      <mesh material={mats.liquidChrome}>
        <icosahedronGeometry args={[0.92, 4]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.cobaltCore}>
        <torusGeometry args={[2.15, 0.055, 24, 96]} />
      </mesh>
      {/* 6 smooth sculpted porcelain & cyan-glass alien data pods */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <group
            key={i}
            ref={(el) => {
              capsules.current[i] = el;
            }}
            position={[Math.cos(a) * 2.15, 0, Math.sin(a) * 2.15]}
          >
            <mesh material={i % 2 === 0 ? mats.porcelain : mats.ceramicSlate}>
              <capsuleGeometry args={[0.32, 0.56, 20, 32]} />
            </mesh>
            <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.cyanGlass}>
              <torusGeometry args={[0.34, 0.045, 20, 48]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** 05 · Alien Neural Bio-Processor (Organic Morphing Ferrofluid Sphere) */
function ArtifactNeuralCore({
  mats,
  position,
}: {
  mats: ReturnType<typeof useStudioMaterials>;
  position: [number, number, number];
}) {
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ringA.current) {
      ringA.current.rotation.x += dt * 0.35;
      ringA.current.rotation.y += dt * 0.22;
    }
    if (ringB.current) {
      ringB.current.rotation.z -= dt * 0.4;
      ringB.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.45;
    }
  });

  return (
    <group position={position}>
      <Float speed={1.9} floatIntensity={0.28}>
        {/* Liquid iridescent alien brain core */}
        <mesh>
          <sphereGeometry args={[1.25, 96, 96]} />
          <MeshDistortMaterial
            color="#d6ecff"
            metalness={0.92}
            roughness={0.07}
            clearcoat={1}
            iridescence={1}
            iridescenceIOR={1.8}
            distort={0.42}
            speed={2.4}
            envMapIntensity={2.1}
          />
        </mesh>
        {/* Solid ceramic halo shell */}
        <mesh ref={ringA} material={mats.porcelain}>
          <torusGeometry args={[1.95, 0.14, 32, 100]} />
        </mesh>
        {/* Precision glowing cobalt/cyan inner ring */}
        <mesh ref={ringB} material={mats.cobaltCore}>
          <torusGeometry args={[1.65, 0.065, 24, 96]} />
        </mesh>
        {/* 4 satellite chrome nodes */}
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 2.45, Math.sin(a * 2) * 0.55, Math.sin(a) * 2.45]}
              material={i % 2 === 0 ? mats.cyanGlass : mats.liquidChrome}
            >
              <sphereGeometry args={[0.24, 28, 28]} />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
}

/** 06 · Sculpted Pearl & Chrome Planetary Telemetry Holosphere */
function ArtifactHolosphere({
  mats,
  position,
}: {
  mats: ReturnType<typeof useStudioMaterials>;
  position: [number, number, number];
}) {
  const globeRef = useRef<THREE.Group>(null);
  const arcCurve = useMemo(() => {
    const a = new THREE.Vector3(-0.9, 0.55, 1.3);
    const b = new THREE.Vector3(1.05, 0.25, 1.15);
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(2.45);
    return new THREE.QuadraticBezierCurve3(a, mid, b);
  }, []);
  const arcGeo = useMemo(() => new THREE.TubeGeometry(arcCurve, 64, 0.055, 16, false), [arcCurve]);
  const pulse = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (globeRef.current) globeRef.current.rotation.y += dt * 0.16;
    if (pulse.current) {
      const u = (state.clock.elapsedTime * 0.55) % 1;
      pulse.current.position.copy(arcCurve.getPointAt(u));
    }
  });

  return (
    <group position={position}>
      <group ref={globeRef}>
        <mesh material={mats.porcelain}>
          <sphereGeometry args={[1.65, 64, 64]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.liquidChrome}>
          <torusGeometry args={[2.15, 0.09, 28, 120]} />
        </mesh>
        <mesh rotation={[0.45, 0.7, 0]} material={mats.cyanGlass}>
          <torusGeometry args={[2.45, 0.045, 24, 120]} />
        </mesh>
        {/* Solid glowing Dubai ↔ Coimbatore orbital arc */}
        <mesh geometry={arcGeo} material={mats.cobaltCore} />
        <mesh ref={pulse} material={mats.cyanGlass}>
          <sphereGeometry args={[0.13, 20, 20]} />
        </mesh>
      </group>
    </group>
  );
}

function AlienWorldRig({ isMobile }: { isMobile: boolean }) {
  const mats = useStudioMaterials();
  const { camera } = useThree();

  const { camCurve, lookCurve } = useMemo(() => {
    const camPts = [
      new THREE.Vector3(-0.6, 0.55, 8.2),    // 01 Quantum Core
      new THREE.Vector3(0.0, 0.6, -12.0),
      new THREE.Vector3(-1.35, 0.5, -17.5),  // 02 Mainframe
      new THREE.Vector3(0.0, 0.5, -36.0),
      new THREE.Vector3(1.5, 0.6, -41.5),    // 03 Console Blade
      new THREE.Vector3(0.0, 0.55, -60.0),
      new THREE.Vector3(-1.1, 0.55, -65.5),  // 04 Data Capsule Matrix
      new THREE.Vector3(0.0, 0.5, -84.0),
      new THREE.Vector3(-1.2, 0.45, -89.8),  // 05 Neural Bio-Processor
      new THREE.Vector3(0.0, 0.45, -108.0),
      new THREE.Vector3(0.0, 0.75, -112.5),  // 06 Planetary Holosphere
    ];
    const lookPts = [
      new THREE.Vector3(1.6, 0.15, 0.0),
      new THREE.Vector3(0.4, 0.1, -20.0),
      new THREE.Vector3(1.65, 0.1, -24.0),
      new THREE.Vector3(-0.4, 0.15, -44.0),
      new THREE.Vector3(-1.6, 0.15, -48.0),
      new THREE.Vector3(0.4, 0.2, -68.0),
      new THREE.Vector3(1.7, 0.1, -72.0),
      new THREE.Vector3(0.4, 0.15, -92.0),
      new THREE.Vector3(1.75, 0.1, -96.0),
      new THREE.Vector3(0.0, 0.1, -116.0),
      new THREE.Vector3(0.0, -0.1, -120.5),
    ];
    return {
      camCurve: new THREE.CatmullRomCurve3(camPts, false, 'catmullrom', 0.48),
      lookCurve: new THREE.CatmullRomCurve3(lookPts, false, 'catmullrom', 0.48),
    };
  }, []);

  const tmpCam = useMemo(() => new THREE.Vector3(), []);
  const tmpLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    scrollTelemetry.mouseX = THREE.MathUtils.lerp(
      scrollTelemetry.mouseX,
      scrollTelemetry.targetMouseX,
      dt * 4
    );
    scrollTelemetry.mouseY = THREE.MathUtils.lerp(
      scrollTelemetry.mouseY,
      scrollTelemetry.targetMouseY,
      dt * 4
    );
    scrollTelemetry.flightProgress = THREE.MathUtils.lerp(
      scrollTelemetry.flightProgress,
      scrollTelemetry.targetFlightProgress,
      dt * 4.6
    );

    const eased = mapFlightProgress(scrollTelemetry.flightProgress);
    camCurve.getPointAt(eased, tmpCam);
    lookCurve.getPointAt(eased, tmpLook);

    const pStrength = isMobile ? 0.22 : 0.65;
    camera.position.set(
      tmpCam.x + scrollTelemetry.mouseX * pStrength + Math.sin(t * 0.4) * 0.08,
      tmpCam.y + scrollTelemetry.mouseY * (pStrength * 0.55) + Math.cos(t * 0.35) * 0.06,
      tmpCam.z
    );
    camera.lookAt(
      tmpLook.x + scrollTelemetry.mouseX * 0.2,
      tmpLook.y + scrollTelemetry.mouseY * 0.15,
      tmpLook.z
    );

    if (camera instanceof THREE.PerspectiveCamera) {
      const rush = THREE.MathUtils.clamp(Math.abs(scrollTelemetry.velocity) * 0.1, 0, 8);
      camera.fov = THREE.MathUtils.lerp(camera.fov, (isMobile ? 54 : 44) + rush, dt * 4);
      camera.updateProjectionMatrix();
    }
  });

  const shiftX = isMobile ? 0 : 1;

  return (
    <>
      <color attach="background" args={['#f2f5fa']} />
      <fog attach="fog" args={['#f2f5fa', 16, 48]} />

      {/* Cinema4D-grade bright white studio softbox environment (ZERO external HDR fetch!) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#ffffff"
          scale={[18, 12, 1]}
          position={[0, 10, 4]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#e0f2fe"
          scale={[12, 10, 1]}
          position={[10, 3, 2]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.6}
          color="#0284c7"
          scale={8}
          position={[-8, 2, 5]}
          rotation={[0, Math.PI / 2.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#c7d2fe"
          scale={[14, 6, 1]}
          position={[0, -4, -6]}
          rotation={[-Math.PI / 3, 0, 0]}
        />
      </Environment>

      <hemisphereLight intensity={1.1} color="#ffffff" groundColor="#d2dceb" />
      <directionalLight position={[8, 10, 8]} intensity={2.1} color="#ffffff" />
      <directionalLight position={[-8, 3, 4]} intensity={1.0} color="#7dd3fc" />

      {/* 6 Distinct Solid-Sculpted White-Pearl & Chrome Alien Computers */}
      <ArtifactQuantumCore mats={mats} position={[shiftX * 2.25, 0.25, 0]} />
      <ArtifactMainframe mats={mats} position={[shiftX * 2.1, 0.1, -24]} />
      <ArtifactConsoleBlade mats={mats} position={[-shiftX * 2.0, 0.1, -48]} />
      <ArtifactMatrix mats={mats} position={[shiftX * 2.0, 0.15, -72]} />
      <ArtifactNeuralCore mats={mats} position={[shiftX * 2.0, 0.15, -96]} />
      <ArtifactHolosphere mats={mats} position={[0, 0.1, -120]} />

      {/* Real soft grounded studio shadow under World 01 */}
      <ContactShadows
        position={[shiftX * 2.25, -2.55, 0]}
        opacity={0.28}
        scale={10}
        blur={2.4}
        far={6}
        color="#334155"
      />
    </>
  );
}

export default function AlienComputerScene({ isMobile = false }: { isMobile?: boolean }) {
  const setWebglSupported = useSceneStore((s) => s.setWebglSupported);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      scrollTelemetry.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollTelemetry.targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      camera={{ position: [-0.6, 0.55, 8.2], fov: isMobile ? 54 : 44, near: 0.1, far: 160 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (e: Event) => {
            e.preventDefault();
            setWebglSupported(false);
          },
          false
        );
      }}
    >
      <AdaptiveDpr pixelated />
      <AlienWorldRig isMobile={isMobile} />
    </Canvas>
  );
}

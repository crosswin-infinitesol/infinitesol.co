'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { InfiniteSolKnot } from './InfiniteSolKnot';
import { PortalGate } from './worlds/PortalGate';
import { WorldSystemsBay } from './worlds/WorldSystemsBay';
import { WorldProductLab } from './worlds/WorldProductLab';
import { WorldIndustryGallery } from './worlds/WorldIndustryGallery';
import { WorldAICore } from './worlds/WorldAICore';
import { WorldGlobalHub } from './worlds/WorldGlobalHub';
import { AuroraWavePlane } from './AuroraWavePlane';
import { mapFlightProgress } from '@/data/worlds';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';

function TunnelParticles({ count = 900 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#6e56ff'),
      new THREE.Color('#22f0d8'),
      new THREE.Color('#f4f5f8'),
      new THREE.Color('#3bc9f5'),
      new THREE.Color('#ff7a45'),
    ];
    let seed = 8831;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const rad = 2.6 + rand() * 11;
      pos[i * 3] = Math.cos(angle) * rad;
      pos[i * 3 + 1] = Math.sin(angle) * rad * 0.72;
      pos[i * 3 + 2] = 10 - rand() * 145; // stretches across all 6 worlds!

      const pick = rand();
      const c =
        pick < 0.34
          ? palette[0]
          : pick < 0.64
            ? palette[1]
            : pick < 0.82
              ? palette[2]
              : pick < 0.94
                ? palette[3]
                : palette[4];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += Math.min(delta, 0.05) * 0.025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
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

function FlightRig({ isMobile }: { isMobile: boolean }) {
  const knotRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const waveOpacityRef = useRef(0.32);
  const { camera } = useThree();

  const { camCurve, lookCurve } = useMemo(() => {
    // Sweeping camera path threading seamlessly through all 6 worlds & 5 portal gates
    const camPts = [
      new THREE.Vector3(-0.3, 0.25, 8.2),    // 01 Origin / Hero
      new THREE.Vector3(0.0, 0.15, -12.0),   // Portal 1
      new THREE.Vector3(-1.35, 0.45, -17.5), // 02 Systems Bay
      new THREE.Vector3(0.0, 0.2, -36.0),    // Portal 2
      new THREE.Vector3(1.55, 0.35, -41.5),  // 03 Product Lab
      new THREE.Vector3(0.0, 0.3, -60.0),    // Portal 3
      new THREE.Vector3(-0.4, 0.75, -65.2),  // 04 Industry Gallery
      new THREE.Vector3(0.0, 0.2, -84.0),    // Portal 4
      new THREE.Vector3(-1.1, 0.15, -89.8),  // 05 AI Core
      new THREE.Vector3(0.0, 0.25, -108.0),  // Portal 5
      new THREE.Vector3(0.0, 0.35, -114.2),  // 06 Global Hub & Finale
    ];

    const lookPts = [
      new THREE.Vector3(1.2, 0.05, 0.0),     // Look at hero knot right-side
      new THREE.Vector3(0.4, 0.2, -20.0),
      new THREE.Vector3(1.85, 0.25, -24.5),  // Frame ERP bay on right
      new THREE.Vector3(-0.6, 0.2, -44.0),
      new THREE.Vector3(-1.45, 0.15, -48.5), // Frame Web/Mobile lab on left
      new THREE.Vector3(0.0, 0.35, -67.0),
      new THREE.Vector3(0.45, 0.65, -74.0),  // Sweep through 6 industry monoliths
      new THREE.Vector3(0.4, 0.2, -92.0),
      new THREE.Vector3(1.25, 0.1, -97.5),   // Frame pulsing AI core
      new THREE.Vector3(0.0, 0.0, -115.0),
      new THREE.Vector3(0.0, -0.25, -122.5), // Frame Dubai ↔ Coimbatore globe
    ];

    return {
      camCurve: new THREE.CatmullRomCurve3(camPts, false, 'catmullrom', 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPts, false, 'catmullrom', 0.45),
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
      dt * 4.8
    );

    const eased = mapFlightProgress(scrollTelemetry.flightProgress);
    camCurve.getPointAt(eased, tmpCam);
    lookCurve.getPointAt(eased, tmpLook);

    // Subtle mouse parallax & breathing motion
    const pStrength = isMobile ? 0.2 : 0.62;
    camera.position.x = tmpCam.x + scrollTelemetry.mouseX * pStrength + Math.sin(t * 0.4) * 0.08;
    camera.position.y = tmpCam.y + scrollTelemetry.mouseY * (pStrength * 0.6) + Math.cos(t * 0.35) * 0.06;
    camera.position.z = tmpCam.z;

    camera.lookAt(
      tmpLook.x + scrollTelemetry.mouseX * 0.25,
      tmpLook.y + scrollTelemetry.mouseY * 0.16,
      tmpLook.z
    );

    // Cinema FOV rush during fast scroll transits through portals
    if (camera instanceof THREE.PerspectiveCamera) {
      const speedBoost = THREE.MathUtils.clamp(Math.abs(scrollTelemetry.velocity) * 0.12, 0, 10);
      camera.fov = THREE.MathUtils.lerp(camera.fov, (isMobile ? 54 : 46) + speedBoost, dt * 4.2);
      camera.updateProjectionMatrix();
    }

    // Animate Hero InfiniteSol Knot
    if (knotRef.current) {
      knotRef.current.position.x = isMobile ? 0 : 2.15;
      knotRef.current.position.y = Math.sin(t * 0.7) * 0.16;
      knotRef.current.scale.setScalar(isMobile ? 0.76 : 1.08);
      knotRef.current.rotation.y = t * 0.22 + scrollTelemetry.mouseX * 0.4;
      knotRef.current.rotation.x = Math.sin(t * 0.3) * 0.12 - scrollTelemetry.mouseY * 0.25;
    }

    // Highlight Aurora wave strongly when near World 04 (Industries)
    const distToInd = Math.abs(eased - 0.6);
    waveOpacityRef.current = THREE.MathUtils.clamp(0.58 - distToInd * 2.2, 0.08, 0.52);
  });

  return (
    <>
      <color attach="background" args={['#06060c']} />
      <fog attach="fog" args={['#06060c', 12, 42]} />

      {/* Local offline studio reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={3.4}
          color="#6e56ff"
          scale={8}
          position={[-4, 4, 4]}
        />
        <Lightformer
          form="rect"
          intensity={4.0}
          color="#22f0d8"
          scale={[10, 4, 1]}
          position={[5, -2, 3]}
        />
        <Lightformer
          form="circle"
          intensity={2.6}
          color="#ff7a45"
          scale={3.5}
          position={[0, 5, -4]}
        />
      </Environment>

      <ambientLight intensity={0.34} color="#8e7aff" />
      <directionalLight position={[6, 6, 8]} intensity={2.2} color="#22f0d8" />
      <directionalLight position={[-6, -2, 2]} intensity={2.0} color="#6e56ff" />
      <pointLight position={[0, 2, -24]} intensity={2.4} distance={22} color="#6e56ff" />
      <pointLight position={[0, 2, -48]} intensity={2.4} distance={22} color="#3bc9f5" />
      <pointLight position={[0, 2, -72]} intensity={2.6} distance={24} color="#9d8cff" />
      <pointLight position={[0, 2, -96]} intensity={2.8} distance={22} color="#ff7a45" />
      <pointLight position={[0, 2, -120]} intensity={2.8} distance={24} color="#22f0d8" />

      {/* Tunnel star/data-node field stretching all 6 worlds */}
      <TunnelParticles count={isMobile ? 480 : 950} />

      {/* World 01: InfiniteSol Discovery Knot */}
      <InfiniteSolKnot
        groupRef={knotRef}
        ringOuterRef={ringOuterRef}
        ringInnerRef={ringInnerRef}
      />

      {/* Luminous portal gates between worlds */}
      <PortalGate position={[0, 0.15, -12]} colorA="#6e56ff" colorB="#22f0d8" speed={0.26} />
      <PortalGate position={[0, 0.2, -36]} colorA="#3bc9f5" colorB="#6e56ff" speed={-0.3} />
      <PortalGate position={[0, 0.3, -60]} colorA="#9d8cff" colorB="#22f0d8" speed={0.24} />
      <PortalGate position={[0, 0.2, -84]} colorA="#ff7a45" colorB="#6e56ff" speed={-0.34} />
      <PortalGate position={[0, 0.25, -108]} colorA="#22f0d8" colorB="#ff7a45" speed={0.28} />

      {/* World 02: Software & ERP Architecture Bay */}
      <WorldSystemsBay position={[0, 0, -24]} />

      {/* World 03: Web, Mobile & Product Lab */}
      <WorldProductLab position={[0, 0, -48]} />

      {/* World 04: 6-Industry Holographic Gallery + Aurora Wave */}
      <WorldIndustryGallery position={[0, 0, -72]} />
      <group position={[0, -0.4, -72]}>
        <AuroraWavePlane opacityRef={waveOpacityRef} />
      </group>

      {/* World 05: Helical AI & Neural Automation Core */}
      <WorldAICore position={[0, 0, -96]} />

      {/* World 06: Dubai ↔ Coimbatore Global Hub Globe */}
      <WorldGlobalHub position={[0, 0, -120]} />

      {!isMobile && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.6} intensity={0.55} />
          <Vignette eskil={false} offset={0.26} darkness={0.56} />
        </EffectComposer>
      )}
    </>
  );
}

export default function ScrollWorldScene({ isMobile = false }: { isMobile?: boolean }) {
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
      dpr={isMobile ? [1, 1.3] : [1, 1.65]}
      camera={{ position: [-0.3, 0.25, 8.2], fov: isMobile ? 54 : 46, near: 0.1, far: 160 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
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
      <FlightRig isMobile={isMobile} />
    </Canvas>
  );
}

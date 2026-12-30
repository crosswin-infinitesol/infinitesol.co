'use client';

import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { InfiniteSolKnot } from './InfiniteSolKnot';
import { AuroraWavePlane } from './AuroraWavePlane';
import { CapabilityOrbital } from './CapabilityOrbital';
import { NeuralPipeline } from './NeuralPipeline';
import { ParticleField } from './ParticleField';
import { scrollTelemetry, useSceneStore } from '@/store/useSceneStore';

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function SceneChoreographer({ isMobile }: { isMobile: boolean }) {
  const knotRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const orbitalRef = useRef<THREE.Group>(null);
  const neuralRef = useRef<THREE.Group>(null);
  const waveOpacityRef = useRef(0.2);
  const { camera } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Smoothly interpolate pointer & scroll telemetry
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
    scrollTelemetry.progress = THREE.MathUtils.lerp(
      scrollTelemetry.progress,
      scrollTelemetry.targetProgress,
      dt * 5.2
    );

    const p = scrollTelemetry.progress;

    // Chapter blend weights
    const wHero = 1 - smoothstep(0.1, 0.24, p);
    const wApproach = smoothstep(0.08, 0.2, p) * (1 - smoothstep(0.28, 0.4, p));
    const wCapabilities = smoothstep(0.26, 0.36, p) * (1 - smoothstep(0.45, 0.56, p));
    const wIndustries = smoothstep(0.42, 0.52, p) * (1 - smoothstep(0.6, 0.7, p));
    const wAI = smoothstep(0.57, 0.66, p) * (1 - smoothstep(0.75, 0.84, p));
    const wCTA = smoothstep(0.8, 0.96, p);

    // Knot target placement & scale per chapter
    if (knotRef.current) {
      const mobileScale = isMobile ? 0.66 : 1;
      const targetX = isMobile
        ? 0
        : wHero * 1.95 -
          wApproach * 2.15 +
          wCapabilities * 0.0 +
          wIndustries * 2.4 -
          wAI * 2.8 +
          wCTA * 0.0;
      const targetY =
        wHero * 0.1 +
        wApproach * 0.15 +
        wIndustries * 1.4 -
        wAI * 0.2 +
        wCTA * 0.15 +
        Math.sin(t * 0.65) * 0.14;
      const targetZ =
        wHero * 0.4 -
        wApproach * 0.8 -
        wCapabilities * 3.8 -
        wIndustries * 2.4 -
        wAI * 1.8 +
        wCTA * 0.2;

      const baseScale =
        wHero * 1.18 +
        wApproach * 1.0 +
        wCapabilities * 0.35 +
        wIndustries * 0.55 +
        wAI * 0.5 +
        wCTA * 1.32;
      const finalScale = Math.max(0.22, baseScale) * mobileScale;

      knotRef.current.position.x = THREE.MathUtils.lerp(knotRef.current.position.x, targetX, dt * 3.5);
      knotRef.current.position.y = THREE.MathUtils.lerp(knotRef.current.position.y, targetY, dt * 3.5);
      knotRef.current.position.z = THREE.MathUtils.lerp(knotRef.current.position.z, targetZ, dt * 3.5);
      knotRef.current.scale.setScalar(
        THREE.MathUtils.lerp(knotRef.current.scale.x, finalScale, dt * 3.5)
      );

      // Continuous sculptural rotation tied to time + scroll + pointer
      knotRef.current.rotation.y = THREE.MathUtils.lerp(
        knotRef.current.rotation.y,
        t * 0.18 + p * Math.PI * 3.2 + scrollTelemetry.mouseX * 0.48,
        dt * 3.2
      );
      knotRef.current.rotation.x = THREE.MathUtils.lerp(
        knotRef.current.rotation.x,
        Math.sin(t * 0.28) * 0.14 + p * 0.9 - scrollTelemetry.mouseY * 0.32,
        dt * 3.2
      );
    }

    // 6-prism Capability Orbital
    if (orbitalRef.current) {
      const s = THREE.MathUtils.lerp(
        orbitalRef.current.scale.x,
        wCapabilities > 0.03 ? (isMobile ? 0.65 : 1) * Math.max(0.01, wCapabilities) : 0.01,
        dt * 4.5
      );
      orbitalRef.current.visible = s > 0.04;
      orbitalRef.current.scale.setScalar(s);
      orbitalRef.current.rotation.y = t * 0.08 + scrollTelemetry.mouseX * 0.22;
      orbitalRef.current.position.x = isMobile ? 0 : 1.15;
    }

    // AI Neural Pipeline
    if (neuralRef.current) {
      const s = THREE.MathUtils.lerp(
        neuralRef.current.scale.x,
        wAI > 0.03 ? (isMobile ? 0.62 : 1) * Math.max(0.01, wAI) : 0.01,
        dt * 4.5
      );
      neuralRef.current.visible = s > 0.04;
      neuralRef.current.scale.setScalar(s);
      neuralRef.current.rotation.y = Math.sin(t * 0.25) * 0.18 + scrollTelemetry.mouseX * 0.2;
      neuralRef.current.position.x = isMobile ? 0 : 1.7;
    }

    // Aurora wave intensifies during Approach & Industries & Integrations
    waveOpacityRef.current = 0.14 + wApproach * 0.16 + wIndustries * 0.38 + (1 - wHero) * 0.08;

    // Gentle camera parallax & FOV velocity rush
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      scrollTelemetry.mouseX * 0.55,
      dt * 3
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      scrollTelemetry.mouseY * 0.38,
      dt * 3
    );
    camera.lookAt(0, 0, 0);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = 42 + THREE.MathUtils.clamp(Math.abs(scrollTelemetry.velocity) * 0.08, 0, 4.5);
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 4);
      camera.updateProjectionMatrix();
    }
  });

  return (
    <>
      <color attach="background" args={['#06060c']} />
      <fog attach="fog" args={['#06060c', 8, 24]} />

      {/* Local procedural studio reflections — zero external HDR fetch */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={3.2}
          color="#6e56ff"
          scale={8}
          position={[-4, 4, 4]}
          rotation={[0, 0.5, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#22f0d8"
          scale={[10, 4, 1]}
          position={[5, -2, 3]}
          rotation={[0, -0.7, 0]}
        />
        <Lightformer
          form="circle"
          intensity={2.4}
          color="#ff7a45"
          scale={3.5}
          position={[0, 5, -4]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#f4f5f8"
          scale={[12, 2, 1]}
          position={[0, 6, 4]}
          rotation={[Math.PI / 3, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.28} color="#8e7aff" />
      <directionalLight position={[6, 6, 6]} intensity={2.2} color="#22f0d8" />
      <directionalLight position={[-6, -3, 4]} intensity={2.0} color="#6e56ff" />
      <pointLight position={[0, 2, 3]} intensity={1.8} distance={10} color="#ff7a45" />

      <InfiniteSolKnot
        groupRef={knotRef}
        ringOuterRef={ringOuterRef}
        ringInnerRef={ringInnerRef}
      />
      <CapabilityOrbital groupRef={orbitalRef} />
      <NeuralPipeline groupRef={neuralRef} />
      <AuroraWavePlane opacityRef={waveOpacityRef} />
      <ParticleField count={isMobile ? 340 : 680} />

      {!isMobile && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.58} intensity={0.58} />
          <Vignette eskil={false} offset={0.24} darkness={0.62} />
        </EffectComposer>
      )}
    </>
  );
}

export default function Scene3D({ isMobile = false }: { isMobile?: boolean }) {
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
      camera={{ position: [0, 0, 7.6], fov: 42, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const onLost = (e: Event) => {
          e.preventDefault();
          setWebglSupported(false);
        };
        canvas.addEventListener('webglcontextlost', onLost, false);
      }}
    >
      <AdaptiveDpr pixelated />
      <SceneChoreographer isMobile={isMobile} />
    </Canvas>
  );
}

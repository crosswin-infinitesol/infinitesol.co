'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollTelemetry } from '@/store/useSceneStore';

const bokehVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aOpacity;
  attribute float aSpeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uScroll;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    // GPU-only vertical drift (zero per-frame CPU loop or Float32Array upload)
    float wrappedY = mod(position.y + uTime * aSpeed + uScroll * 10.0 + 5.6, 11.2) - 5.6;
    vec3 drifted = vec3(position.x, wrappedY, position.z);
    vec4 mvPosition = modelViewMatrix * vec4(drifted, 1.0);
    float dist = max(1.0, -mvPosition.z);

    float twinkle = 0.62 + 0.38 * sin(uTime * 1.6 + aPhase);
    float depthFade = smoothstep(1.2, 3.2, dist) * smoothstep(18.0, 9.0, dist);
    vAlpha = twinkle * depthFade * aOpacity;

    gl_PointSize = clamp(aSize * uPixelRatio * (185.0 / dist), 1.5, 36.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const bokehFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r = length(uv);
    if (r > 0.5) discard;

    float core = smoothstep(0.16, 0.0, r) * 0.9;
    float halo = exp(-r * r * 18.0) * 0.55;
    gl_FragColor = vec4(vColor, (core + halo) * vAlpha);
  }
`;

function AmbientBokehStars({ isMobile }: { isMobile: boolean }) {
  const dustRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera, gl, setFrameloop, invalidate } = useThree();
  const count = isMobile ? 72 : 300;

  useEffect(() => {
    const sync = (opaque: boolean) => {
      setFrameloop(opaque ? 'demand' : 'always');
      if (!opaque) invalidate();
    };
    const onVeil = (e: Event) => {
      sync(Boolean((e as CustomEvent<boolean>).detail));
    };
    sync(scrollTelemetry.veilOpaque);
    window.addEventListener('orbit:veil', onVeil);
    return () => {
      window.removeEventListener('orbit:veil', onVeil);
      setFrameloop('always');
    };
  }, [setFrameloop, invalidate]);

  const { positions, speeds, colors, sizes, opacities, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const opa = new Float32Array(count);
    const pha = new Float32Array(count);

    let seed = 4913;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const silver = new THREE.Color('#eef4fa');
    const cyan = new THREE.Color('#5cc8f5');
    const mist = new THREE.Color('#9fb0c4');

    for (let i = 0; i < count; i++) {
      const inBeam = rand() < 0.48;
      pos[i * 3] = inBeam ? (rand() - 0.5) * 4.8 : (rand() - 0.5) * 16.5;
      pos[i * 3 + 1] = (rand() - 0.5) * 11;
      pos[i * 3 + 2] = (rand() - 0.5) * 10 - 0.5;
      spd[i] = 0.05 + rand() * 0.16;
      const roll = rand();
      siz[i] = roll > 0.92 ? 0.34 + rand() * 0.28 : 0.1 + rand() * 0.16;
      opa[i] = 0.42 + rand() * 0.52;
      pha[i] = rand() * Math.PI * 2;
      const c = rand() < 0.6 ? silver : rand() < 0.82 ? mist : cyan;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, speeds: spd, colors: col, sizes: siz, opacities: opa, phases: pha };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  );

  useFrame((state, delta) => {
    if (scrollTelemetry.inDock || scrollTelemetry.veilOpaque) return;

    const t = state.clock.elapsedTime;
    const p = scrollTelemetry.flightProgress;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uScroll.value = p;
    }

    if (!isMobile) {
      const dt = Math.min(delta, 0.05);
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, scrollTelemetry.mouseX * 0.42, dt * 3);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, scrollTelemetry.mouseY * 0.26, dt * 3);
      camera.lookAt(0, 0, 0);
    }

    if (dustRef.current) {
      dustRef.current.rotation.y = Math.sin(t * 0.06) * 0.06 + p * 0.45;
    }
  });

  return (
    <points ref={dustRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aOpacity" args={[opacities, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={bokehVertexShader}
        fragmentShader={bokehFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function OrbitDustOverlay({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <Canvas
      frameloop="always"
      dpr={isMobile ? [1, 1] : [1, 1.5]}
      camera={{ position: [0, 0, 7.2], fov: 44, near: 0.1, far: 40 }}
      gl={{
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
    >
      <AmbientBokehStars isMobile={isMobile} />
    </Canvas>
  );
}

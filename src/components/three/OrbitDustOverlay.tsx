'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollTelemetry } from '@/store/useSceneStore';

const dustVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.0, -mvPosition.z);

    float twinkle = 0.58 + 0.42 * sin(uTime * 1.5 + aPhase);
    float depthFade = smoothstep(1.2, 3.2, dist) * smoothstep(18.0, 9.0, dist);
    vAlpha = twinkle * depthFade;

    gl_PointSize = clamp(aSize * uPixelRatio * (185.0 / dist), 1.5, 36.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const dustFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r = length(uv);
    if (r > 0.5) discard;

    // Soft out-of-focus 65mm studio bokeh orb + crisp optical pinpoint
    float core = smoothstep(0.16, 0.0, r) * 0.9;
    float halo = exp(-r * r * 18.0) * 0.55;
    float alpha = (core + halo) * vAlpha;

    gl_FragColor = vec4(vColor, alpha);
  }
`;

function StudioLightDust({ isMobile }: { isMobile: boolean }) {
  const dustRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera, gl } = useThree();

  const dustCount = isMobile ? 160 : 340;

  // Delicate floating studio light-beam dust & optical-fiber cyan sparkles (no rocks, no squares)
  const { positions, speeds, colors, sizes, phases } = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    const spd = new Float32Array(dustCount);
    const col = new Float32Array(dustCount * 3);
    const siz = new Float32Array(dustCount);
    const pha = new Float32Array(dustCount);

    let seed = 4913;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const silver = new THREE.Color('#eef4fa');
    const cyan = new THREE.Color('#38bdf8');
    const mist = new THREE.Color('#9fb0c4');

    for (let i = 0; i < dustCount; i++) {
      const inBeam = rand() < 0.45;
      pos[i * 3] = inBeam ? (rand() - 0.5) * 5.2 : (rand() - 0.5) * 16.5;
      pos[i * 3 + 1] = (rand() - 0.5) * 11.0;
      pos[i * 3 + 2] = (rand() - 0.5) * 10.5 - 0.5;

      spd[i] = 0.05 + rand() * 0.16;
      const roll = rand();
      siz[i] = roll > 0.92 ? 0.34 + rand() * 0.28 : 0.1 + rand() * 0.16;
      pha[i] = rand() * Math.PI * 2;

      const c = rand() < 0.58 ? silver : rand() < 0.8 ? mist : cyan;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, speeds: spd, colors: col, sizes: siz, phases: pha };
  }, [dustCount]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  );

  const lastScrollRef = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const p = scrollTelemetry.flightProgress;
    const dScroll = p - lastScrollRef.current;
    lastScrollRef.current = p;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, scrollTelemetry.mouseX * 0.45, dt * 3);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, scrollTelemetry.mouseY * 0.28, dt * 3);
    camera.lookAt(0, 0, 0);

    if (dustRef.current) {
      const attr = dustRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        let y = arr[i * 3 + 1] + (speeds[i] * dt + dScroll * 10);
        if (y > 5.6) y -= 11.2;
        if (y < -5.6) y += 11.2;
        arr[i * 3 + 1] = y;
      }
      attr.needsUpdate = true;
      dustRef.current.rotation.y = Math.sin(t * 0.06) * 0.06 + p * 0.45;
    }
  });

  return (
    <points ref={dustRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={dustVertexShader}
        fragmentShader={dustFragmentShader}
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
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      camera={{ position: [0, 0, 7.2], fov: 44, near: 0.1, far: 40 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      }}
      style={{ background: 'transparent' }}
    >
      <StudioLightDust isMobile={isMobile} />
    </Canvas>
  );
}

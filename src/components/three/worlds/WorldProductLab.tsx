'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createDashboardTexture(variant: 'web' | 'mobile') {
  const w = variant === 'web' ? 512 : 256;
  const h = variant === 'web' ? 320 : 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep smoked glass base
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#0d1026');
  grad.addColorStop(1, '#070917');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle top bar
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, w, 34);
  const dotColors = ['#ff7a45', '#6e56ff', '#22f0d8'];
  dotColors.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(20 + idx * 16, 17, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  if (variant === 'web') {
    // Sidebar
    ctx.fillStyle = 'rgba(110,86,255,0.12)';
    ctx.fillRect(16, 52, 86, 250);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === 1 ? '#22f0d8' : 'rgba(255,255,255,0.16)';
      ctx.fillRect(28, 72 + i * 28, 60, 10);
    }
    // Glowing chart bars
    const bars = [62, 98, 74, 128, 104, 152, 136, 168];
    bars.forEach((bh, idx) => {
      const bg = ctx.createLinearGradient(0, 260 - bh, 0, 260);
      bg.addColorStop(0, '#22f0d8');
      bg.addColorStop(1, '#6e56ff');
      ctx.fillStyle = bg;
      ctx.fillRect(132 + idx * 42, 260 - bh, 26, bh);
    });
    // Top KPI cards
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(126 + i * 124, 52, 112, 34);
      ctx.fillStyle = i === 0 ? '#22f0d8' : i === 1 ? '#9d8cff' : '#ff7a45';
      ctx.fillRect(138 + i * 124, 65, 48, 8);
    }
  } else {
    // Mobile app UI preview
    ctx.fillStyle = 'rgba(34,240,216,0.16)';
    ctx.fillRect(22, 60, w - 44, 120);
    ctx.fillStyle = '#22f0d8';
    ctx.fillRect(38, 82, 110, 14);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(38, 110, 160, 8);
    ctx.fillRect(38, 128, 120, 8);

    // Cards list
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(22, 206 + i * 68, w - 44, 52);
      ctx.fillStyle = i % 2 === 0 ? '#6e56ff' : '#3bc9f5';
      ctx.fillRect(36, 224 + i * 68, 16, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(64, 222 + i * 68, 120, 8);
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(64, 238 + i * 68, 84, 6);
    }
  }

  // Border frame
  ctx.strokeStyle = 'rgba(34, 240, 216, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, w - 3, h - 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function WorldProductLab({ position = [0, 0, -48] as [number, number, number] }) {
  const clusterRef = useRef<THREE.Group>(null);
  const shardRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { webTex, mobileTex } = useMemo(() => {
    if (typeof document === 'undefined') return { webTex: null, mobileTex: null };
    return {
      webTex: createDashboardTexture('web'),
      mobileTex: createDashboardTexture('mobile'),
    };
  }, []);

  useEffect(() => {
    return () => {
      webTex?.dispose();
      mobileTex?.dispose();
    };
  }, [webTex, mobileTex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (clusterRef.current) {
      clusterRef.current.rotation.y = Math.sin(t * 0.35) * 0.16 + 0.24;
      clusterRef.current.position.y = Math.sin(t * 0.65) * 0.14;
    }
    shardRefs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.x += dt * (0.4 + i * 0.08);
      m.rotation.y += dt * (0.55 + i * 0.05);
      m.position.y += Math.sin(t * 1.4 + i) * 0.002;
    });
  });

  const shards: { pos: [number, number, number]; color: string }[] = [
    { pos: [-4.2, 1.9, -0.5], color: '#22f0d8' },
    { pos: [-0.8, 2.3, -1.2], color: '#6e56ff' },
    { pos: [-4.8, -1.2, 0.8], color: '#ff7a45' },
    { pos: [-0.4, -1.7, 0.4], color: '#3bc9f5' },
  ];

  return (
    <group position={position}>
      {/* Left-side floating Web + Mobile device cluster (keeps right side clear for copy) */}
      <group ref={clusterRef} position={[-2.2, 0.2, -0.5]}>
        {/* Main Web Dashboard Glass Slab */}
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[4.0, 2.5, 0.09]} />
          <meshPhysicalMaterial
            color="#12142b"
            metalness={0.75}
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>
        {webTex && (
          <mesh position={[0, 0.25, 0.05]}>
            <planeGeometry args={[3.88, 2.38]} />
            <meshBasicMaterial map={webTex} />
          </mesh>
        )}

        {/* Angled Floating Mobile Device */}
        <group position={[1.95, -0.45, 0.85]} rotation={[0.04, -0.35, -0.06]}>
          <mesh>
            <boxGeometry args={[1.26, 2.46, 0.1]} />
            <meshPhysicalMaterial
              color="#141831"
              metalness={0.86}
              roughness={0.14}
              clearcoat={1}
              emissive="#3bc9f5"
              emissiveIntensity={0.22}
            />
          </mesh>
          {mobileTex && (
            <mesh position={[0, 0, 0.055]}>
              <planeGeometry args={[1.14, 2.32]} />
              <meshBasicMaterial map={mobileTex} />
            </mesh>
          )}
        </group>

        {/* Orbital precision ring beneath cluster */}
        <mesh position={[0.4, -1.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.9, 0.02, 12, 96]} />
          <meshBasicMaterial
            color="#3bc9f5"
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Orbiting UI/design crystal shards */}
      {shards.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            shardRefs.current[i] = el;
          }}
          position={s.pos}
        >
          <octahedronGeometry args={[0.28, 0]} />
          <meshBasicMaterial
            color={s.color}
            wireframe
            transparent
            opacity={0.75}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

'use client';

import { Suspense, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const GALLERY_ITEMS = [
  { img: '/images/industry-logistics.jpg', pos: [2.6, 0.7, 2.2] as [number, number, number], rotY: -0.52, color: '#22f0d8' },
  { img: '/images/industry-healthtech.webp', pos: [4.0, 0.4, -0.8] as [number, number, number], rotY: -0.68, color: '#3bc9f5' },
  { img: '/images/industry-ecommerce.jpg', pos: [2.4, 0.85, -3.6] as [number, number, number], rotY: -0.45, color: '#ff7a45' },
  { img: '/images/industry-fintech.webp', pos: [-3.9, 0.65, -2.0] as [number, number, number], rotY: 0.62, color: '#6e56ff' },
  { img: '/images/industry-edtech.jpg', pos: [-4.2, 0.5, 1.8] as [number, number, number], rotY: 0.65, color: '#c084fc' },
  { img: '/images/industry-telecom.jpg', pos: [0.4, 1.85, -5.6] as [number, number, number], rotY: -0.05, color: '#8e7aff' },
];

function GalleryPanels() {
  const textures = useTexture(GALLERY_ITEMS.map((g) => g.img));
  const refs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((g, i) => {
      if (!g) return;
      g.position.y = GALLERY_ITEMS[i].pos[1] + Math.sin(t * 0.75 + i * 1.1) * 0.14;
    });
  });

  return (
    <>
      {GALLERY_ITEMS.map((item, i) => (
        <group
          key={item.img}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={item.pos}
          rotation={[0, item.rotY, 0]}
        >
          {/* Obsidian glass monolith backing */}
          <mesh>
            <boxGeometry args={[2.55, 1.72, 0.08]} />
            <meshPhysicalMaterial
              color="#0a0c19"
              metalness={0.8}
              roughness={0.2}
              clearcoat={1}
            />
          </mesh>
          {/* Industry photo plane */}
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[2.4, 1.56]} />
            <meshBasicMaterial map={textures[i]} color="#d4dcff" />
          </mesh>
          {/* Luminous neon frame */}
          <mesh position={[0, 0, 0.01]}>
            <boxGeometry args={[2.62, 1.79, 0.05]} />
            <meshBasicMaterial
              color={item.color}
              wireframe
              transparent
              opacity={0.48}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}

export function WorldIndustryGallery({
  position = [0, 0, -72] as [number, number, number],
}: {
  position?: [number, number, number];
}) {
  return (
    <group position={position}>
      {/* Floor horizon plane guide */}
      <gridHelper args={[24, 24, '#22f0d8', '#15182f']} position={[0, -2.5, -1]} />
      <Suspense fallback={null}>
        <GalleryPanels />
      </Suspense>
    </group>
  );
}

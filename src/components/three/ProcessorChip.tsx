'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ProcessorChip({ scale = 1.2 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const tracesRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  const chipMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#0A0A1A',
    metalness: 0.9,
    roughness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    reflectivity: 1,
    envMapIntensity: 0.5,
  }), []);

  const traceMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#00FFFF',
    emissive: '#00FFFF',
    emissiveIntensity: 0.3,
    metalness: 0.8,
    roughness: 0.2,
  }), []);

  const coreMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#001A2E',
    emissive: '#0088FF',
    emissiveIntensity: 0.5,
    metalness: 0.9,
    roughness: 0.1,
  }), []);

  const traceGeometries = useMemo(() => {
    const traces: { pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number] }[] = [];
    for (let i = -2; i <= 2; i++) {
      traces.push({ pos: [i * 0.18, 0, 0.52], rot: [0, 0, 0], scale: [0.02, 0.02, 0.12] });
      traces.push({ pos: [i * 0.18, 0, -0.52], rot: [0, 0, 0], scale: [0.02, 0.02, 0.12] });
      traces.push({ pos: [0.52, 0, i * 0.18], rot: [0, 0, 0], scale: [0.02, 0.02, 0.12] });
      traces.push({ pos: [-0.52, 0, i * 0.18], rot: [0, 0, 0], scale: [0.02, 0.02, 0.12] });
    }
    return traces;
  }, []);

  const circuitLines = useMemo(() => {
    const lines: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    for (let i = 0; i < 20; i++) {
      const x1 = (Math.random() - 0.5) * 0.8;
      const z1 = (Math.random() - 0.5) * 0.8;
      const angle = Math.random() * Math.PI * 2;
      const len = 0.1 + Math.random() * 0.2;
      lines.push({
        start: new THREE.Vector3(x1, 0.01, z1),
        end: new THREE.Vector3(x1 + Math.cos(angle) * len, 0.01, z1 + Math.sin(angle) * len),
      });
    }
    return lines;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.15;
    groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.08;
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.1;

    if (glowRef.current) {
      glowRef.current.intensity = 2 + Math.sin(t * 2) * 0.5;
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      <pointLight ref={glowRef} position={[0, 0.5, 0]} color="#00FFFF" intensity={2} distance={8} />

      {/* Main chip body */}
      <mesh material={chipMaterial}>
        <boxGeometry args={[1, 0.08, 1]} />
      </mesh>

      {/* Die (inner core) */}
      <mesh position={[0, 0.05, 0]} material={coreMaterial}>
        <boxGeometry args={[0.6, 0.04, 0.6]} />
      </mesh>

      {/* Heat spreader (top) */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.9, 0.02, 0.9]} />
        <meshStandardMaterial
          color="#1A1A2E"
          metalness={0.95}
          roughness={0.05}
        />
      </mesh>

      {/* Edge glow ring */}
      <mesh position={[0, 0.09, 0]}>
        <ringGeometry args={[0.35, 0.38, 4]} />
        <meshStandardMaterial
          color="#00FFFF"
          emissive="#00FFFF"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Pin traces */}
      {traceGeometries.map((trace, i) => (
        <mesh
          key={i}
          position={trace.pos}
          rotation={trace.rot}
          scale={trace.scale}
          material={traceMaterial}
        >
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}

      {/* Circuit lines on die surface */}
      {circuitLines.map((line, i) => {
        const points = [line.start, line.end];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <primitive key={i} object={new THREE.Line(geometry)}>
            <lineBasicMaterial color="#00FFFF" transparent opacity={0.4} />
          </primitive>
        );
      })}

      {/* Substrate layer */}
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[1.05, 0.04, 1.05]} />
        <meshStandardMaterial
          color="#0D47A1"
          metalness={0.7}
          roughness={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}
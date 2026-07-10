'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

function HeroScene() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  // Pin traces - only top/bottom rows (reduced from 56 to 28)
  const tracePositions = useMemo(() => {
    const traces: { pos: [number, number, number]; rot: [number, number, number]; len: number }[] = [];
    for (let i = -3; i <= 3; i++) {
      traces.push({ pos: [i * 0.15, 0, 0.55], rot: [0, 0, 0], len: 0.18 });
      traces.push({ pos: [i * 0.15, 0, -0.55], rot: [0, 0, 0], len: 0.18 });
      traces.push({ pos: [0.55, 0, i * 0.15], rot: [0, 0, Math.PI / 2], len: 0.18 });
      traces.push({ pos: [-0.55, 0, i * 0.15], rot: [0, 0, Math.PI / 2], len: 0.18 });
    }
    return traces;
  }, []);

  // Simplified die circuits - reduced from 40 to 15
  const dieCircuits = useMemo(() => {
    const lines: { start: THREE.Vector3; end: THREE.Vector3; color: string }[] = [];
    const colors = ['#00e5ff', '#00d4aa', '#a855f7'];
    for (let i = 0; i < 15; i++) {
      const x1 = (Math.random() - 0.5) * 0.5;
      const z1 = (Math.random() - 0.5) * 0.5;
      const angle = Math.random() * Math.PI * 2;
      const len = 0.05 + Math.random() * 0.12;
      lines.push({
        start: new THREE.Vector3(x1, 0.045, z1),
        end: new THREE.Vector3(x1 + Math.cos(angle) * len, 0.045, z1 + Math.sin(angle) * len),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    return lines;
  }, []);

  // Pre-allocate die glow material
  const coreGlow = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#001a2e',
    emissive: '#00e5ff',
    emissiveIntensity: 0.8,
    metalness: 0.95,
    roughness: 0.05,
  }), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.12;
      groupRef.current.rotation.x = Math.sin(t * 0.08) * 0.06;
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.08;
    }
    if (ringRef1.current) ringRef1.current.rotation.z = t * 0.3;
    if (ringRef2.current) ringRef2.current.rotation.z = -t * 0.2;
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00e5ff" distance={20} />
      <pointLight position={[-5, 3, -5]} intensity={0.6} color="#a855f7" distance={20} />

      <group ref={groupRef} scale={2.2} position={[0, 0, -1]}>
        {/* 2 orbital rings instead of 3 */}
        <mesh ref={ringRef1} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.2, 0.005, 8, 80]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.5} transparent opacity={0.4} />
        </mesh>
        <mesh ref={ringRef2} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.5, 0.003, 8, 80]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.4} transparent opacity={0.3} />
        </mesh>

        {/* Chip group */}
        <group>
          {/* Substrate */}
          <mesh position={[0, -0.06, 0]}>
            <boxGeometry args={[1.1, 0.05, 1.1]} />
            <meshPhysicalMaterial
              color="#0d47a1"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.7}
            />
          </mesh>

          {/* Main chip body */}
          <mesh>
            <boxGeometry args={[1, 0.08, 1]} />
            <meshPhysicalMaterial
              color="#0a0a1a"
              metalness={0.95}
              roughness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.05}
              reflectivity={1}
              envMapIntensity={2}
            />
          </mesh>

          {/* Silicon die */}
          <mesh position={[0, 0.045, 0]} material={coreGlow}>
            <boxGeometry args={[0.55, 0.035, 0.55]} />
          </mesh>

          {/* Die circuits */}
          {dieCircuits.map((line, i) => {
            const geo = new THREE.BufferGeometry().setFromPoints([line.start, line.end]);
            return (
              <primitive key={i} object={new THREE.Line(geo)}>
                <lineBasicMaterial color={line.color} transparent opacity={0.5} />
              </primitive>
            );
          })}

          {/* Heat spreader */}
          <mesh position={[0, 0.065, 0]}>
            <boxGeometry args={[0.6, 0.01, 0.6]} />
            <meshPhysicalMaterial color="#1a1a2e" metalness={0.98} roughness={0.02} clearcoat={1} />
          </mesh>

          {/* Edge glow */}
          <mesh position={[0, 0.07, 0]} rotation={[0, Math.PI / 4, 0]}>
            <torusGeometry args={[0.35, 0.008, 4, 4]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={1} transparent opacity={0.6} />
          </mesh>

          {/* Pin traces - merged into fewer draw calls */}
          {tracePositions.map((trace, i) => (
            <mesh key={i} position={trace.pos} rotation={trace.rot}>
              <boxGeometry args={[trace.len, 0.015, 0.015]} />
              <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.4} metalness={0.9} roughness={0.1} />
            </mesh>
          ))}
        </group>

        {/* Central light */}
        <pointLight position={[0, 0.3, 0]} color="#00e5ff" intensity={3} distance={5} />
      </group>

      {/* Reduced sparkles */}
      <Sparkles count={40} scale={12} size={1.5} speed={0.3} color="#00e5ff" opacity={0.3} />

      {/* 2 floating shapes instead of 3 */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[3, 1.5, -2]}>
          <octahedronGeometry args={[0.15]} />
          <meshPhysicalMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} transparent opacity={0.6} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[-3, -1, -3]}>
          <icosahedronGeometry args={[0.12]} />
          <meshPhysicalMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} transparent opacity={0.5} />
        </mesh>
      </Float>

      {/* Bloom only - removed ChromaticAberration and Vignette */}
      <EffectComposer>
        <Bloom intensity={1.0} luminanceThreshold={0.3} luminanceSmoothing={0.9} mipmapBlur />
      </EffectComposer>
    </>
  );
}

export default function HeroSceneWrapper() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        dpr={[1, 1.5]}
        frameloop="always"
      >
        <HeroScene />
      </Canvas>
    </div>
  );
}
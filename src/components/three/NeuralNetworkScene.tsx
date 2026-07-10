'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

function NeuralNode({ position, index }: { position: [number, number, number]; index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const pulse = 0.7 + Math.sin(t * 2.5 + index * 0.8) * 0.3;
    ref.current.scale.setScalar(pulse);
    if (glowRef.current) {
      glowRef.current.scale.setScalar(pulse * 2.5);
      (glowRef.current.material as THREE.MeshStandardMaterial).opacity = 0.15 + Math.sin(t * 2 + index) * 0.1;
    }
  });

  return (
    <group position={position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={2}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={1}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function DataPulse({ start, end, delay }: { start: THREE.Vector3; end: THREE.Vector3; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const dir = useMemo(() => end.clone().sub(start), [start, end]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime + delay) % 2) / 2;
    const pos = start.clone().add(dir.clone().multiplyScalar(t));
    ref.current.position.copy(pos);
    (ref.current.material as THREE.MeshStandardMaterial).opacity = Math.sin(t * Math.PI) * 0.8;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshStandardMaterial
        color="#a855f7"
        emissive="#a855f7"
        emissiveIntensity={3}
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function NeuralNetworkScene({ scale = 0.7 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, connections, pulses } = useMemo(() => {
    const nodesList: { pos: [number, number, number]; index: number }[] = [];
    const connectionsList: { start: THREE.Vector3; end: THREE.Vector3; delay: number }[] = [];
    const pulsesList: { start: THREE.Vector3; end: THREE.Vector3; delay: number }[] = [];

    const layers = [0, 1.8, 3.6, 5.4];
    const nodesPerLayer = [4, 7, 7, 3];
    let allPositions: [number, number, number][] = [];

    layers.forEach((x, layerIdx) => {
      const count = nodesPerLayer[layerIdx];
      for (let i = 0; i < count; i++) {
        const y = ((i - (count - 1) / 2) * 0.55);
        const z = (Math.random() - 0.5) * 0.4;
        const pos: [number, number, number] = [x - 2.7, y, z];
        allPositions.push(pos);
        nodesList.push({ pos, index: allPositions.length - 1 });
      }
    });

    let nodeIdx = 0;
    let pulseCount = 0;
    for (let l = 0; l < layers.length - 1; l++) {
      const currCount = nodesPerLayer[l];
      const nextCount = nodesPerLayer[l + 1];
      for (let i = 0; i < currCount; i++) {
        const connectCount = Math.min(4, nextCount);
        for (let j = 0; j < connectCount; j++) {
          const targetIdx = nodeIdx + currCount + Math.floor(j * nextCount / connectCount);
          if (targetIdx < allPositions.length) {
            const start = new THREE.Vector3(...allPositions[nodeIdx + i]);
            const end = new THREE.Vector3(...allPositions[targetIdx]);
            connectionsList.push({ start, end, delay: 0 });
            if (pulseCount < 12) {
              pulsesList.push({ start, end, delay: pulseCount * 0.3 });
              pulseCount++;
            }
          }
        }
      }
      nodeIdx += currCount;
    }

    return { nodes: nodesList, connections: connectionsList, pulses: pulsesList };
  }, []);

  const linePositions = useMemo(() => {
    const positions: number[] = [];
    connections.forEach(c => {
      positions.push(c.start.x, c.start.y, c.start.z, c.end.x, c.end.y, c.end.z);
    });
    return new Float32Array(positions);
  }, [connections]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.2;
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]} scale={scale}>
      {/* Nodes */}
      {nodes.map((node) => (
        <NeuralNode key={node.index} position={node.pos} index={node.index} />
      ))}

      {/* Connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#0a4f7a" transparent opacity={0.25} />
      </lineSegments>

      {/* Data pulses traveling along connections */}
      {pulses.map((pulse, i) => (
        <DataPulse key={i} start={pulse.start} end={pulse.end} delay={pulse.delay} />
      ))}

      {/* Ambient lights for the network */}
      <pointLight position={[0, 0, 2]} color="#00e5ff" intensity={1} distance={8} />
      <pointLight position={[0, 0, -2]} color="#a855f7" intensity={0.5} distance={6} />

      <EffectComposer>
        <Bloom intensity={1.5} luminanceThreshold={0.3} luminanceSmoothing={0.9} mipmapBlur />
      </EffectComposer>
    </group>
  );
}
'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralNode({ position, connections }: { position: [number, number, number]; connections: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.scale.setScalar(0.8 + Math.sin(t * 2 + connections) * 0.3);
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshStandardMaterial
        color="#00FFFF"
        emissive="#00FFFF"
        emissiveIntensity={1}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

export default function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.LineSegments>(null);

  const { nodes, linePositions } = useMemo(() => {
    const nodes: [number, number, number][] = [];
    const positions: number[] = [];
    const layers = [0, 1.5, 3, 4.5];
    const nodesPerLayer = [4, 6, 6, 3];

    layers.forEach((x, layerIdx) => {
      const count = nodesPerLayer[layerIdx];
      for (let i = 0; i < count; i++) {
        const y = ((i - (count - 1) / 2) * 0.6);
        const z = (Math.random() - 0.5) * 0.5;
        nodes.push([x - 2.25, y, z]);
      }
    });

    let nodeIdx = 0;
    for (let l = 0; l < layers.length - 1; l++) {
      const currCount = nodesPerLayer[l];
      const nextCount = nodesPerLayer[l + 1];
      for (let i = 0; i < currCount; i++) {
        const connectCount = Math.min(3, nextCount);
        for (let j = 0; j < connectCount; j++) {
          const targetIdx = nodeIdx + currCount + Math.floor(j * nextCount / connectCount);
          if (targetIdx < nodes.length) {
            positions.push(
              nodes[nodeIdx + i][0], nodes[nodeIdx + i][1], nodes[nodeIdx + i][2],
              nodes[targetIdx][0], nodes[targetIdx][1], nodes[targetIdx][2],
            );
          }
        }
      }
      nodeIdx += currCount;
    }

    return { nodes, linePositions: new Float32Array(positions) };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]} scale={0.8}>
      {nodes.map((pos, i) => (
        <NeuralNode key={i} position={pos} connections={i * 0.5} />
      ))}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#0088FF" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}
'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

interface SkillDef {
  name: string;
  color: string;
  size: number;
  angle: number;
  label: boolean;
}

interface OrbitDef {
  radius: number;
  color: string;
  category: string;
  tiltX: number;
  tiltZ: number;
  speed: number;
  skills: SkillDef[];
}

const ORBITS: OrbitDef[] = [
  {
    radius: 1.6, color: '#00e5ff', category: 'Core',
    tiltX: 0.25, tiltZ: 0.1, speed: 0.18,
    skills: [
      { name: 'System Design', color: '#00e5ff', size: 0.11, angle: 0, label: true },
      { name: 'Full Stack Dev', color: '#00e5ff', size: 0.11, angle: Math.PI, label: true },
    ],
  },
  {
    radius: 2.3, color: '#00d4aa', category: 'Software',
    tiltX: 0.55, tiltZ: -0.2, speed: 0.12,
    skills: [
      { name: 'React', color: '#00d4aa', size: 0.075, angle: 0, label: true },
      { name: 'Next.js', color: '#00d4aa', size: 0.075, angle: 1.05, label: true },
      { name: 'TypeScript', color: '#00d4aa', size: 0.075, angle: 2.09, label: true },
      { name: 'Python', color: '#00d4aa', size: 0.07, angle: 3.14, label: true },
      { name: 'Node.js', color: '#00d4aa', size: 0.06, angle: 4.19, label: false },
      { name: 'JavaScript', color: '#00d4aa', size: 0.06, angle: 5.24, label: false },
    ],
  },
  {
    radius: 2.9, color: '#10b981', category: 'Electronics',
    tiltX: -0.35, tiltZ: 0.45, speed: 0.09,
    skills: [
      { name: 'Embedded Systems', color: '#10b981', size: 0.075, angle: 0, label: true },
      { name: 'Circuit Design', color: '#10b981', size: 0.075, angle: 1.57, label: true },
      { name: 'Signal Processing', color: '#10b981', size: 0.06, angle: 3.14, label: false },
      { name: 'Microprocessors', color: '#10b981', size: 0.06, angle: 4.71, label: false },
    ],
  },
  {
    radius: 3.5, color: '#f97316', category: 'PCB Design',
    tiltX: 0.7, tiltZ: 0.3, speed: 0.07,
    skills: [
      { name: 'KiCad', color: '#f97316', size: 0.075, angle: 0, label: true },
      { name: 'Altium', color: '#f97316', size: 0.075, angle: 1.57, label: true },
      { name: 'EasyEDA', color: '#f97316', size: 0.06, angle: 3.14, label: false },
      { name: 'Multi-Layer PCB', color: '#f97316', size: 0.06, angle: 4.71, label: false },
    ],
  },
  {
    radius: 4.0, color: '#a855f7', category: 'VLSI',
    tiltX: -0.55, tiltZ: -0.35, speed: 0.055,
    skills: [
      { name: 'Verilog HDL', color: '#a855f7', size: 0.075, angle: 0, label: true },
      { name: 'FPGA', color: '#a855f7', size: 0.075, angle: 1.57, label: true },
      { name: 'CMOS Design', color: '#a855f7', size: 0.06, angle: 3.14, label: false },
      { name: 'ASIC Flow', color: '#a855f7', size: 0.06, angle: 4.71, label: false },
    ],
  },
  {
    radius: 4.5, color: '#ec4899', category: 'AI / ML',
    tiltX: 0.45, tiltZ: 0.65, speed: 0.04,
    skills: [
      { name: 'Machine Learning', color: '#ec4899', size: 0.075, angle: 0, label: true },
      { name: 'Deep Learning', color: '#ec4899', size: 0.065, angle: 2.09, label: true },
      { name: 'LLMs', color: '#ec4899', size: 0.06, angle: 4.19, label: false },
    ],
  },
];

function Sun() {
  const coreRef = useRef<THREE.Mesh>(null);
  const innerGlowRef = useRef<THREE.Mesh>(null);
  const outerGlowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 2) * 0.04;
      coreRef.current.scale.setScalar(s);
    }
    if (innerGlowRef.current) {
      const s = 1 + Math.sin(t * 1.5 + 0.5) * 0.06;
      innerGlowRef.current.scale.setScalar(s);
    }
    if (outerGlowRef.current) {
      const s = 1 + Math.sin(t * 1.0 + 1.0) * 0.08;
      outerGlowRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      {/* Bright core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#00e5ff"
          emissiveIntensity={2.5}
          toneMapped={false}
        />
      </mesh>
      {/* Inner corona */}
      <mesh ref={innerGlowRef}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={1.2}
          transparent
          opacity={0.12}
          toneMapped={false}
        />
      </mesh>
      {/* Outer corona */}
      <mesh ref={outerGlowRef}>
        <sphereGeometry args={[0.85, 12, 12]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={0.6}
          transparent
          opacity={0.04}
          toneMapped={false}
        />
      </mesh>
      {/* Sun light */}
      <pointLight color="#00e5ff" intensity={6} distance={14} decay={2} />
      <pointLight color="#ffffff" intensity={2} distance={6} decay={2} />
    </group>
  );
}

function OrbitSystem({ config }: { config: OrbitDef }) {
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    config.skills.forEach((skill, i) => {
      const node = groupRefs.current[i];
      if (!node) return;
      const a = skill.angle + t * config.speed;
      node.position.set(
        config.radius * Math.cos(a),
        Math.sin(a * 2.5 + i * 1.3) * 0.06,
        config.radius * Math.sin(a),
      );
    });
    if (ringRef.current) {
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.15 + Math.sin(t * 0.4 + config.radius) * 0.05;
    }
  });

  return (
    <group rotation={[config.tiltX, 0, config.tiltZ]}>
      {/* Orbital ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[config.radius, 0.005, 4, 128]} />
        <meshBasicMaterial color={config.color} transparent opacity={0.15} />
      </mesh>

      {/* Skill nodes */}
      {config.skills.map((skill, i) => (
        <group key={skill.name} ref={(el) => { groupRefs.current[i] = el; }}>
          <mesh>
            <sphereGeometry args={[skill.size, 12, 12]} />
            <meshStandardMaterial
              color={skill.color}
              emissive={skill.color}
              emissiveIntensity={1.2}
              toneMapped={false}
            />
          </mesh>
          {skill.label && (
            <Html
              center
              sprite
              style={{ pointerEvents: 'none', userSelect: 'none' }}
              distanceFactor={9}
            >
              <div
                style={{
                  color: skill.color,
                  fontSize: '10px',
                  fontWeight: 600,
                  fontFamily: "'Inter', sans-serif",
                  whiteSpace: 'nowrap',
                  textShadow: `0 0 8px ${skill.color}, 0 0 16px ${skill.color}40`,
                  opacity: 0.92,
                  letterSpacing: '0.03em',
                }}
              >
                {skill.name}
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

function SkillGalaxyContent() {
  const sceneRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (sceneRef.current) {
      sceneRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <>
      <ambientLight intensity={0.08} />
      <Sun />
      <group ref={sceneRef}>
        {ORBITS.map((orbit) => (
          <OrbitSystem key={orbit.category} config={orbit} />
        ))}
      </group>
      <EffectComposer>
        <Bloom
          intensity={1.4}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}

export default function SkillGalaxySceneWrapper() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 3, 10], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        dpr={[1, 1.5]}
        frameloop="always"
      >
        <SkillGalaxyContent />
      </Canvas>
    </div>
  );
}
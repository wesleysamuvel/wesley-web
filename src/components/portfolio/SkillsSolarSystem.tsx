'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, useInView } from 'framer-motion';
import * as THREE from 'three';

const planets = [
  {
    name: 'Software',
    color: '#00FFFF',
    orbitRadius: 2.2,
    size: 0.2,
    speed: 0.6,
    skills: ['Python', 'Java', 'SQL', 'JavaScript', 'React', 'Git'],
  },
  {
    name: 'Electronics',
    color: '#00FF88',
    orbitRadius: 3.2,
    size: 0.25,
    speed: 0.45,
    skills: ['Analog', 'Digital', 'Microprocessors', 'DSP', 'Comm Systems'],
  },
  {
    name: 'PCB Design',
    color: '#F59E0B',
    orbitRadius: 4.2,
    size: 0.22,
    speed: 0.35,
    skills: ['Schematic', 'Layout', 'Routing', 'Mfg Files', 'Testing'],
  },
  {
    name: 'VLSI',
    color: '#A855F7',
    orbitRadius: 5.2,
    size: 0.28,
    speed: 0.28,
    skills: ['Verilog HDL', 'CMOS', 'FPGA', 'ASIC', 'Timing'],
  },
  {
    name: 'AI',
    color: '#FF0080',
    orbitRadius: 6.2,
    size: 0.18,
    speed: 0.2,
    skills: ['Machine Learning', 'Prompt Eng', 'Deep Learning', 'Neural Nets'],
  },
];

function Sun() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.1;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="#00FFFF" emissive="#00FFFF" emissiveIntensity={2} transparent opacity={0.9} />
    </mesh>
  );
}

function Planet({ radius, speed, color, size }: { radius: number; speed: number; color: string; size: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const angleRef = useRef(Math.random() * Math.PI * 2);

  useFrame((state) => {
    if (!ref.current) return;
    angleRef.current += speed * 0.005;
    ref.current.position.x = Math.cos(angleRef.current) * radius;
    ref.current.position.z = Math.sin(angleRef.current) * radius;
    ref.current.position.y = Math.sin(angleRef.current * 2) * 0.2;
  });

  return (
    <group>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.01, radius + 0.01, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
      {/* Planet */}
      <mesh ref={ref}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

function SolarSystemScene() {
  return (
    <>
      <ambientLight intensity={0.05} />
      <pointLight position={[0, 0, 0]} color="#00FFFF" intensity={3} distance={15} />
      <Sun />
      {planets.map((p) => (
        <Planet key={p.name} radius={p.orbitRadius} speed={p.speed} color={p.color} size={p.size} />
      ))}
    </>
  );
}

export default function SkillsSolarSystem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [activePlanet, setActivePlanet] = useState<string | null>(null);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] text-cyan-400/60 uppercase mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Capabilities
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Skill <span className="neon-text-cyan">Universe</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            An entire solar system of expertise. Each planet represents a domain of mastery orbiting the core.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* 3D Solar System */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-[400px] md:h-[500px] rounded-2xl overflow-hidden"
            style={{ background: 'radial-gradient(circle at center, rgba(0,255,255,0.03), transparent)' }}
          >
            <Canvas camera={{ position: [0, 6, 10], fov: 50 }}>
              <SolarSystemScene />
            </Canvas>
          </motion.div>

          {/* Planet details */}
          <div className="space-y-3">
            {planets.map((planet, i) => (
              <motion.div
                key={planet.name}
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                onMouseEnter={() => setActivePlanet(planet.name)}
                onMouseLeave={() => setActivePlanet(null)}
                className="glass-card p-4 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full pulse-glow"
                      style={{ background: planet.color, boxShadow: `0 0 10px ${planet.color}44` }}
                    />
                    <span className="font-bold text-sm text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                      {planet.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{planet.skills.length} skills</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {planet.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded-full border transition-all duration-300"
                      style={{
                        borderColor: `${planet.color}33`,
                        color: activePlanet === planet.name ? planet.color : '#888',
                        background: activePlanet === planet.name ? `${planet.color}15` : 'transparent',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
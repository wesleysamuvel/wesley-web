'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function PCBModel() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  const traces = Array.from({ length: 30 }, (_, i) => {
    const x = (Math.random() - 0.5) * 3;
    const z = (Math.random() - 0.5) * 3;
    const angle = Math.random() * Math.PI;
    const len = 0.3 + Math.random() * 0.8;
    return { x, z, angle, len, i };
  });

  const components = Array.from({ length: 12 }, (_, i) => ({
    x: (Math.random() - 0.5) * 2.2,
    z: (Math.random() - 0.5) * 2.2,
    size: 0.06 + Math.random() * 0.1,
    i,
  }));

  return (
    <group ref={groupRef}>
      {/* PCB Board */}
      <mesh>
        <boxGeometry args={[3.2, 0.06, 3.2]} />
        <meshStandardMaterial color="#0D47A1" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Copper ground plane visible through board */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[3, 0.02, 3]} />
        <meshStandardMaterial color="#B8860B" metalness={0.9} roughness={0.3} transparent opacity={0.5} />
      </mesh>

      {/* Traces */}
      {traces.map((t) => {
        const x1 = t.x;
        const z1 = t.z;
        const x2 = x1 + Math.cos(t.angle) * t.len;
        const z2 = z1 + Math.sin(t.angle) * t.len;
        const points = [new THREE.Vector3(x1, 0.04, z1), new THREE.Vector3(x2, 0.04, z2)];
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <primitive key={t.i} object={new THREE.Line(geo)}>
            <lineBasicMaterial color="#00FFFF" transparent opacity={0.4} />
          </primitive>
        );
      })}

      {/* Components (SMD pads) */}
      {components.map((c) => (
        <mesh key={c.i} position={[c.x, 0.06, c.z]}>
          <boxGeometry args={[c.size * 2, 0.04, c.size]} />
          <meshStandardMaterial
            color="#333"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Via holes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const r = 0.5;
        return (
          <mesh key={`via-${i}`} position={[Math.cos(angle) * r, 0.04, Math.sin(angle) * r]}>
            <cylinderGeometry args={[0.04, 0.04, 0.06, 8]} />
            <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
          </mesh>
        );
      })}

      {/* Edge glow */}
      <pointLight position={[0, 0.3, 0]} color="#00FFFF" intensity={1} distance={4} />
    </group>
  );
}

const pcbSkills = [
  'PCB Layout Design', 'Signal Routing', 'Power Management',
  'Embedded Hardware', 'Schematic Capture', 'Prototype Development', 'Manufacturing Preparation',
];

export default function PCBLab() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] text-yellow-400/60 uppercase mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Hardware Engineering
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            PCB <span className="neon-text-gold">Laboratory</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D PCB Model */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[400px] rounded-2xl overflow-hidden"
            style={{ background: 'radial-gradient(circle at center, rgba(245,158,11,0.03), transparent)' }}
          >
            <Canvas camera={{ position: [2, 3, 4], fov: 45 }}>
              <ambientLight intensity={0.1} />
              <pointLight position={[5, 5, 5]} color="#F59E0B" intensity={0.5} />
              <PCBModel />
            </Canvas>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            <div className="glass-card p-6 neon-border-cyan" style={{ borderColor: 'rgba(245, 158, 11, 0.2)' }}>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                A realistic interactive PCB model. Rotate to inspect copper routing, ground planes,
                SMD components, and via structures. Every trace follows real-world design rules.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pcbSkills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                    className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-yellow-400/5"
                  >
                    <div className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span className="text-sm text-gray-300">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="glass-card p-6">
              <p className="text-xs tracking-widest text-yellow-400/60 uppercase mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Tools
              </p>
              <div className="flex flex-wrap gap-3">
                {['KiCad', 'Altium Designer', 'EasyEDA', 'AutoCAD', 'LTSpice'].map((tool) => (
                  <span key={tool} className="px-3 py-1.5 text-xs rounded-lg border border-yellow-400/20 text-yellow-400/80 hover:bg-yellow-400/10 cursor-pointer transition-colors">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
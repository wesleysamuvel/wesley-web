'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function SiliconWafer() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.15;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
  });

  return (
    <group ref={ref}>
      {/* Wafer base */}
      <mesh>
        <cylinderGeometry args={[2, 2, 0.05, 64]} />
        <meshStandardMaterial color="#1A1A3E" metalness={0.95} roughness={0.05} />
      </mesh>

      {/* Wafer flat (notch) */}
      <mesh position={[1.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.5, 0.06, 0.3]} />
        <meshStandardMaterial color="#0A0A1A" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Die grid patterns */}
      {Array.from({ length: 60 }).map((_, i) => {
        const angle = (i / 60) * Math.PI * 2;
        const r = 0.5 + (i % 4) * 0.35;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        if (x * x + z * z > 3.5) return null;
        return (
          <mesh key={i} position={[x, 0.04, z]}>
            <boxGeometry args={[0.15, 0.02, 0.15]} />
            <meshStandardMaterial
              color="#A855F7"
              emissive="#A855F7"
              emissiveIntensity={0.3 + Math.sin(i) * 0.2}
              transparent
              opacity={0.6}
            />
          </mesh>
        );
      })}

      {/* Circuit detail on one die (zoomed in representation) */}
      {Array.from({ length: 20 }).map((_, i) => {
        const x = (Math.random() - 0.5) * 0.3 + 1;
        const z = (Math.random() - 0.5) * 0.3;
        const x2 = x + (Math.random() - 0.5) * 0.15;
        const z2 = z + (Math.random() - 0.5) * 0.15;
        const points = [new THREE.Vector3(x, 0.06, z), new THREE.Vector3(x2, 0.06, z2)];
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <primitive key={`c-${i}`} object={new THREE.Line(geo)}>
            <lineBasicMaterial color="#A855F7" transparent opacity={0.5} />
          </primitive>
        );
      })}

      <pointLight position={[0, 0.5, 0]} color="#A855F7" intensity={1.5} distance={6} />
    </group>
  );
}

const vlsiSkills = [
  'RTL Design', 'Verilog', 'FPGA Design', 'ASIC Flow',
  'Timing Analysis', 'Low Power Design', 'Verification', 'Semiconductor Manufacturing',
];

export default function VLSILab() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] text-purple-400/60 uppercase mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Semiconductor Design
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            VLSI <span style={{ color: '#A855F7', textShadow: '0 0 7px #A855F7, 0 0 20px #A855F744' }}>Laboratory</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 order-2 lg:order-1"
          >
            <div className="glass-card p-6" style={{ borderColor: 'rgba(168, 85, 247, 0.2)' }}>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                A rotating silicon wafer showcasing die patterns, circuit routing, and standard cell structures.
                This represents the pinnacle of semiconductor engineering — where logic gates become intelligent systems.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {vlsiSkills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                    className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-purple-400/5"
                  >
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="text-sm text-gray-300">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Design Flow */}
            <div className="glass-card p-6">
              <p className="text-xs tracking-widest text-purple-400/60 uppercase mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                ASIC Design Flow
              </p>
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {['Spec', 'RTL', 'Verify', 'Synth', 'Place', 'Route', 'Timing', 'GDSII'].map((step, i) => (
                  <div key={step} className="flex items-center shrink-0">
                    <div className="px-3 py-1.5 text-xs rounded-lg border border-purple-400/20 text-purple-300/80">
                      {step}
                    </div>
                    {i < 7 && <div className="w-4 h-px bg-purple-400/20 mx-1" />}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 3D Wafer */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-[400px] rounded-2xl overflow-hidden order-1 lg:order-2"
            style={{ background: 'radial-gradient(circle at center, rgba(168,85,247,0.03), transparent)' }}
          >
            <Canvas camera={{ position: [2, 3, 4], fov: 45 }}>
              <ambientLight intensity={0.1} />
              <pointLight position={[5, 5, 5]} color="#A855F7" intensity={0.5} />
              <SiliconWafer />
            </Canvas>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleField from '@/components/three/ParticleField';
import ProcessorChip from '@/components/three/ProcessorChip';

export default function CinematicIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1500);
    const t2 = setTimeout(() => setPhase(2), 3000);
    const t3 = setTimeout(() => setShowName(true), 4000);
    const t4 = setTimeout(() => onComplete(), 6000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.1} />
        <pointLight position={[5, 5, 5]} color="#00FFFF" intensity={0.5} />
        <pointLight position={[-5, -5, 5]} color="#A855F7" intensity={0.3} />
        <Stars radius={50} depth={50} count={1000} factor={2} saturation={0} fade speed={1} />

        {phase >= 0 && <ParticleField count={1500} radius={12} />}
        {phase >= 1 && <ProcessorChip scale={1.5} />}

        {phase >= 1 && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 3}
          />
        )}
      </Canvas>

      <AnimatePresence>
        {showName && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: 'easeInOut' }}
              className="h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mb-8 max-w-2xl"
            />
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.3em] neon-text-cyan"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              WESLEY SAMUVEL
            </h1>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-8 max-w-2xl"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-6 text-cyan-300/70 text-sm md:text-base tracking-[0.5em] uppercase"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Digital Engineering Portfolio
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-cyan-400/40 flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 rounded-full bg-cyan-400" />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
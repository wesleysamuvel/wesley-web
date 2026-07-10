'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import dynamic from 'next/dynamic';

const HeroSceneWrapper = dynamic(
  () => import('@/components/three/HeroScene'),
  { ssr: false }
);

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.7], [0, -50]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
    >
      {/* 3D Background */}
      <HeroSceneWrapper />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(0, 229, 255, 0.04) 0%, transparent 60%)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[400px]"
          style={{ background: 'linear-gradient(to top, #030712 0%, transparent 100%)' }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-[200px]"
          style={{ background: 'linear-gradient(to bottom, #030712 0%, transparent 100%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={mounted ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00e5ff]/20 bg-[#00e5ff]/[0.04] backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse" />
            <span className="text-[11px] font-mono font-medium text-[#00e5ff] tracking-wider uppercase">
              Available for Opportunities
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={mounted ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-6"
        >
          <span className="text-white">Wesley</span>
          <br />
          <span className="shimmer-text">Samuvel</span>
        </motion.h1>

        {/* Roles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4 mb-6"
        >
          {[
            { text: 'Full-Stack Developer', color: '#00e5ff' },
            { text: 'Electronics Engineer', color: '#f97316' },
            { text: 'PCB Designer', color: '#00d4aa' },
            { text: 'VLSI Enthusiast', color: '#a855f7' },
          ].map((role) => (
            <span
              key={role.text}
              className="text-xs md:text-sm font-medium px-3 py-1.5 rounded-full border backdrop-blur-sm"
              style={{
                color: role.color,
                borderColor: `${role.color}25`,
                background: `${role.color}08`,
              }}
            >
              {role.text}
            </span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-[#64748b] text-sm md:text-base max-w-xl leading-relaxed mb-12"
        >
          Bridging the gap between{' '}
          <span className="text-[#00e5ff] font-medium">software intelligence</span> and{' '}
          <span className="text-[#f97316] font-medium">hardware innovation</span>.
          Building systems from silicon to cloud.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] font-mono text-[#475569] tracking-widest uppercase">Scroll</span>
            <div className="w-5 h-9 rounded-full border border-white/10 flex justify-center pt-2">
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3], y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-2 rounded-full bg-[#00e5ff]"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
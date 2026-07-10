'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import PCBScene from '@/components/three/PCBScene';
import WaferScene from '@/components/three/WaferScene';

const pcbSkills = [
  { name: 'Schematic Design', desc: 'Complete circuit schematics from concept to production-ready documentation with proper component selection and design rule compliance.' },
  { name: 'Multi-Layer Layout', desc: '4-6 layer board layout with proper stackup design, impedance control, and signal integrity optimization for high-speed circuits.' },
  { name: 'Signal Routing', desc: 'High-speed differential pair routing, controlled impedance traces, length matching, and EMC-conscious layout practices.' },
  { name: 'Power Distribution', desc: 'Voltage regulator integration, power plane design, decoupling capacitor placement, and thermal management strategies.' },
  { name: 'Manufacturing Output', desc: 'Gerber file generation with proper aperture definitions, BOM creation, pick-and-place coordinates, and DRC verification.' },
  { name: 'Hardware Validation', desc: 'Oscilloscope probing, signal integrity measurements, continuity testing, thermal imaging, and functional verification protocols.' },
];

const vlsiSkills = [
  { name: 'RTL Design', desc: 'Verilog HDL coding for complex combinational and sequential logic, including FSMs, pipelined architectures, and protocol controllers.' },
  { name: 'FPGA Prototyping', desc: 'Xilinx/Intel FPGA development with timing closure, resource optimization, and hardware-software co-design methodologies.' },
  { name: 'CMOS Circuits', desc: 'Transistor-level circuit design for logic gates, standard cells, and analog blocks with focus on area, power, and speed tradeoffs.' },
  { name: 'ASIC Design Flow', desc: 'Complete flow from RTL to GDSII: logic synthesis, place and route, design rule checking, and layout versus schematic verification.' },
  { name: 'Static Timing Analysis', desc: 'Setup/hold time verification, clock tree synthesis, multi-clock domain crossings, and timing closure under PVT corners.' },
  { name: 'Functional Verification', desc: 'Testbench development with SystemVerilog, constrained random verification, coverage-driven methodology, and assertion-based verification.' },
];

function PremiumSkillCard({ name, desc, color, delay, index }: { name: string; desc: string; color: string; delay: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative p-5 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.08] transition-all duration-500 cursor-default overflow-hidden"
    >
      {/* Top accent */}
      <div className="absolute top-0 left-0 w-full h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${color}30, transparent)` }}
      />

      <div className="flex items-start gap-3.5">
        <div className="shrink-0 mt-1">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: `${color}08`, border: `1px solid ${color}15` }}>
            <span className="text-[10px] font-mono font-bold" style={{ color }}>
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white mb-1.5 tracking-tight">{name}</h4>
          <p className="text-[12px] text-[#64748b] leading-relaxed">{desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function EngineeringSections() {
  const pcbRef = useRef<HTMLElement>(null);
  const vlsiRef = useRef<HTMLElement>(null);
  const pcbInView = useInView(pcbRef, { once: true, margin: '-80px' });
  const vlsiInView = useInView(vlsiRef, { once: true, margin: '-80px' });

  const pcbScroll = useScroll({ target: pcbRef, offset: ['start end', 'end start'] });
  const pcbBgY = useTransform(pcbScroll.scrollYProgress, [0, 1], [40, -40]);
  const vlsiScroll = useScroll({ target: vlsiRef, offset: ['start end', 'end start'] });
  const vlsiBgY = useTransform(vlsiScroll.scrollYProgress, [0, 1], [40, -40]);

  return (
    <>
      {/* PCB Section */}
      <section id="pcb" ref={pcbRef} className="relative py-32 md:py-44 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            y: pcbBgY,
            background: 'radial-gradient(circle, rgba(249, 115, 22, 0.03) 0%, transparent 60%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* 3D PCB */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={pcbInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] md:h-[500px] order-2 lg:order-1"
            >
              {pcbInView && (
              <Canvas
                camera={{ position: [0, 3, 4], fov: 45 }}
                gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
                dpr={[1, 1.25]}
                frameloop="always"
                style={{ background: 'transparent' }}
              >
                <PCBScene scale={1.2} />
              </Canvas>
              )}
              {/* Reflection overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
                style={{ background: 'linear-gradient(to top, #030712 0%, transparent 100%)' }}
              />
            </motion.div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={pcbInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mb-8"
              >
                <p className="section-label mb-4" style={{ color: '#f97316' }}>
                  <span style={{ color: '#f97316' }}>/</span> Hardware Engineering
                </p>
                <h2 className="section-heading">PCB Design Lab</h2>
                <p className="text-[#64748b] text-sm md:text-base mt-4 max-w-md leading-relaxed">
                  From schematic capture to manufacturing-ready files. Designing boards for embedded systems, IoT, and custom hardware with professional-grade tooling.
                </p>
              </motion.div>

              {/* Tools bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={pcbInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-wrap gap-2 mb-10"
              >
                {['KiCad', 'Altium Designer', 'EasyEDA', 'AutoCAD', 'LTSpice'].map((tool) => (
                  <span key={tool} className="text-[11px] font-mono px-3 py-1.5 rounded-lg bg-[#f97316]/[0.06] text-[#f97316] border border-[#f97316]/[0.12]">
                    {tool}
                  </span>
                ))}
              </motion.div>

              <div className="grid sm:grid-cols-2 gap-3">
                {pcbSkills.map((skill, i) => (
                  <PremiumSkillCard key={skill.name} {...skill} color="#f97316" delay={0.25 + i * 0.06} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#a855f7]/[0.1] to-transparent" />
      </div>

      {/* VLSI Section */}
      <section id="vlsi" ref={vlsiRef} className="relative py-32 md:py-44 overflow-hidden">
        <motion.div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            y: vlsiBgY,
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.03) 0%, transparent 60%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={vlsiInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mb-8"
              >
                <p className="section-label mb-4" style={{ color: '#a855f7' }}>
                  <span style={{ color: '#a855f7' }}>/</span> Semiconductor Design
                </p>
                <h2 className="section-heading">VLSI Engineering</h2>
                <p className="text-[#64748b] text-sm md:text-base mt-4 max-w-md leading-relaxed">
                  Exploring the fundamentals of chip design — from RTL to silicon. Understanding the complete ASIC design flow used in modern semiconductor manufacturing.
                </p>
              </motion.div>

              {/* ASIC Flow bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={vlsiInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-2 overflow-x-auto pb-4 mb-10"
              >
                {['Spec', 'RTL', 'Verify', 'Synth', 'Place', 'Route', 'Timing', 'GDSII'].map((step, i) => (
                  <div key={step} className="flex items-center shrink-0">
                    <span className="text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg bg-[#a855f7]/[0.06] text-[#a855f7] border border-[#a855f7]/[0.12]">
                      {step}
                    </span>
                    {i < 7 && (
                      <div className="w-5 h-px mx-1.5"
                        style={{ background: 'linear-gradient(90deg, #a855f720, #a855f708)' }}
                      />
                    )}
                  </div>
                ))}
              </motion.div>

              <div className="grid sm:grid-cols-2 gap-3">
                {vlsiSkills.map((skill, i) => (
                  <PremiumSkillCard key={skill.name} {...skill} color="#a855f7" delay={0.25 + i * 0.06} index={i} />
                ))}
              </div>
            </div>

            {/* 3D Wafer */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={vlsiInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] md:h-[500px]"
            >
              {vlsiInView && (
              <Canvas
                camera={{ position: [0, 3, 4], fov: 45 }}
                gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
                dpr={[1, 1.25]}
                frameloop="always"
                style={{ background: 'transparent' }}
              >
                <WaferScene scale={0.7} />
              </Canvas>
              )}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
                style={{ background: 'linear-gradient(to top, #030712 0%, transparent 100%)' }}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
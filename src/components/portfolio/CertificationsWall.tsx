'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const certs = [
  { name: 'Python Programming', org: 'Coursera / NPTEL', year: '2023', color: '#00e5ff', desc: 'Comprehensive Python programming including data structures, algorithms, OOP, and file handling.' },
  { name: 'Full-Stack Web Dev', org: 'Udemy Academy', year: '2023', color: '#3b82f6', desc: 'End-to-end web development covering frontend frameworks, backend APIs, databases, and deployment.' },
  { name: 'React & Next.js', org: 'Professional Certification', year: '2024', color: '#00d4aa', desc: 'Advanced React patterns, Next.js App Router, server components, and production deployment strategies.' },
  { name: 'PCB Design', org: 'Technical Workshop', year: '2024', color: '#f97316', desc: 'Practical PCB design methodology from schematic to manufacturing with hands-on board fabrication.' },
  { name: 'VLSI Design', org: 'NPTEL / IIT', year: '2024', color: '#a855f7', desc: 'VLSI fundamentals covering CMOS design, Verilog HDL, synthesis, and physical design methodology.' },
  { name: 'Database Systems', org: 'University Course', year: '2024', color: '#ec4899', desc: 'Relational database design, SQL optimization, normalization theory, and distributed database concepts.' },
];

function CertCard({ cert, index }: { cert: typeof certs[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.08 + index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative cursor-default"
    >
      <div
        className="relative p-5 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 overflow-hidden"
        style={{
          boxShadow: isHovered ? `0 0 40px -10px ${cert.color}15` : 'none',
          borderColor: isHovered ? `${cert.color}20` : 'rgba(255, 255, 255, 0.04)',
        }}
      >
        {/* Crystal glow effect on hover */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${cert.color}08 0%, transparent 50%)`,
            }}
          />
        )}

        {/* Icon */}
        <div className="relative z-10">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
            style={{
              background: `linear-gradient(135deg, ${cert.color}10, ${cert.color}05)`,
              border: `1px solid ${cert.color}15`,
              boxShadow: isHovered ? `0 0 20px ${cert.color}10` : 'none',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={cert.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 15l-2 5 2-1 2 1-2-5z" />
              <circle cx="12" cy="9" r="6" />
            </svg>
          </div>

          <h3 className="text-sm font-bold text-white mb-1 tracking-tight">{cert.name}</h3>
          <p className="text-[11px] text-[#64748b] mb-2">{cert.org}</p>

          {/* Description - shows on hover */}
          <motion.p
            initial={false}
            animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-[11px] text-[#94a3b8] leading-relaxed overflow-hidden"
          >
            {cert.desc}
          </motion.p>

          <div className="flex items-center justify-between mt-3">
            <span className="text-[10px] font-mono text-[#475569]">{cert.year}</span>
            <motion.div
              animate={{ width: isHovered ? 24 : 12 }}
              className="h-px"
              style={{ background: cert.color, opacity: 0.4 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CertificationsWall() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="certs" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 grid-bg-fine pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="section-label mb-4">
            <span className="text-[#f59e0b]">/</span> Credentials
          </p>
          <h2 className="section-heading">Certifications</h2>
          <p className="text-[#64748b] text-sm md:text-base mt-4 max-w-xl">
            Verified credentials from recognized platforms and institutions, demonstrating continuous learning across multiple domains.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {certs.map((cert, i) => (
            <CertCard key={cert.name} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
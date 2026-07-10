'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

const projects = [
  {
    title: 'LMS Platform',
    desc: 'Full-featured Learning Management System with real-time student tracking, database-driven analytics dashboards, course management with video hosting, and automated assessment grading pipelines.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'JWT Auth'],
    color: '#00e5ff',
    metrics: [
      { label: 'Users', value: '500+' },
      { label: 'Courses', value: '120+' },
      { label: 'Uptime', value: '99.9%' },
    ],
    gradient: 'from-[#00e5ff]/10 via-transparent to-transparent',
  },
  {
    title: 'Inventory System',
    desc: 'Real-time warehouse simulation with WebSocket-driven live stock tracking, automated reorder alerts, performance metrics dashboards, and multi-warehouse synchronization.',
    tech: ['Next.js', 'Prisma', 'SQL', 'WebSocket', 'Chart.js'],
    color: '#3b82f6',
    metrics: [
      { label: 'Products', value: '10K+' },
      { label: 'Transactions', value: '50K+' },
      { label: 'Latency', value: '<50ms' },
    ],
    gradient: 'from-[#3b82f6]/10 via-transparent to-transparent',
  },
  {
    title: 'Streaming Platform',
    desc: 'Pixel-perfect streaming UI clone with responsive grid layouts, hover preview animations, category-based content browsing, and Cinematic-quality video player integration.',
    tech: ['React', 'TMDB API', 'CSS Grid', 'Framer Motion'],
    color: '#ec4899',
    metrics: [
      { label: 'Pages', value: '15+' },
      { label: 'Components', value: '80+' },
      { label: 'Lighthouse', value: '98' },
    ],
    gradient: 'from-[#ec4899]/10 via-transparent to-transparent',
  },
  {
    title: 'Job Portal',
    desc: 'Complete job search platform with advanced filtering, application tracking with status pipelines, employer dashboards with analytics, and real-time notifications.',
    tech: ['Next.js', 'MongoDB', 'Auth', 'Tailwind', 'Nodemailer'],
    color: '#f97316',
    metrics: [
      { label: 'Listings', value: '1K+' },
      { label: 'Applications', value: '5K+' },
      { label: 'Companies', value: '200+' },
    ],
    gradient: 'from-[#f97316]/10 via-transparent to-transparent',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: '-60px' });
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['4deg', '-4deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-4deg', '4deg']);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="cursor-pointer"
    >
      <div
        className={`relative p-6 md:p-7 rounded-2xl border border-white/[0.05] bg-white/[0.015] transition-all duration-500 overflow-hidden ${
          isHovered ? 'bg-white/[0.03] border-white/[0.1]' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Holographic gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px opacity-0 hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(90deg, transparent, ${project.color}40, transparent)` }}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{project.title}</h3>
              <div className="flex gap-2">
                {project.metrics.map((m) => (
                  <span
                    key={m.label}
                    className="text-[10px] font-mono font-medium px-2 py-1 rounded-md"
                    style={{
                      background: `${project.color}08`,
                      color: project.color,
                      border: `1px solid ${project.color}15`,
                    }}
                  >
                    {m.value} {m.label}
                  </span>
                ))}
              </div>
            </div>
            <motion.div
              animate={{ rotate: isHovered ? 45 : 0, scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${project.color}08`, border: `1px solid ${project.color}15` }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={project.color} strokeWidth="2" strokeLinecap="round">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </motion.div>
          </div>

          {/* Description */}
          <p className="text-[13px] text-[#64748b] leading-relaxed mb-6">{project.desc}</p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/[0.03] text-[#94a3b8] border border-white/[0.04] hover:border-white/[0.1] transition-colors duration-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom glow on hover */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px opacity-0 hover:opacity-100 transition-opacity duration-700"
          style={{ background: `linear-gradient(90deg, transparent, ${project.color}30, transparent)` }}
        />
      </div>
    </motion.div>
  );
}

export default function ProjectShowcase() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.02) 0%, transparent 50%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="section-label mb-4">
            <span className="text-[#3b82f6]">/</span> Portfolio
          </p>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="text-[#64748b] text-sm md:text-base mt-4 max-w-xl">
            Production-grade applications built with modern tech stacks, clean architecture, and attention to detail.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
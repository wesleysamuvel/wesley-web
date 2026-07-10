'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const timeline = [
  {
    year: '2021',
    title: 'Foundation',
    subtitle: 'School Graduation',
    desc: 'Laid the groundwork in science and mathematics, developing an early fascination with electronics, circuit theory, and computational thinking that would shape my career trajectory.',
    icon: '01',
    color: '#00e5ff',
  },
  {
    year: '2023',
    title: 'Exploration',
    subtitle: 'Higher Secondary',
    desc: 'Deep immersion into physics, chemistry, and computer science. First hands-on exposure to circuit design fundamentals, programming paradigms, and digital logic systems.',
    icon: '02',
    color: '#00d4aa',
  },
  {
    year: '2024',
    title: 'Engineering',
    subtitle: 'ECE at University',
    desc: 'Electronics and Communication Engineering — mastering signals, systems, VLSI fundamentals, embedded systems architecture, and full-stack web development in parallel.',
    icon: '03',
    color: '#f97316',
  },
  {
    year: 'Present',
    title: 'Convergence',
    subtitle: 'Multi-Domain Mastery',
    desc: 'Full-stack development, PCB design, AI integration, and VLSI research converging into a unified skillset. Building real products that span software, hardware, and semiconductor domains.',
    icon: '04',
    color: '#a855f7',
  },
  {
    year: 'Future',
    title: 'Horizon',
    subtitle: 'Semiconductor Innovation',
    desc: 'Targeting next-gen computing systems, intelligent electronics, and advanced IC design. Aiming to contribute to the cutting edge of technology at leading semiconductor and tech companies.',
    icon: '05',
    color: '#ec4899',
  },
];

function TimelineCard({ item, index }: { item: typeof timeline[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative flex items-center mb-16 last:mb-0 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
          className="relative"
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center border-2"
            style={{
              borderColor: `${item.color}40`,
              background: `${item.color}08`,
              boxShadow: `0 0 20px ${item.color}15`,
            }}
          >
            <span className="text-[10px] font-mono font-bold" style={{ color: item.color }}>
              {item.icon}
            </span>
          </div>
          {/* Pulse ring */}
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ border: `1px solid ${item.color}` }}
          />
        </motion.div>
      </div>

      {/* Content card */}
      <div className={`ml-16 md:ml-0 md:w-[45%] ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="group p-6 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.08] transition-all duration-500 cursor-default"
          style={{
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)',
          }}
        >
          <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:justify-end' : ''}`}>
            <span
              className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md tracking-wider"
              style={{
                color: item.color,
                background: `${item.color}10`,
                border: `1px solid ${item.color}20`,
              }}
            >
              {item.year}
            </span>
            <span className="text-[11px] text-[#475569] font-mono">{item.subtitle}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{item.title}</h3>
          <p className="text-[13px] text-[#64748b] leading-relaxed">{item.desc}</p>

          {/* Bottom accent line */}
          <div className={`mt-4 h-px w-0 group-hover:w-full transition-all duration-700 ${isLeft ? 'ml-auto' : ''}`}
            style={{ background: `linear-gradient(90deg, ${item.color}40, transparent)` }}
          />
        </motion.div>
      </div>

      {/* Spacer */}
      <div className="hidden md:block md:w-[45%]" />
    </motion.div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-line', { scaleX: 0 }, {
        scaleX: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-line',
          start: 'top 80%',
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 md:py-44 overflow-hidden">
      {/* Background elements */}
      <motion.div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          y: bgY,
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.03) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="section-label mb-4">
            <span className="text-[#00e5ff]">/</span> About
          </p>
          <h2 className="section-heading">Digital Journey</h2>
          <div className="about-line mt-6 h-px w-full origin-left"
            style={{ background: 'linear-gradient(90deg, #00e5ff30, transparent)' }}
          />
        </motion.div>

        {/* Professional statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-24 max-w-3xl"
        >
          <div className="p-6 md:p-8 rounded-2xl border border-white/[0.04] bg-white/[0.01] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full"
              style={{ background: 'linear-gradient(to bottom, #00e5ff, #a855f7)' }}
            />
            <p className="text-[#94a3b8] text-base md:text-lg leading-relaxed pl-4">
              I am an <span className="text-[#00e5ff] font-semibold">Electronics and Communication Engineering</span> student
              passionate about creating technologies that bridge the gap between{' '}
              <span className="text-[#00e5ff] font-semibold">software intelligence</span> and{' '}
              <span className="text-[#f97316] font-semibold">hardware innovation</span>.
              With expertise spanning full-stack development, PCB design, and VLSI fundamentals,
              I focus on building scalable digital products while exploring the future of semiconductor technology.
            </p>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated line */}
          <div className="absolute left-[23px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              className="w-full h-full origin-top"
              style={{ background: 'linear-gradient(to bottom, #00e5ff20, #a855f720, transparent)' }}
            />
          </div>

          {timeline.map((item, i) => (
            <TimelineCard key={item.year} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
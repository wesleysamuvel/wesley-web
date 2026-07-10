'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValue, useMotionValueEvent } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'PCB Lab', href: '#pcb' },
  { label: 'VLSI Lab', href: '#vlsi' },
  { label: 'Certifications', href: '#certs' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const sections = navLinks.map(l => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <ScrollProgress />

      <motion.header
        ref={headerRef}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#030712]/70 backdrop-blur-2xl border-b border-white/[0.04]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="relative group cursor-pointer">
            <span className="text-[#00e5ff] font-bold text-xl tracking-tighter font-mono">
              WS
            </span>
            <span className="text-[#00e5ff] font-light text-xl tracking-tighter">.</span>
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00e5ff] group-hover:w-full transition-all duration-300" />
          </a>

          {/* Center nav - desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative px-3 py-2 cursor-pointer transition-all duration-300"
                >
                  <span className={`text-[12px] tracking-wider font-medium uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#00e5ff]' : 'text-[#64748b] hover:text-[#94a3b8]'
                  }`}>
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#00e5ff]"
                      style={{ boxShadow: '0 0 8px #00e5ff' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12px] font-semibold tracking-wide uppercase cursor-pointer transition-all duration-300 border border-[#00e5ff]/30 text-[#00e5ff] hover:bg-[#00e5ff]/10 hover:border-[#00e5ff]/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
            Let&apos;s Talk
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-[#64748b] hover:text-white cursor-pointer transition-colors p-2"
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block h-px w-full bg-current origin-center transition-colors"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-px w-full bg-current transition-colors"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block h-px w-full bg-current origin-center transition-colors"
              />
            </div>
          </button>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-[#030712]/95 backdrop-blur-2xl border-t border-white/[0.04] overflow-hidden"
            >
              <nav className="flex flex-col items-center gap-1 py-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="text-[14px] text-[#94a3b8] hover:text-[#00e5ff] cursor-pointer transition-colors py-2.5 tracking-wide"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4 px-6 py-2.5 rounded-full border border-[#00e5ff]/30 text-[#00e5ff] text-[12px] font-semibold tracking-wide uppercase cursor-pointer"
                >
                  Let&apos;s Talk
                </motion.a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useScrollProgress();

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
    />
  );
}

function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scaleX.set(latest);
  });
  return scaleX;
}
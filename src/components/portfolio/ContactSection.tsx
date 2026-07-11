'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const contactLinks = [
  { label: 'Email', value: 'wesleysamuvel12@gmail.com', href: 'mailto:wesleysamuvel12@gmail.com', icon: '→', color: '#00e5ff' },
  { label: 'GitHub', value: 'github.com/wesleysamuvel', href: 'https://github.com/wesleysamuvel', icon: '→', color: '#00d4aa' },
  { label: 'LinkedIn', value: 'linkedin.com/in/wesleysamuvel', href: 'https://linkedin.com/in/wesleysamuvel', icon: '→', color: '#3b82f6' },
  { label: 'Resume', value: 'Download CV (PDF)', href: '#', icon: '→', color: '#a855f7' },
];

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [connected, setConnected] = useState(false);
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showLinks, setShowLinks] = useState(false);

  const bootSequence = [
    { text: '> Initializing secure connection...', delay: 0 },
    { text: '> Verifying encryption protocols... OK', delay: 400 },
    { text: '> Loading contact module... OK', delay: 800 },
    { text: '> Connection established.', delay: 1200 },
    { text: '> type "connect" to reveal channels', delay: 1800 },
  ];

  const startBoot = useCallback(() => {
    if (connected) return;
    setConnected(true);
    setIsTyping(true);

    bootSequence.forEach((line, i) => {
      setTimeout(() => {
        setTypedLines(prev => [...prev, line.text]);
        if (i === bootSequence.length - 1) {
          setTimeout(() => setIsTyping(false), 200);
        }
      }, line.delay + i * 500);
    });
  }, [connected]);

  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(startBoot, 500);
    return () => clearTimeout(timer);
  }, [inView, startBoot]);

  const handleConnect = () => {
    setShowLinks(true);
    setTypedLines(prev => [...prev, '', '> Contact channels unlocked.', '> Select a channel below:']);
  };

  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.toLowerCase().trim() === 'connect' && !showLinks) {
      handleConnect();
    }
    setInputValue('');
  };

  return (
    <section id="contact" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0, 229, 255, 0.02) 0%, transparent 50%)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="section-label mb-4">
            <span className="text-[#00e5ff]">/</span> Get In Touch
          </p>
          <h2 className="section-heading">Establish Connection</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="glass-card scanlines overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.04] bg-white/[0.01]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]/70" />
              </div>
              <span className="text-[10px] font-mono text-[#475569]">wesley@portfolio:~$</span>
              <div className="w-12" />
            </div>

            {/* Terminal body */}
            <div className="p-5 md:p-7 min-h-[300px] font-mono text-[13px]">
              {/* Boot sequence */}
              {typedLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`mb-1.5 ${line.includes('OK') ? 'text-[#00d4aa]' : line.includes('unlocked') ? 'text-[#00e5ff] font-bold' : line.includes('Select') ? 'text-[#94a3b8]' : 'text-[#64748b]'}`}
                >
                  {line}
                </motion.div>
              ))}

              {/* Typing cursor when booting */}
              {isTyping && (
                <div className="text-[#64748b] cursor-blink">_</div>
              )}

              {/* Contact links after connect */}
              <AnimatePresence>
                {showLinks && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mt-6 grid sm:grid-cols-2 gap-3"
                  >
                    {contactLinks.map((link, i) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="group flex items-center gap-3 p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.08] transition-all duration-300 cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${link.color}08`, border: `1px solid ${link.color}15` }}
                        >
                          <span style={{ color: link.color }}>{link.icon}</span>
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-white">{link.label}</div>
                          <div className="text-[10px] text-[#64748b] truncate">{link.value}</div>
                        </div>
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Input line */}
              {!isTyping && connected && !showLinks && (
                <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2">
                  <span className="text-[#00e5ff]">{'>'}</span>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder='type "connect"'
                    className="flex-1 bg-transparent text-[#e2e8f0] text-[13px] font-mono outline-none placeholder-[#475569] cursor-text"
                    autoFocus
                  />
                  <span className="text-[#00e5ff] animate-pulse">|</span>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const faqData: Record<string, string> = {
  'pcb': 'Wesley has extensive experience in PCB design using KiCad, Altium Designer, and EasyEDA. His skills include schematic capture, multi-layer PCB layout (up to 6 layers), signal routing for high-speed designs with controlled impedance, power management circuits with LDO and switching regulators, and generating manufacturing-ready files including Gerber, BOM, and pick-and-place coordinates. He has designed boards for embedded systems, IoT applications, and custom hardware prototypes.',
  'vlsi': 'Wesley\'s VLSI experience encompasses RTL design using Verilog HDL for both combinational and sequential logic, FPGA prototyping on Xilinx and Intel platforms with timing closure and resource optimization, and a thorough understanding of the complete ASIC design flow from specification to GDSII. He has worked with CMOS logic design, standard cell libraries, static timing analysis with setup/hold verification, clock tree synthesis, and low-power design techniques including clock gating and power gating.',
  'hire': 'Wesley brings a rare and highly valuable combination of full-stack software engineering and deep electronics/hardware expertise. He can architect a complete system from the user interface down to the PCB and silicon level — a capability few engineers possess. His ability to bridge software and hardware makes him uniquely ideal for IoT companies, robotics firms, semiconductor startups, and any organization building intelligent connected devices. He thinks in systems, not just components.',
  'software': 'Wesley is proficient across the full software stack: Python, Java, JavaScript/TypeScript for backend and frontend development, SQL for database management, and React/Next.js for modern web applications. He has built production-ready full-stack applications including Learning Management Systems with real-time analytics, inventory management systems with WebSocket-driven live updates, streaming platform clones with pixel-perfect responsive design, and job search platforms with complex filtering and authentication systems.',
  'ai': 'Wesley explores artificial intelligence through prompt engineering for large language models, machine learning fundamentals including supervised and unsupervised learning algorithms, neural network architecture concepts, and practical AI integration into real-world applications. He stays current with developments in LLMs, computer vision pipelines, embedded AI for edge computing, and the intersection of AI with hardware design automation.',
};

const suggestions = [
  { label: 'PCB Design Skills', key: 'pcb', icon: '◈' },
  { label: 'VLSI Experience', key: 'vlsi', icon: '◇' },
  { label: 'Why Hire Wesley?', key: 'hire', icon: '◆' },
  { label: 'Software Stack', key: 'software', icon: '◈' },
  { label: 'AI & ML', key: 'ai', icon: '◇' },
];

export default function AISection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [displayed, setDisplayed] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const typingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const ask = (key: string) => {
    if (typingRef.current) clearInterval(typingRef.current);
    setActiveKey(key);
    setDisplayed('');
    setIsTyping(true);

    const answer = faqData[key] || faqData['hire'];
    let idx = 0;

    setTimeout(() => {
      setIsTyping(false);
      typingRef.current = setInterval(() => {
        if (idx < answer.length) {
          setDisplayed(answer.slice(0, idx + 1));
          idx++;
        } else {
          if (typingRef.current) clearInterval(typingRef.current);
        }
      }, 10);
    }, 500);
  };

  return (
    <section id="skills" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Animated neural network SVG background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.07]">
        <svg className="w-full h-full" viewBox="0 0 800 600" fill="none">
          {/* Neural network nodes and connections */}
          {[
            // Layer 1
            ...[80, 160, 240, 320].map((y, i) => (
              <g key={`l1-${i}`}>
                <circle cx="100" cy={y} r="4" fill="#00e5ff" opacity="0.6">
                  <animate attributeName="opacity" values="0.3;0.8;0.3" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
                </circle>
              </g>
            )),
            // Layer 2
            ...[60, 120, 180, 240, 300, 360].map((y, i) => (
              <g key={`l2-${i}`}>
                <circle cx="300" cy={y} r="4" fill="#a855f7" opacity="0.6">
                  <animate attributeName="opacity" values="0.3;0.8;0.3" dur={`${2.2 + i * 0.25}s`} repeatCount="indefinite" />
                </circle>
              </g>
            )),
            // Layer 3
            ...[100, 200, 300].map((y, i) => (
              <g key={`l3-${i}`}>
                <circle cx="500" cy={y} r="4" fill="#00e5ff" opacity="0.6">
                  <animate attributeName="opacity" values="0.3;0.8;0.3" dur={`${2.5 + i * 0.3}s`} repeatCount="indefinite" />
                </circle>
              </g>
            )),
            // Output
            <g key="output">
              <circle cx="700" cy="200" r="5" fill="#ec4899" opacity="0.6">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
              </circle>
            </g>,
          ]}
          {/* Connections layer 1-2 */}
          {[80, 160, 240, 320].map((y1, i) =>
            [60, 120, 180, 240, 300, 360].slice(0, 3 + i).map((y2, j) => (
              <line key={`c12-${i}-${j}`} x1="100" y1={y1} x2="300" y2={y2} stroke="#00e5ff" strokeWidth="0.5" opacity="0.3" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" from="8" to="0" dur={`${1.5 + j * 0.2}s`} repeatCount="indefinite" />
              </line>
            ))
          )}
          {/* Connections layer 2-3 */}
          {[60, 120, 180, 240, 300, 360].map((y1, i) =>
            [100, 200, 300].slice(0, 2 + (i % 2)).map((y2, j) => (
              <line key={`c23-${i}-${j}`} x1="300" y1={y1} x2="500" y2={y2} stroke="#a855f7" strokeWidth="0.5" opacity="0.3" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" from="8" to="0" dur={`${1.8 + j * 0.2}s`} repeatCount="indefinite" />
              </line>
            ))
          )}
          {/* Connections layer 3-output */}
          {[100, 200, 300].map((y1, i) => (
            <line key={`c3o-${i}`} x1="500" y1={y1} x2="700" y2="200" stroke="#ec4899" strokeWidth="0.5" opacity="0.3" strokeDasharray="4 4">
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="2s" repeatCount="indefinite" />
            </line>
          ))}
        </svg>
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.04) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="section-label mb-4">
            <span className="text-[#a855f7]">/</span> Intelligent Interface
          </p>
          <h2 className="section-heading">Ask About Wesley</h2>
          <p className="text-[#64748b] text-sm md:text-base mt-4 max-w-xl">
            Explore Wesley&apos;s capabilities through an interactive AI-powered knowledge base.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="max-w-3xl"
        >
          <div className="glass-card p-6 md:p-8 scanlines">
            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/[0.04]">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
              <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
              <div className="w-3 h-3 rounded-full bg-[#10b981]/60" />
              <span className="ml-3 text-[11px] font-mono text-[#475569]">wesley-ai v2.0</span>
            </div>

            {/* Response area */}
            <div className="min-h-[160px] mb-8 p-4 rounded-xl bg-[#030712]/50 border border-white/[0.03]">
              {isTyping ? (
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#00e5ff] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-[#00e5ff] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-[#00e5ff] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-sm text-[#64748b] font-mono">Processing neural pathways...</span>
                </div>
              ) : displayed ? (
                <div className="flex gap-3">
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 rounded-lg bg-[#00e5ff]/10 border border-[#00e5ff]/20 flex items-center justify-center">
                      <span className="text-[10px] text-[#00e5ff]">AI</span>
                    </div>
                  </div>
                  <p className="text-[#94a3b8] text-sm md:text-[15px] leading-relaxed">{displayed}<span className="text-[#00e5ff] animate-pulse">|</span></p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-6 gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#a855f7]/10 border border-[#a855f7]/20 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M12 2a4 4 0 014 4v2a4 4 0 01-8 0V6a4 4 0 014-4z" />
                      <path d="M16 14H8a6 6 0 00-6 6v2h20v-2a6 6 0 00-6-6z" />
                    </svg>
                  </div>
                  <p className="text-[#475569] text-sm text-center">Select a topic to query the knowledge base.</p>
                </div>
              )}
            </div>

            {/* Suggestion chips */}
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <motion.button
                  key={s.key}
                  onClick={() => ask(s.key)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-[12px] px-4 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[#94a3b8] hover:text-[#00e5ff] hover:border-[#00e5ff]/25 hover:bg-[#00e5ff]/[0.04] cursor-pointer transition-all duration-300 flex items-center gap-2"
                >
                  <span className="text-[#475569]">{s.icon}</span>
                  {s.label}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
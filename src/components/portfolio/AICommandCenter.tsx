'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import NeuralNetwork from '@/components/three/NeuralNetwork';
import { Canvas } from '@react-three/fiber';

const faqData: Record<string, string> = {
  'pcb skills': 'Wesley has extensive experience in PCB design using KiCad, Altium Designer, and EasyEDA. His skills include schematic capture, multi-layer PCB layout, signal routing for high-speed designs, power management circuits, and generating manufacturing files (Gerber, BOM, pick-and-place). He has designed boards for embedded systems, IoT devices, and custom hardware projects.',
  'vlsi projects': 'Wesley\'s VLSI experience includes RTL design using Verilog HDL, FPGA prototyping, and understanding the complete ASIC design flow. He has worked with CMOS logic design, standard cell libraries, timing analysis using STA tools, and low-power design techniques. His research focuses on optimizing digital circuits for performance and area efficiency.',
  'hire': 'Wesley brings a rare combination of full-stack software engineering and deep electronics/hardware expertise. He can architect a complete system — from the user interface down to the PCB and silicon level. His ability to bridge software and hardware makes him ideal for IoT, robotics, semiconductor, and embedded AI companies seeking engineers who understand the full stack.',
  'software': 'Wesley is proficient in Python, Java, JavaScript/TypeScript, SQL, and React/Next.js. He has built full-stack applications including LMS platforms, inventory management systems, and real-time dashboards. He follows clean code principles, uses Git for version control, and is experienced with database design (PostgreSQL, MongoDB) and API development.',
  'ai experience': 'Wesley explores AI through prompt engineering, machine learning fundamentals, and neural network concepts. He integrates AI capabilities into his projects and stays current with developments in LLMs, computer vision, and intelligent system design. His unique perspective combines AI with hardware knowledge for embedded AI applications.',
};

const suggestions = [
  'Tell me about Wesley\'s PCB skills',
  'Show VLSI projects',
  'Why hire Wesley?',
  'Software expertise',
  'AI experience',
];

export default function AICommandCenter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleAsk = (query?: string) => {
    const q = query || input;
    if (!q.trim()) return;
    setInput('');
    setIsTyping(true);
    setResponse('');

    setTimeout(() => {
      const key = Object.keys(faqData).find((k) => q.toLowerCase().includes(k));
      const answer = key ? faqData[key] : faqData['hire'];
      setIsTyping(false);
      let i = 0;
      const interval = setInterval(() => {
        if (i < answer.length) {
          setResponse(answer.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 15);
    }, 800);
  };

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] text-green-400/60 uppercase mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Intelligent Interface
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            AI Command <span className="neon-text-green">Center</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Neural Network Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 h-[400px] rounded-2xl overflow-hidden"
            style={{ background: 'radial-gradient(circle at center, rgba(0,255,136,0.03), transparent)' }}
          >
            <Canvas camera={{ position: [0, 1, 6], fov: 45 }}>
              <ambientLight intensity={0.1} />
              <pointLight position={[3, 3, 3]} color="#00FF88" intensity={0.4} />
              <NeuralNetwork />
            </Canvas>
          </motion.div>

          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-6 h-full flex flex-col" style={{ minHeight: '400px' }}>
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-green-400/80 font-mono">AI_ASSISTANT v2.0 — ONLINE</span>
              </div>

              {/* Response area */}
              <div className="flex-1 mb-6 overflow-y-auto">
                {isTyping ? (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-sm text-green-400/60 font-mono">Processing query...</span>
                  </div>
                ) : response ? (
                  <p className="text-gray-300 text-sm leading-relaxed font-mono">{response}</p>
                ) : (
                  <div className="text-center py-12">
                    <svg className="mx-auto mb-4 text-green-400/20" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
                      <circle cx="12" cy="15" r="1" />
                    </svg>
                    <p className="text-gray-600 text-sm">Ask about Wesley&apos;s skills, projects, or why to hire</p>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                  placeholder="Type a command..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-green-400/40 font-mono transition-colors"
                />
                <button
                  onClick={() => handleAsk()}
                  className="px-5 py-3 rounded-lg bg-green-400/10 border border-green-400/30 text-green-400 text-sm font-mono hover:bg-green-400/20 cursor-pointer transition-colors"
                >
                  RUN
                </button>
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-2 mt-4">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleAsk(s)}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/5 text-gray-500 hover:text-green-400 hover:border-green-400/20 cursor-pointer transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
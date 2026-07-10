'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const links = [
  { label: 'Email', href: 'mailto:wesley@example.com', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { label: 'GitHub', href: '#', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
  { label: 'LinkedIn', href: '#', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
  { label: 'Resume', href: '#', icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8' },
];

export default function ContactTerminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState<string[]>(['> System initialized. Type "connect" to open channels.']);
  const [showLinks, setShowLinks] = useState(false);

  const handleCommand = () => {
    const cmd = command.trim().toLowerCase();
    setCommand('');

    if (cmd === 'connect' || cmd === 'help') {
      setShowLinks(true);
      setOutput((prev) => [...prev, '> Connection established. Available channels:']);
    } else if (cmd === 'clear') {
      setOutput(['> Terminal cleared.']);
      setShowLinks(false);
    } else if (cmd) {
      setOutput((prev) => [...prev, `> Unknown command: "${cmd}". Type "connect" or "help".`]);
    }
  };

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.5em] text-cyan-400/60 uppercase mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Command <span className="neon-text-cyan">Terminal</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass-card p-6 md:p-8"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-gray-600 font-mono">wesley@portfolio:~/contact</span>
          </div>

          {/* Terminal output */}
          <div className="min-h-[120px] max-h-[200px] overflow-y-auto mb-6 font-mono text-sm space-y-1">
            {output.map((line, i) => (
              <p key={i} className="text-gray-400">{line}</p>
            ))}
            {showLinks && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4"
              >
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-2 p-3 rounded-lg border border-white/5 hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all cursor-pointer group"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00FFFF" strokeWidth="1.5" className="opacity-60 group-hover:opacity-100 transition-opacity">
                      <path d={link.icon} />
                    </svg>
                    <span className="text-xs text-gray-400 group-hover:text-cyan-400 transition-colors">{link.label}</span>
                  </a>
                ))}
              </motion.div>
            )}
          </div>

          {/* Terminal input */}
          <div className="flex items-center gap-3 font-mono">
            <span className="text-cyan-400 text-sm">$</span>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCommand()}
              placeholder="Type a command..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-gray-700 font-mono"
              autoFocus={false}
            />
            <button
              onClick={handleCommand}
              className="px-3 py-1 rounded border border-white/10 text-gray-500 text-xs hover:text-cyan-400 hover:border-cyan-400/30 cursor-pointer transition-colors"
            >
              ENTER
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
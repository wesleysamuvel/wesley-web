'use client';

import { motion } from 'framer-motion';

const circuitPaths = [
  'M 0 0 L 100 0 L 100 40',
  'M 200 0 L 200 40 L 300 40',
  'M 400 20 L 500 20',
  'M 600 0 L 600 40',
  'M 0 40 L 50 40',
  'M 700 20 L 800 20 L 800 0',
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04]">
      {/* Animated circuit trace SVG */}
      <div className="absolute top-0 left-0 right-0 h-px overflow-hidden opacity-20">
        <svg className="w-full h-1" preserveAspectRatio="none" viewBox="0 0 800 40">
          {circuitPaths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#00e5ff"
              strokeWidth="0.5"
              strokeDasharray="4 4"
              className="animate-[circuitTrace_3s_linear_infinite]"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[#00e5ff] font-bold text-xl tracking-tighter font-mono">WS</span>
              <span className="text-[#00e5ff] font-light text-xl tracking-tighter">.</span>
            </div>
            <p className="text-[#475569] text-xs max-w-xs leading-relaxed">
              Designing intelligent software and advanced electronic systems.
              From silicon to cloud.
            </p>
          </div>

          {/* Status */}
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-40" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]" />
            </span>
            <span className="text-[11px] font-mono text-[#64748b]">
              System Operational
            </span>
          </div>

          {/* Copyright */}
          <div className="text-right">
            <p className="text-[11px] font-mono text-[#475569]">
              &copy; {new Date().getFullYear()} Wesley Samuvel
            </p>
            <p className="text-[10px] font-mono text-[#374151] mt-1">
              Crafted with precision
            </p>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-[#00e5ff]/10 to-transparent" />
      </div>
    </footer>
  );
}
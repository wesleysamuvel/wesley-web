'use client';

import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { motion, useMotionValue, useTransform, useSpring, animate } from 'framer-motion';

interface Skill {
  name: string;
  color: string;
  category: string;
  size?: 'lg' | 'md' | 'sm';
}

const skills: Skill[] = [
  // Core - large
  { name: 'System Design', color: '#a855f7', category: 'core', size: 'lg' },
  { name: 'Full Stack', color: '#00d4aa', category: 'core', size: 'lg' },
  // Software - teal
  { name: 'React', color: '#00d4aa', category: 'software', size: 'md' },
  { name: 'Next.js', color: '#00d4aa', category: 'software', size: 'md' },
  { name: 'TypeScript', color: '#00d4aa', category: 'software', size: 'md' },
  { name: 'Python', color: '#00d4aa', category: 'software', size: 'md' },
  { name: 'JavaScript', color: '#00d4aa', category: 'software', size: 'sm' },
  { name: 'Java', color: '#00d4aa', category: 'software', size: 'sm' },
  { name: 'SQL', color: '#00d4aa', category: 'software', size: 'sm' },
  { name: 'Node.js', color: '#00d4aa', category: 'software', size: 'sm' },
  { name: 'Tailwind CSS', color: '#00d4aa', category: 'software', size: 'sm' },
  { name: 'Responsive UI', color: '#3b82f6', category: 'software', size: 'sm' },
  // Electronics - green
  { name: 'Embedded Systems', color: '#10b981', category: 'electronics', size: 'md' },
  { name: 'Circuit Design', color: '#10b981', category: 'electronics', size: 'md' },
  { name: 'Signal Processing', color: '#10b981', category: 'electronics', size: 'sm' },
  { name: 'Microprocessors', color: '#10b981', category: 'electronics', size: 'sm' },
  { name: 'Communication', color: '#10b981', category: 'electronics', size: 'sm' },
  // PCB - orange
  { name: 'KiCad', color: '#f97316', category: 'pcb', size: 'md' },
  { name: 'Altium', color: '#f97316', category: 'pcb', size: 'md' },
  { name: 'EasyEDA', color: '#f97316', category: 'pcb', size: 'sm' },
  { name: 'Multi-Layer PCB', color: '#f97316', category: 'pcb', size: 'sm' },
  { name: 'AutoCAD', color: '#f97316', category: 'pcb', size: 'sm' },
  { name: 'HW Debug', color: '#f97316', category: 'pcb', size: 'sm' },
  // VLSI - purple
  { name: 'Verilog', color: '#a855f7', category: 'vlsi', size: 'md' },
  { name: 'FPGA', color: '#a855f7', category: 'vlsi', size: 'md' },
  { name: 'CMOS', color: '#a855f7', category: 'vlsi', size: 'sm' },
  { name: 'ASIC Flow', color: '#a855f7', category: 'vlsi', size: 'sm' },
  { name: 'Timing Analysis', color: '#a855f7', category: 'vlsi', size: 'sm' },
  { name: 'Physical Design', color: '#a855f7', category: 'vlsi', size: 'sm' },
  // AI - orange/pink
  { name: 'Machine Learning', color: '#f97316', category: 'ai', size: 'md' },
  { name: 'Deep Learning', color: '#f97316', category: 'ai', size: 'sm' },
  { name: 'LLMs', color: '#ec4899', category: 'ai', size: 'sm' },
  { name: 'Prompt Engineering', color: '#ec4899', category: 'ai', size: 'sm' },
  { name: 'Neural Networks', color: '#ec4899', category: 'ai', size: 'sm' },
];

function getTagSize(size?: string) {
  switch (size) {
    case 'lg': return 'text-[15px] font-semibold px-5 py-2.5';
    case 'md': return 'text-[13px] font-medium px-4 py-2';
    default: return 'text-[12px] font-medium px-3 py-1.5';
  }
}

export default function SkillCloud() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<{ x: number; y: number; skill: Skill; active: boolean }[]>([]);
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const generatePositions = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const cx = w / 2;
    const cy = h / 2;
    const placed: { x: number; y: number; w: number; h: number }[] = [];

    const newPos = skills.map((skill) => {
      const el = document.createElement('span');
      el.textContent = skill.name;
      el.style.cssText = `position:absolute;visibility:hidden;font-size:${skill.size === 'lg' ? '15' : skill.size === 'md' ? '13' : '12'}px;font-weight:${skill.size === 'lg' ? '600' : '500'};padding:${skill.size === 'lg' ? '10 20' : skill.size === 'md' ? '8 16' : '6 12'}px;white-space:nowrap;`;
      document.body.appendChild(el);
      const elW = el.offsetWidth + 12;
      const elH = el.offsetHeight + 12;
      document.body.removeChild(el);

      let x = 0, y = 0, attempts = 0;
      const maxR = Math.min(w, h) * 0.44;

      do {
        const angle = Math.random() * Math.PI * 2;
        const r = 30 + Math.random() * (maxR - 30);
        x = cx + Math.cos(angle) * r - elW / 2;
        y = cy + Math.sin(angle) * r - elH / 2;
        x = Math.max(4, Math.min(w - elW - 4, x));
        y = Math.max(4, Math.min(h - elH - 4, y));
        attempts++;
      } while (
        attempts < 80 &&
        placed.some(p =>
          x < p.x + p.w + 6 && x + elW + 6 > p.x &&
          y < p.y + p.h + 6 && y + elH + 6 > p.y
        )
      );

      placed.push({ x, y, w: elW, h: elH });
      return { x, y, skill, active: false };
    });

    setPositions(newPos);
  }, []);

  useEffect(() => {
    generatePositions();
    window.addEventListener('resize', generatePositions);
    return () => window.removeEventListener('resize', generatePositions);
  }, [generatePositions]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredCat(null)}
      className="relative w-full h-[500px] md:h-[600px]"
    >
      {/* Center glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
        }}
      />

      {positions.map((pos, i) => {
        const dx = mouseX.get() - (pos.x + 50);
        const dy = mouseY.get() - (pos.y + 20);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const isHovered = hoveredCat === pos.skill.category;
        const isDimmed = hoveredCat && hoveredCat !== pos.skill.category;

        return (
          <motion.div
            key={pos.skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: isDimmed ? 0.2 : 1,
              scale: isHovered ? 1.08 : 1,
            }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
            onMouseEnter={() => setHoveredCat(pos.skill.category)}
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              background: `${pos.skill.color}18`,
              border: `1px solid ${pos.skill.color}30`,
              color: pos.skill.color,
              borderRadius: '8px',
              cursor: 'default',
              transition: 'background 0.2s, border-color 0.2s',
              zIndex: isHovered ? 10 : 1,
            }}
            className={getTagSize(pos.skill.size)}
          >
            {pos.skill.name}
          </motion.div>
        );
      })}
    </div>
  );
}
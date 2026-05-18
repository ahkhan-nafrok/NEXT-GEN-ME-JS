'use client'
import React, { useState } from 'react';
import {
  SiPython, SiJavascript, SiTypescript, SiKotlin,
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiCss,
  SiNodedotjs, SiExpress,
  SiTensorflow, SiPytorch, SiOpencv, SiNumpy,
  SiAndroid, SiArduino, SiRaspberrypi,
  SiGit, SiGithub, SiDocker, SiLinux, SiFigma, SiPostman,
  SiVercel, SiEslint, SiNpm, SiRender, SiResend,
  SiMongodb, SiMysql, SiRedis,
} from 'react-icons/si';

// ─── Types ────────────────────────────────────────────────────────────────────
type Tech = {
  name:  string;
  Icon:  React.ElementType;
  color: string;
};

type Category = {
  label: string;
  index: string;
  items: Tech[];
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES: Category[] = [
  {
    label: 'Languages',
    index: '01',
    items: [
      { name: 'Python',     Icon: SiPython,     color: '#3B82F6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#EAB308' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#60A5FA' },
      { name: 'Kotlin',     Icon: SiKotlin,     color: '#A78BFA' },
    ],
  },
  {
    label: 'Frontend & Mobile',
    index: '02',
    items: [
      { name: 'React',    Icon: SiReact,       color: '#22D3EE' },
      { name: 'Next.js',  Icon: SiNextdotjs,   color: '#E5E7EB' },
      { name: 'Tailwind', Icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'HTML5',    Icon: SiHtml5,       color: '#F97316' },
      { name: 'CSS3',     Icon: SiCss,         color: '#60A5FA' },
      { name: 'Android',  Icon: SiAndroid,     color: '#4ADE80' },
    ],
  },
  {
    label: 'Backend',
    index: '03',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#4ADE80' },
      { name: 'Express', Icon: SiExpress,   color: '#D1D5DB' },
      { name: 'MongoDB', Icon: SiMongodb,   color: '#4ADE80' },
      { name: 'MySQL',   Icon: SiMysql,     color: '#60A5FA' },
      { name: 'Redis',   Icon: SiRedis,     color: '#F87171' },
    ],
  },
  {
    label: 'AI & ML',
    index: '04',
    items: [
      { name: 'TensorFlow', Icon: SiTensorflow, color: '#FB923C' },
      { name: 'PyTorch',    Icon: SiPytorch,    color: '#F97316' },
      { name: 'OpenCV',     Icon: SiOpencv,     color: '#4ADE80' },
      { name: 'NumPy',      Icon: SiNumpy,      color: '#60A5FA' },
    ],
  },
  {
    label: 'UAV & Hardware',
    index: '05',
    items: [
      { name: 'Arduino',      Icon: SiArduino,     color: '#22D3EE' },
      { name: 'Raspberry Pi', Icon: SiRaspberrypi, color: '#F43F5E' },
    ],
  },
  {
    label: 'Tools & DevOps',
    index: '06',
    items: [
      { name: 'Git',     Icon: SiGit,     color: '#F97316' },
      { name: 'GitHub',  Icon: SiGithub,  color: '#E5E7EB' },
      { name: 'Docker',  Icon: SiDocker,  color: '#38BDF8' },
      { name: 'Linux',   Icon: SiLinux,   color: '#EAB308' },
      { name: 'Figma',   Icon: SiFigma,   color: '#F97316' },
      { name: 'Postman', Icon: SiPostman, color: '#F97316' },
      { name: 'Vercel',  Icon: SiVercel,  color: '#FFFFFF' },
      { name: 'ESLint',  Icon: SiEslint,  color: '#8B5CF6' },
      { name: 'NPM',     Icon: SiNpm,     color: '#EF4444' },
      { name: 'Render',  Icon: SiRender,  color: '#46E3B7' },
      { name: 'Resend',  Icon: SiResend,  color: '#E5E7EB' },
    ],
  },
];

const TOTAL = CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

// ─── Tech Chip ────────────────────────────────────────────────────────────────
const TechChip = ({ name, Icon, color }: Tech) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center gap-1.5 px-2.5 py-1.5 cursor-default select-none transition-all duration-200"
      style={{
        border:          `1px solid ${hovered ? color + '40' : 'rgba(255,255,255,0.07)'}`,
        backgroundColor: hovered ? color + '12' : 'transparent',
      }}
    >
      <Icon
        size={12}
        style={{
          color,
          opacity:    hovered ? 1 : 0.65,
          transition: 'opacity 0.2s ease',
          flexShrink: 0,
        }}
      />
      <span
        className="text-[9px] font-light tracking-[0.14em] whitespace-nowrap leading-none transition-colors duration-200"
        style={{ color: hovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.5)' }}
      >
        {name}
      </span>
    </div>
  );
};

// ─── TechStack ────────────────────────────────────────────────────────────────
const TechStack = () => (
  <section
    id="tech"
    className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden bg-black"
  >
    {/* Subtle dot grid */}
    <div
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.012) 1px, transparent 1px)',
        backgroundSize:  '28px 28px',
      }}
    />

    <div className="max-w-5xl mx-auto relative z-10">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="mb-10 sm:mb-14">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[9px] font-mono text-white/20 tracking-[0.3em] border border-white/10 px-2 py-1 shrink-0">
            002
          </span>
          <div className="h-px w-6 bg-white/20 shrink-0" />
          <h2 className="font-extralight tracking-[0.2em] text-white"
            style={{ fontSize: 'clamp(1.6rem, 6vw, 3.5rem)' }}>
            TECH STACK
          </h2>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-white/30 via-white/10 to-transparent mb-4" />
        <p className="text-[9px] font-mono text-white/20 tracking-[0.3em]">
          TECHNOLOGIES ACROSS AI, ROBOTICS & FULL-STACK — {TOTAL} TOTAL
        </p>
      </header>

      {/* ── Category rows ───────────────────────────────────────────────────── */}
      <div className="border-t border-white/[0.07]">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.label}
            className="group grid sm:grid-cols-[160px_1fr] border-b border-white/[0.07] py-4 sm:py-5 gap-3 sm:gap-0"
          >
            {/* Label */}
            <div className="flex sm:flex-col sm:justify-center sm:pr-6 sm:border-r sm:border-white/[0.07] gap-3 sm:gap-1.5">
              <span className="text-[8px] font-mono text-white/15 tracking-[0.25em] self-center sm:self-auto">
                {cat.index}
              </span>
              <span className="text-[9px] font-light text-white/35 tracking-[0.18em] uppercase self-center sm:self-auto">
                {cat.label}
              </span>
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-1.5 sm:pl-6 sm:content-center">
              {cat.items.map((tech) => (
                <TechChip key={tech.name} {...tech} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Footer rule ─────────────────────────────────────────────────────── */}
      <div className="mt-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/[0.07]" />
        <span className="text-[8px] font-mono text-white/15 tracking-[0.25em]">
          AND GROWING
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/[0.07] to-transparent" />
      </div>

    </div>
  </section>
);

export default TechStack;
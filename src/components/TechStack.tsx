'use client'
import React, { useState } from 'react';
import {
  // Languages
  SiPython, SiJavascript, SiTypescript, SiKotlin, SiCplusplus,
  // Frontend
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiCss,
  // Backend & Runtime
  SiNodedotjs, SiExpress,
  // AI / ML
  SiTensorflow, SiPytorch, SiOpencv, SiNumpy,
  // Mobile
  SiAndroid,
  // UAV / Hardware
  SiArduino, SiRaspberrypi,
  // Tools & DevOps
  SiGit, SiGithub, SiDocker, SiLinux, SiFigma, SiPostman,
  SiVercel, SiEslint, SiNpm, SiRender, SiResend,
  // Databases
  SiMongodb, SiMysql, SiRedis,
  // Communication
  SiDiscord,
  // Mobile
 
} from 'react-icons/si';

// ─── Tech data ────────────────────────────────────────────────────────────────
// Each category groups related technologies. Icon is a react-icons component.
// color is used on hover — kept muted so it doesn't clash with the dark theme.

type Tech = {
  name:  string;
  Icon:  React.ElementType;
  color: string; // shown on hover
};

type Category = {
  label: string;
  items: Tech[];
};

const CATEGORIES: Category[] = [
  {
    label: 'LANGUAGES',
    items: [
      { name: 'Python',     Icon: SiPython,     color: '#3B82F6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#EAB308' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3B82F6' },
      { name: 'Kotlin',     Icon: SiKotlin,     color: '#A78BFA' },
    ],
  },
  {
    label: 'FRONTEND & MOBILE',
    items: [
      { name: 'React',          Icon: SiReact,       color: '#22D3EE' },
      { name: 'Next.js',        Icon: SiNextdotjs,   color: '#E5E7EB' },
      { name: 'Tailwind',       Icon: SiTailwindcss, color: '#22D3EE' },
      { name: 'HTML5',          Icon: SiHtml5,       color: '#F97316' },
      { name: 'CSS3',           Icon: SiCss,         color: '#3B82F6' },
    ],
  },
  {
    label: 'BACKEND',
    items: [
      { name: 'Node.js',  Icon: SiNodedotjs, color: '#4ADE80' },
      { name: 'Express',  Icon: SiExpress,   color: '#D1D5DB' },
    ],
  },
  {
    label: 'AI & ML',
    items: [
      { name: 'TensorFlow', Icon: SiTensorflow, color: '#FB923C' },
      { name: 'PyTorch',    Icon: SiPytorch,    color: '#F97316' },
      { name: 'OpenCV',     Icon: SiOpencv,     color: '#4ADE80' },
      { name: 'NumPy',      Icon: SiNumpy,      color: '#60A5FA' },
    ],
  },
  {
    label: 'UAV & HARDWARE',
    items: [
      { name: 'Arduino',      Icon: SiArduino,     color: '#22D3EE' },
      { name: 'Raspberry Pi', Icon: SiRaspberrypi, color: '#F43F5E' },
      { name: 'Android',      Icon: SiAndroid,     color: '#4ADE80' },
    ],
  },
 {
  label: 'TOOLS',
  items: [
    { name: 'Git',      Icon: SiGit,      color: '#F97316' },
    { name: 'GitHub',   Icon: SiGithub,   color: '#D1D5DB' },
    { name: 'Docker',   Icon: SiDocker,   color: '#38BDF8' },
    { name: 'Linux',    Icon: SiLinux,    color: '#EAB308' },
    { name: 'Figma',    Icon: SiFigma,    color: '#F97316' },
    { name: 'Postman',  Icon: SiPostman,  color: '#F97316' },

    // Added Tools
    { name: 'Vercel',   Icon: SiVercel,   color: '#FFFFFF' },
    { name: 'ESLint',   Icon: SiEslint,   color: '#8B5CF6' },
    { name: 'NPM',      Icon: SiNpm,      color: '#EF4444' },
    { name: 'Render',   Icon: SiRender,   color: '#46E3B7' },
    { name: 'Resend',   Icon: SiResend,   color: '#FFFFFF' },
  ],
},
];

// ─── Single tech pill ─────────────────────────────────────────────────────────
const TechPill = ({ name, Icon, color }: Tech) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center gap-2 px-3 py-2 border cursor-default select-none transition-all duration-300"
      style={{
        borderColor:     hovered ? `${color}55` : 'rgba(255,255,255,0.08)',
        backgroundColor: hovered ? `${color}0D` : 'rgba(0,0,0,0.6)',
      }}
    >
      <Icon
        size={13}
        style={{
          color:      hovered ? color : 'rgba(255,255,255,0.35)',
          transition: 'color 0.3s ease',
          flexShrink: 0,
        }}
      />
      <span
        className="text-[9px] sm:text-[10px] font-light tracking-[0.18em] whitespace-nowrap transition-colors duration-300"
        style={{ color: hovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.45)' }}
      >
        {name}
      </span>
    </div>
  );
};

// ─── TechStack section ────────────────────────────────────────────────────────
const TechStack = () => (
  <section
    id="tech"
    className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05] overflow-hidden bg-black"
  >
    {/* Subtle dot grid — matches Projects section */}
    <div
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize:  '32px 32px',
      }}
    />

    <div className="max-w-5xl mx-auto relative z-10">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="mb-14 sm:mb-20">
        <div className="flex items-center gap-4 sm:gap-6 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/90">
              002
            </span>
            <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-white/40 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
            TECH STACK
          </h2>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />

        <p className="mt-5 text-[10px] sm:text-xs font-light text-gray-600 tracking-[0.2em]">
          TECHNOLOGIES I WORK WITH ACROSS AI, ROBOTICS, AND FULL-STACK DEVELOPMENT
        </p>
      </div>

      {/* ── Categories ──────────────────────────────────────────────────── */}
      <div className="space-y-px">
        {CATEGORIES.map((cat, catIdx) => (
          <div
            key={cat.label}
            className="group relative bg-black/60 border border-white/[0.07] hover:border-white/[0.14] transition-colors duration-500 p-5 sm:p-7"
          >
            {/* Category label */}
            <div className="flex items-center gap-4 mb-5">
              <span className="text-[8px] font-mono text-gray-700 tracking-[0.3em] whitespace-nowrap">
                {cat.label}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-white/[0.07] to-transparent" />
              <span className="text-[8px] font-mono text-gray-800 tracking-widest">
                {String(catIdx + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Tech pills */}
            <div className="flex flex-wrap gap-2">
              {cat.items.map((tech) => (
                <TechPill key={tech.name} {...tech} />
              ))}
            </div>

            {/* Hover left accent bar */}
            <div
              className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          </div>
        ))}
      </div>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <div className="mt-12 flex items-center gap-4">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/15" />
        <p className="text-[8px] font-mono text-gray-700 tracking-widest whitespace-nowrap">
          {CATEGORIES.reduce((acc, c) => acc + c.items.length, 0)} TECHNOLOGIES · AND GROWING
        </p>
        <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
      </div>

    </div>
  </section>
);

export default TechStack;
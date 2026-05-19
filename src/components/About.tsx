'use client'
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import GitHubActivity from '@/components/GitHubActivity';

// ─── Static data ──────────────────────────────────────────────────────────────
const stats = [
  { value: '3+',  label: 'Years',    sub: 'Hands-on Experience' },
  { value: '30+', label: 'Websites', sub: 'Delivered via NAFROK' },
  { value: '3',   label: 'Projects', sub: 'Active at AIxRobo'   },
] as const;

const companies = [
  {
    role:    'FOUNDED',
    name:    'NAFROK',
    tag:     'WEB DESIGN',
    desc:    'Professional web design agency delivering full-stack websites for businesses across multiple industries.',
    bullets: [
      '30+ Client Websites Delivered',
      'Multi-industry Portfolio',
      'Full-stack Production Systems',
    ],
  },
  {
    role:    'FOUNDED & LEADING',
    name:    'AIxROBO',
    tag:     'AI · ROBOTICS',
    desc:    'Research lab focused on autonomous systems, humanoid robotics, and applied machine learning.',
    bullets: [
      'AIxRescue — Autonomous Rescue Drone',
      'AIxDrone — UAV Flight Systems',
      'LLM & Physical Intelligence Research',
    ],
  },
] as const;

// ─── About ────────────────────────────────────────────────────────────────────
const About = () => {
  const sectionRef        = useRef<HTMLElement>(null);
  const glitchTimerRef    = useRef<ReturnType<typeof setInterval> | null>(null);
  const glitchSpanRedRef  = useRef<HTMLSpanElement>(null);
  const glitchSpanCyanRef = useRef<HTMLSpanElement>(null);

  // DOM-direct glitch — zero re-renders
  const triggerGlitch = () => {
    const red  = glitchSpanRedRef.current;
    const cyan = glitchSpanCyanRef.current;
    if (!red || !cyan) return;
    red.style.opacity  = '0.6';
    cyan.style.opacity = '0.6';
    setTimeout(() => {
      if (red)  red.style.opacity  = '0';
      if (cyan) cyan.style.opacity = '0';
    }, 120);
  };

  // Start/stop only when section is in view
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!glitchTimerRef.current)
            glitchTimerRef.current = setInterval(triggerGlitch, 5000);
        } else {
          if (glitchTimerRef.current) {
            clearInterval(glitchTimerRef.current);
            glitchTimerRef.current = null;
          }
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => {
      obs.disconnect();
      if (glitchTimerRef.current) clearInterval(glitchTimerRef.current);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >

      {/* ── Background ─────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/dman.webp"
          alt=""
          fill
          sizes="100vw"
          quality={70}
          loading="lazy"
          className="object-cover opacity-40"
          aria-hidden="true"
        />
        {/* Dark overlay — keeps text readable on any bg image */}
        <div className="absolute inset-0 bg-black/70" />
        {/* Subtle top + bottom fades to blend into adjacent sections */}
        <div className="absolute inset-x-0 top-0    h-32 bg-gradient-to-b  from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t  from-black to-transparent" />
      </div>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-5xl mx-auto">

        {/* ── Section header ─────────────────────────────────────────────── */}
        <header className="mb-12 sm:mb-16">

          {/* Index + heading row */}
          <div className="flex items-center gap-4 sm:gap-6 mb-5">
            <span className="text-[9px] font-mono text-white/20 tracking-[0.3em] border border-white/10 px-2 py-1 shrink-0">
              001
            </span>
            <div className="h-px w-6 bg-white/20 shrink-0" />

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extralight tracking-[0.2em] relative select-none">
              ABOUT
              <span
                ref={glitchSpanRedRef}
                className="absolute inset-0 text-red-500 transition-opacity duration-75"
                style={{ transform: 'translate(2px,-1px)', opacity: 0 }}
                aria-hidden="true"
              >ABOUT</span>
              <span
                ref={glitchSpanCyanRef}
                className="absolute inset-0 text-cyan-400 transition-opacity duration-75"
                style={{ transform: 'translate(-2px,1px)', opacity: 0 }}
                aria-hidden="true"
              >ABOUT</span>
            </h2>
          </div>

          {/* Full-width rule */}
          <div className="h-px w-full bg-gradient-to-r from-white/30 via-white/10 to-transparent" />
        </header>

        {/* ── Bio block ──────────────────────────────────────────────────── */}
        <div className="mb-px border-t border-b border-white/[0.07]">
          <div className="grid lg:grid-cols-[200px_1fr] gap-0">

            {/* Left label column — desktop only sidebar */}
            <div className="hidden lg:flex flex-col justify-between border-r border-white/[0.07] py-8 pr-8">
              <div>
                <p className="text-[9px] font-mono text-white/20 tracking-[0.35em] mb-3">PROFILE</p>
                <p className="text-xs font-light tracking-[0.15em] text-white/50 leading-relaxed">
                  A H Khan<br />
                  <span className="text-white/25 text-[10px]">Ahmed Hussain Khan</span>
                </p>
              </div>
              <p className="text-[8px] font-mono text-white/15 tracking-[0.2em] leading-relaxed">
                FULL-STACK<br />DEVELOPER<br />WEB & APP
              </p>
            </div>

            {/* Bio text */}
            <div className="py-8 lg:pl-10">

              {/* Mobile-only name/role */}
              <div className="lg:hidden mb-6 pb-6 border-b border-white/[0.07]">
                <p className="text-[9px] font-mono text-white/20 tracking-[0.35em] mb-2">PROFILE</p>
                <p className="text-sm font-light tracking-[0.08em] text-white/80 mb-0.5">
                  A H Khan
                  <span className="text-white/35 ml-2 text-xs">— Ahmed Hussain Khan</span>
                </p>
                <p className="text-[9px] font-mono text-white/25 tracking-[0.25em]">
                  FULL-STACK DEVELOPER · WEB & APP
                </p>
              </div>

              {/* Paragraphs */}
              <div className="space-y-5 text-[13px] sm:text-sm font-light text-white/60 leading-[1.95] tracking-wide">
                <p>
                  Started coding at 16 with simple HTML, CSS, and JavaScript — without really
                  knowing where it would lead.
                </p>
                <p>
                  Over time, that curiosity turned into building full-stack websites, learning
                  React and Next.js, and developing modern web applications focused on clean
                  design and real-world usability. I've also been exploring mobile app
                  development with React Native while continuing to improve my backend and
                  product-building skills.
                </p>
                <p>
                  Outside of software development, I enjoy studying UAV systems, building
                  drones, and exploring AI technologies through{' '}
                  <span className="text-white/85">AIxRobo</span>, along with independent
                  research around Large Language Models and intelligent systems.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ── Stat row ───────────────────────────────────────────────────── */}
        <div className="grid grid-cols-3 divide-x divide-white/[0.07] border-b border-white/[0.07] mb-px">
          {stats.map(({ value, label, sub }) => (
            <div
              key={label}
              className="py-6 sm:py-8 px-4 sm:px-6 flex flex-col items-center sm:items-start text-center sm:text-left"
            >
              <span
                className="font-extralight text-white/90 leading-none mb-1 tabular-nums"
                style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', letterSpacing: '-0.02em' }}
              >
                {value}
              </span>
              <span className="text-[9px] sm:text-[10px] font-light tracking-[0.2em] text-white/50 mb-0.5">
                {label}
              </span>
              <span className="text-[7px] sm:text-[8px] font-light tracking-[0.15em] text-white/20">
                {sub}
              </span>
            </div>
          ))}
        </div>

        {/* ── GitHub activity ────────────────────────────────────────────── */}
        <GitHubActivity />

        {/* ── Company cards ──────────────────────────────────────────────── */}
        <div className="mt-px grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07] border-t border-b border-white/[0.07] mt-px mb-16 sm:mb-20">
          {companies.map((co) => (
            <div
              key={co.name}
              className="py-8 px-0 sm:px-6 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <p className="text-[8px] font-mono tracking-[0.35em] text-white/20 mb-1.5">
                    {co.role}
                  </p>
                  <h4 className="text-sm sm:text-base font-light tracking-[0.2em] text-white/80">
                    {co.name}
                  </h4>
                </div>
                <span className="text-[8px] font-mono tracking-[0.2em] text-white/20 border border-white/10 px-2 py-1 mt-0.5 shrink-0">
                  {co.tag}
                </span>
              </div>

              {/* Desc */}
              <p className="text-[11px] sm:text-xs text-white/35 font-light leading-relaxed tracking-wide mb-5">
                {co.desc}
              </p>

              {/* Divider */}
              <div className="h-px w-full bg-white/[0.06] mb-5" />

              {/* Bullets */}
              <ul className="space-y-2.5">
                {co.bullets.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[5px] w-1 h-1 bg-white/20 shrink-0" />
                    <span className="text-[10px] sm:text-[11px] font-light tracking-[0.12em] text-white/40 group-hover:text-white/55 transition-colors duration-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
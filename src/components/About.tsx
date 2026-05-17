'use client'
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import GitHubActivity from '@/components/GitHubActivity';

// ─── Static data ──────────────────────────────────────────────────────────────
const skills = [
  {
    title: 'FRONTEND DEVELOPMENT',
    desc: 'Building responsive and modern interfaces using React, Next.js, Tailwind CSS, and scalable frontend architecture.',
    tags: ['REACT', 'NEXT.JS', 'TAILWIND', 'UI/UX'],
  },
  {
    title: 'FULL-STACK DEVELOPMENT',
    desc: 'Developing complete web applications from frontend to backend using Node.js, APIs, databases, and production workflows.',
    tags: ['NODE.JS', 'EXPRESS', 'MONGODB', 'FULL-STACK'],
  },
  {
    title: 'MOBILE APP DEVELOPMENT',
    desc: 'Exploring cross-platform mobile app development with React Native while expanding experience in modern app ecosystems.',
    tags: ['REACT NATIVE', 'ANDROID', 'KOTLIN'],
  },
  {
    title: 'AI & UAV SYSTEMS',
    desc: 'Passionate about AI, autonomous drones, UAV systems, and experimenting with intelligent technologies through AIxRobo.',
    tags: ['AI', 'UAV', 'DRONES', 'LLMs'],
  },
] as const;

const stats = [
  { value: '4+',  label: 'Years',    sub: 'Hands-on Experience'  },
  { value: '30+', label: 'Websites', sub: 'Delivered via NAFROK'  },
  { value: '4',   label: 'Projects', sub: 'Active at AIxRobo'    },
] as const;

const companies = [
  {
    role:    'FOUNDED',
    name:    'NAFROK',
    tag:     'WEB DESIGN',
    desc:    'Professional web design agency delivering full-stack websites for businesses across multiple industries.',
    bullets: ['30+ Client Websites Delivered', 'Multi-industry Portfolio', 'Full-stack Production Systems'],
  },
  {
    role:    'FOUNDED & LEAD',
    name:    'AIxROBO',
    tag:     'AI · ROBOTICS',
    desc:    'Research lab focused on autonomous systems, humanoid robotics, and applied machine learning.',
    bullets: ['AIxRescue — Autonomous Rescue Drone', 'AIxDrone — UAV Flight Systems', 'LLM & Physical Intelligence Research'],
  },
] as const;

// ─── Corner bracket decorations ───────────────────────────────────────────────
const CornerBrackets = () => (
  <>
    <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-white/25 pointer-events-none" />
    <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-white/25 pointer-events-none" />
  </>
);

// ─── About component ──────────────────────────────────────────────────────────
const About = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  // Refs for Intersection Observer + glitch — zero state updates
  const sectionRef        = useRef<HTMLElement>(null);
  const glitchTimerRef    = useRef<ReturnType<typeof setInterval> | null>(null);
  const glitchSpanRedRef  = useRef<HTMLSpanElement>(null);
  const glitchSpanCyanRef = useRef<HTMLSpanElement>(null);

  // Direct DOM glitch — no re-render on every tick
  const triggerGlitch = () => {
    const red  = glitchSpanRedRef.current;
    const cyan = glitchSpanCyanRef.current;
    if (!red || !cyan) return;
    red.style.opacity  = '0.7';
    cyan.style.opacity = '0.7';
    setTimeout(() => {
      if (red)  red.style.opacity  = '0';
      if (cyan) cyan.style.opacity = '0';
    }, 150);
  };

  // Start/stop glitch timer only when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!glitchTimerRef.current) {
            glitchTimerRef.current = setInterval(triggerGlitch, 5000);
          }
        } else {
          if (glitchTimerRef.current) {
            clearInterval(glitchTimerRef.current);
            glitchTimerRef.current = null;
          }
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      if (glitchTimerRef.current) clearInterval(glitchTimerRef.current);
    };
  }, []);

  // Memoized — never re-renders on state changes
  const bgLines = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
      {[0, 1].map((i) => (
        <div
          key={i}
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
          style={{
            top:            `${20 + i * 30}%`,
            animation:      `slideRight ${4 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 1.5}s`,
          }}
        />
      ))}
    </div>
  ), []);

  const floatingBoxes = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
      {[0, 1].map((i) => (
        <div
          key={i}
          className="absolute border border-white/10"
          style={{
            width:          `${200 + i * 100}px`,
            height:         `${200 + i * 100}px`,
            top:            `${10 + i * 15}%`,
            right:          `${-20 + i * 15}%`,
            animation:      `float ${15 + i * 3}s ease-in-out infinite`,
            animationDelay: `${i * 1.2}s`,
            transform:      `rotate(${i * 25}deg)`,
          }}
        />
      ))}
    </div>
  ), []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* ── Background ─────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hex.webp"
          alt=""
          fill
          sizes="100vw"
          quality={75}
          loading="lazy"
          className="object-cover opacity-60"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.45) 100%),
              linear-gradient(to top, black 0%, rgba(0,0,0,0.8) 20%, transparent 50%)
            `,
          }}
        />
        {bgLines}
      </div>

      {floatingBoxes}

      <div className="max-w-5xl mx-auto relative z-10">

        {/* ── Section header ──────────────────────────────────────────── */}
        <div className="mb-14 sm:mb-20">
          <div className="mb-3 space-y-1">
            <p className="text-[8px] font-mono text-gray-700 tracking-widest opacity-50">
              LOADING PROFILE DATA...
            </p>
            <p className="text-[8px] font-mono text-gray-700 tracking-widest opacity-40">
              ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%
            </p>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/90">
                001
              </span>
              <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-white/40 to-transparent" />
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em] relative select-none">
              ABOUT
              {/* Glitch layers — toggled via refs, zero React re-renders */}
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

          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

   <div className="relative bg-black/85 border border-white/10 p-6 sm:p-8 mb-px group hover:border-white/20 transition-colors duration-500">
  <CornerBrackets />
  <div
    className="absolute inset-0 pointer-events-none"
    style={{ background: 'linear-gradient(to bottom right, rgba(255,255,255,0.03), transparent)' }}
  />

  <div className="relative z-10 mb-5 pb-5 border-b border-white/[0.07]">
    <p className="text-[9px] font-mono text-gray-600 tracking-[0.3em] mb-2">PROFILE</p>
    
    <h3 className="text-lg sm:text-xl font-light tracking-[0.08em] text-white mb-1">
      A H Khan
      <span className="text-gray-500 font-extralight text-sm sm:text-base ml-2">
        — Ahmed Hussain Khan
      </span>
    </h3>

    <p className="text-[10px] sm:text-xs font-light tracking-[0.25em] text-gray-500">
      FULL-STACK DEVELOPER · WEB & APP BUILDER
    </p>
  </div>

  <div className="relative z-10 space-y-5 text-sm sm:text-base font-light text-white/75 leading-[1.9] tracking-wide">
    
    <p>
      Started coding at 16 with simple HTML, CSS, and JavaScript — without really
      knowing where it would lead.
    </p>

    <p>
      Over time, that curiosity turned into building full-stack websites, learning
      React and Next.js, and developing modern web applications focused on clean
      design and real-world usability. <br />
     I’ve also been exploring mobile app development with React Native
      while continuing to improve my backend and product-building skills.
    </p>

    <p>
      Outside of software development, I enjoy studying UAV systems, building drones,
      and exploring AI technologies through
      <span className="text-white/90"> AIxRobo</span>, along with independent research
      around Large Language Models and intelligent systems.
    </p>

  </div>
</div>

        {/* ── Stat cards ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-px bg-white/[0.07] mb-px">
          {stats.map(({ value, label, sub }) => (
            <div
              key={label}
              className="bg-black/85 px-4 sm:px-6 py-5 sm:py-6 flex flex-col items-center sm:items-start text-center sm:text-left group hover:bg-black/70 transition-colors duration-300"
            >
              <span
                className="font-extralight text-white/90 leading-none mb-1"
                style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.4rem)', letterSpacing: '-0.02em' }}
              >
                {value}
              </span>
              <span className="text-[10px] sm:text-xs font-light tracking-[0.2em] text-white/60 mb-0.5">
                {label}
              </span>
              <span className="text-[8px] sm:text-[9px] font-light tracking-[0.15em] text-gray-600 group-hover:text-gray-500 transition-colors duration-300">
                {sub}
              </span>
            </div>
          ))}
        </div>
  {/* ── GitHub Activity ──────────────────────────────────────────── */}
        <GitHubActivity />
        {/* ── Company cards ────────────────────────────────────────────── */}
        <div className="grid sm:grid-cols-2 gap-px bg-white/[0.07] mb-16 sm:mb-20">
          {companies.map((co) => (
            <div
              key={co.name}
              className="bg-black/85 p-6 sm:p-7 group hover:bg-black/70 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[8px] font-mono tracking-[0.3em] text-gray-600 mb-1">{co.role}</p>
                  <h4 className="text-sm sm:text-base font-light tracking-[0.2em] text-white/90">
                    {co.name}
                  </h4>
                </div>
                <span className="text-[8px] font-mono tracking-widest text-gray-700 border border-white/10 px-2 py-1 mt-1">
                  {co.tag}
                </span>
              </div>

              <p className="text-[10px] sm:text-xs text-gray-500 font-light leading-relaxed tracking-wide mb-4">
                {co.desc}
              </p>

              <div className="h-px w-full bg-white/[0.07] mb-4" />

              <div className="space-y-2">
                {co.bullets.map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-1 h-1 bg-white/25 flex-shrink-0" />
                    <span className="text-[9px] sm:text-[10px] font-light tracking-[0.15em] text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      

      

        {/* ── Section footer ───────────────────────────────────────────── */}
        <div className="mt-14 sm:mt-20 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/15" />
          <p className="text-[8px] font-mono text-gray-700 tracking-widest">END OF PROFILE</p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/15" />
        </div>

      </div>
    </section>
  );
};

export default About;
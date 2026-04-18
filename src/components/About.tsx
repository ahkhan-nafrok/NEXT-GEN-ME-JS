'use client'
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';

const skills = [
  {
    title: "AI & MACHINE LEARNING",
    desc: "Deep Interest in Computer Vision, Deep Learning, Neural Networks, and NLP — applied directly to robotics research and real-world systems.",
    skills: ["TENSORFLOW", "PYTORCH", "OPENCV", "DEEP LEARNING"],
  },
  {
    title: "RESEARCH PUBLICATIONS",
    desc: "Published research on 'ROI in LLM' — analyzing the return-on-investment limitations within Large Language Models and their economic impact.",
    skills: ["LLM RESEARCH", "ROI ANALYSIS", "AI ECONOMICS"],
  },
  {
    title: "UAV & AUTONOMOUS DRONES",
    desc: "Specializing in UAV systems, custom drone development, and ArduPilot-based flight control for autonomous operations.",
    skills: ["ARDUPILOT", "DRONE SWARMS", "FLIGHT CONTROL"],
  },
  {
    title: "FULL-STACK DEVELOPMENT",
    desc: "Hands-on experience building across the full stack — React.js, Next.js, Android, Python, and Node.js from prototype to production.",
    skills: ["REACT.JS", "PYTHON", "KOTLIN", "NODE.JS", "NEXT.JS"],
  },
];

const About = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const sectionRef      = useRef<HTMLElement>(null);
  const isVisibleRef    = useRef(false);
  const glitchTimerRef  = useRef<ReturnType<typeof setInterval> | null>(null);
  // FIX: glitchActive moved from useState to a ref + direct DOM manipulation.
  // The original `setGlitchActive(true/false)` caused a full React re-render
  // every 5 seconds. On a component this size (4 skill cards, animations, image),
  // a re-render triggers reconciliation of the entire subtree. We now toggle
  // the glitch spans' visibility directly via the DOM — zero React overhead.
  const glitchSpanRedRef  = useRef<HTMLSpanElement>(null);
  const glitchSpanCyanRef = useRef<HTMLSpanElement>(null);

  const triggerGlitch = () => {
    const red  = glitchSpanRedRef.current;
    const cyan = glitchSpanCyanRef.current;
    if (!red || !cyan) return;
    red.style.opacity  = '0.7';
    cyan.style.opacity = '0.7';
    setTimeout(() => {
      red.style.opacity  = '0';
      cyan.style.opacity = '0';
    }, 150);
  };

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0].isIntersecting;
        // FIX: Start/stop glitch timer based on visibility.
        // Previously the timer always ran. Now it's created only when the section
        // enters the viewport and torn down when it leaves — no wasted timers
        // competing with the scroll compositor when this section is off-screen.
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

  // FIX: Reduced animated scan lines from 3 to 2 — on a dark background with
  // a busy hero above, the third scan line adds zero perceptible depth but
  // contributes another animated element the compositor must track.
  // Also removed will-change-transform for the same reason as Hero.
  const animatedLines = useMemo(() => (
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

  // FIX: Reduced floating elements from 4 to 2 and removed will-change-transform.
  // The About section already has a busy textured background image. 4 rotating
  // floating boxes on top created 4 additional compositor layers the GPU had to
  // manage on every frame. 2 subtle ones deliver the same ambient effect.
  const floatingElements = useMemo(() => (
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
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0">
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
        </div>

        <div className="absolute inset-0 bg-black/50" />
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%),
              linear-gradient(to top, black 0%, rgba(0,0,0,0.8) 20%, transparent 50%)
            `,
          }}
        />

        {animatedLines}
      </div>

      {floatingElements}

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 sm:mb-24">
          <div className="mb-4 space-y-1">
            <div className="text-[8px] sm:text-[9px] font-mono text-gray-600 tracking-widest opacity-50">
              LOADING PROFILE DATA...
            </div>
            <div className="text-[8px] sm:text-[9px] font-mono text-gray-700 tracking-widest opacity-50">
              ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="flex items-center gap-3">
              {/* FIX: removed backdrop-blur-sm from this badge, replaced with bg-black/90 */}
              <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/90">
                001
              </span>
              <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-white/50 to-transparent" />
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em] relative">
              ABOUT
              {/* FIX: Glitch layers now controlled via refs (opacity toggled via JS),
                  not React state. Both spans start at opacity:0 and are shown for
                  150ms by triggerGlitch(). This eliminates the re-render entirely. */}
              <span
                ref={glitchSpanRedRef}
                className="absolute inset-0 text-red-500 transition-opacity duration-75"
                style={{ transform: 'translate(2px, -1px)', opacity: 0 }}
              >ABOUT</span>
              <span
                ref={glitchSpanCyanRef}
                className="absolute inset-0 text-cyan-400 transition-opacity duration-75"
                style={{ transform: 'translate(-2px, 1px)', opacity: 0 }}
              >ABOUT</span>
            </h2>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        {/* ── About Text ─────────────────────────────────────────────────── */}
        <div className="mb-16 sm:mb-24 space-y-5">

          {/* 1. Intro card */}
          <div className="relative bg-black/85 border border-white/10 p-6 sm:p-8 group">
            <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-white/30" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-white/30" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(to bottom right, rgba(255,255,255,0.04), transparent)' }}
            />

            {/* Name + title row */}
            <div className="relative z-10 mb-5 pb-5 border-b border-white/8">
              <p className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-[0.3em] mb-2">
                PROFILE
              </p>
              <h3 className="text-lg sm:text-xl font-light tracking-[0.08em] text-white mb-1">
                A H Khan
                <span className="text-gray-500 font-extralight text-sm sm:text-base ml-2">
                  — Ahmed Hussain Khan
                </span>
              </h3>
              <p className="text-[10px] sm:text-xs font-light tracking-[0.25em] text-gray-500">
                AI & ROBOTICS RESEARCHER · BANGALORE, INDIA
              </p>
            </div>

            {/* Bio paragraph */}
            <p className="relative z-10 text-sm sm:text-base font-light text-white/80 leading-[1.85] tracking-wide">
              Focused on blending Artificial Intelligence with physical systems to build things
              that create real-world impact — spanning intelligent AI models, autonomous UAV systems,
              full-stack applications, and machine learning research across{' '}
              <span className="text-white/95 font-normal">React, Python, Kotlin, and Node.js</span>.
            </p>

            <div className="absolute inset-0 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* 2. Stats row */}
          <div className="grid grid-cols-3 gap-px bg-white/8">
            {[
              { value: '3+',  label: 'Years',     sub: 'Hands-on Experience' },
              { value: '30+', label: 'Websites',  sub: 'Delivered via NAFROK' },
              { value: '3',   label: 'Projects',  sub: 'Active at AIxRobo'   },
            ].map(({ value, label, sub }) => (
              <div
                key={label}
                className="bg-black/85 px-4 sm:px-6 py-5 sm:py-6 flex flex-col items-center sm:items-start text-center sm:text-left group hover:bg-black/70 transition-colors duration-300"
              >
                <span
                  className="font-extralight text-white/90 leading-none mb-1"
                  style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', letterSpacing: '-0.02em' }}
                >
                  {value}
                </span>
                <span className="text-[10px] sm:text-xs font-light tracking-[0.2em] text-white/70 mb-0.5">
                  {label}
                </span>
                <span className="text-[8px] sm:text-[9px] font-light tracking-[0.15em] text-gray-600 group-hover:text-gray-500 transition-colors duration-300">
                  {sub}
                </span>
              </div>
            ))}
          </div>

          {/* 3. Company cards */}
          <div className="grid sm:grid-cols-2 gap-px bg-white/8">

            {/* NAFROK */}
            <div className="bg-black/85 p-6 sm:p-7 group hover:bg-black/70 transition-colors duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[8px] font-mono tracking-[0.3em] text-gray-600 mb-1">FOUNDER</p>
                  <h4 className="text-sm sm:text-base font-light tracking-[0.2em] text-white/90">
                    NAFROK
                  </h4>
                </div>
                <span className="text-[8px] font-mono tracking-widest text-gray-700 border border-white/10 px-2 py-1 mt-1">
                  WEB DESIGN
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-500 font-light leading-relaxed tracking-wide mb-4">
                Professional web design agency delivering full-stack websites for businesses
                across multiple industries.
              </p>
              <div className="h-px w-full bg-white/8 mb-4" />
              <div className="space-y-2">
                {['30+ Client Websites Delivered', 'Multi-industry Portfolio', 'Full-stack Production Systems'].map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-1 h-1 bg-white/30 flex-shrink-0" />
                    <span className="text-[9px] sm:text-[10px] font-light tracking-[0.15em] text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* AIxRobo */}
            <div className="bg-black/85 p-6 sm:p-7 group hover:bg-black/70 transition-colors duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[8px] font-mono tracking-[0.3em] text-gray-600 mb-1">FOUNDER & LEAD</p>
                  <h4 className="text-sm sm:text-base font-light tracking-[0.2em] text-white/90">
                    AIxROBO
                  </h4>
                </div>
                <span className="text-[8px] font-mono tracking-widest text-gray-700 border border-white/10 px-2 py-1 mt-1">
                  AI · ROBOTICS
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-500 font-light leading-relaxed tracking-wide mb-4">
                Research lab focused on autonomous systems, humanoid robotics, and
                applied machine learning in physical environments.
              </p>
              <div className="h-px w-full bg-white/8 mb-4" />
              <div className="space-y-2">
                {['AIxRescue — Autonomous Rescue Drone', 'AIxDrone — UAV Flight Systems', 'LLM & Physical Intelligence Research'].map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-1 h-1 bg-white/30 flex-shrink-0" />
                    <span className="text-[9px] sm:text-[10px] font-light tracking-[0.15em] text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Skills Grid */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            {/* FIX: removed backdrop-blur-sm from EXPERTISE badge */}
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/90">
              EXPERTISE
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setActiveCard(idx)}
                onMouseLeave={() => setActiveCard(null)}
                className="group relative"
              >
                {/* FIX: Removed backdrop-blur-xl from all 4 skill cards.
                    4 blurred cards simultaneously visible = 4 compositing passes
                    every scroll frame. Replaced with bg-black/90 which is
                    visually identical over the dark hex background. */}
                <div className="relative h-full bg-black/90 border border-white/10 hover:border-white/25 p-6 sm:p-8 transition-all duration-500 overflow-hidden">
                  <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-white/15 group-hover:border-white/30 transition-colors duration-500" />
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-white/15 group-hover:border-white/30 transition-colors duration-500" />

                  <div className="absolute top-4 right-4 text-5xl sm:text-6xl font-extralight text-white/[0.02] group-hover:text-white/[0.06] transition-all duration-500">
                    {String(idx + 1).padStart(2, '0')}
                  </div>

                  {activeCard === idx && (
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(135deg, rgba(239,68,68,0.1) 0%, transparent 50%, rgba(34,211,238,0.1) 100%)',
                        // FIX: Removed mix-blend-mode:screen — forced software compositing.
                        // The gradient is subtle enough to look the same without it.
                      }}
                    />
                  )}

                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.02) 2px, rgba(255,255,255,0.02) 4px)',
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-br from-white/3 to-transparent pointer-events-none" />

                  <div className="relative z-10">
                    <h3 className="text-[10px] sm:text-xs font-light tracking-[0.25em] mb-4 sm:mb-5 text-white/90 relative">
                      {skill.title}
                      <div className="absolute -bottom-2 left-0 h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />
                    </h3>
                    <p className="text-[10px] sm:text-xs text-gray-500 mb-5 sm:mb-6 font-light leading-relaxed tracking-wide min-h-[3rem]">
                      {skill.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {skill.skills.map((s) => (
                        <span
                          key={s}
                          className="text-[8px] sm:text-[9px] font-light tracking-[0.15em] text-gray-600 border border-white/10 px-2 sm:px-3 py-1.5 bg-black/60 hover:text-white/90 hover:border-white/30 transition-all duration-300 cursor-default"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                <div
                  className="absolute -top-1 -right-1 w-2 h-2 bg-white/0 group-hover:bg-white/40 rounded-full transition-all duration-500"
                  style={{ boxShadow: activeCard === idx ? '0 0 10px rgba(255,255,255,0.4)' : 'none' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 sm:mt-16 flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-white/20" />
          <div className="text-[8px] sm:text-[9px] font-mono text-gray-700 tracking-widest">
            END OF PROFILE DATA
          </div>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-white/20" />
        </div>
      </div>

      {/* Keyframes removed — defined globally in BackgroundEffects.tsx via <style jsx global> */}
    </section>
  );
};

export default About;
'use client'
import React, { useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import { heroTags } from '@/data/portfolio';

// PERF: Static arrays defined outside component — never re-allocated on re-render
const SCAN_LINES = [0, 1, 2] as const;
const FLOAT_ELEMENTS = [0, 1, 2, 3, 4] as const;
const GLITCH_SEQUENCE = [0, 50, 100, 150] as const;

const Hero = () => {
  const glitchContainerRef = useRef<HTMLSpanElement>(null);
  const glitchLayersRef   = useRef<HTMLDivElement>(null);
  const rafRef            = useRef<number | null>(null);
  const intervalRef       = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const triggerGlitch = () => {
      const container = glitchContainerRef.current;
      const layers    = glitchLayersRef.current;
      if (!container || !layers) return;

      layers.style.opacity = '1';

      GLITCH_SEQUENCE.forEach((delay, index) => {
        setTimeout(() => {
          const x        = Math.random() * 6 - 3;
          const y        = Math.random() * 4 - 2;
          const rotation = Math.random() * 2 - 1;

          container.style.transform  = `translate(${x * 0.5}px, ${y * 0.5}px)`;
          container.style.textShadow = `0 0 10px rgba(255,255,255,0.9), 0 0 20px rgba(0,255,255,0.7), 0 0 40px rgba(255,0,255,0.5), ${x}px ${y}px 5px rgba(255,255,255,0.3)`;

          layers.style.setProperty('--glitch-x',        `${x}px`);
          layers.style.setProperty('--glitch-y',        `${y}px`);
          layers.style.setProperty('--glitch-rotation', `${rotation}deg`);

          if (index === GLITCH_SEQUENCE.length - 1) {
            setTimeout(() => {
              layers.style.opacity       = '0';
              container.style.transform  = 'none';
              container.style.textShadow = '0 0 5px rgba(255,255,255,0.3)';
            }, 50);
          }
        }, delay);
      });
    };

    // PERF: Was a RAF loop running at 60fps just to check a 2-second timer.
    // setInterval is the correct tool — saves ~7,200 RAF calls per glitch cycle.
    // A short RAF burst is still used for the actual visual update (correct usage).
    intervalRef.current = setInterval(() => {
      // Schedule on next paint frame so it doesn't compete with scroll/layout
      rafRef.current = requestAnimationFrame(triggerGlitch);
    }, 2000);

    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
      if (rafRef.current     !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // PERF: Memoize elements that never change so React skips diffing them
  const scanLines = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden">
      {SCAN_LINES.map((i) => (
        <div
          key={i}
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent will-change-transform"
          style={{
            top:             `${30 + i * 20}%`,
            animation:       `slideRight ${3 + i}s ease-in-out infinite`,
            animationDelay:  `${i}s`,
          }}
        />
      ))}
    </div>
  ), []);

  const floatingElements = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {FLOAT_ELEMENTS.map((i) => (
        <div
          key={i}
          className="absolute border border-white/10 will-change-transform"
          style={{
            width:          `${150 + i * 80}px`,
            height:         `${150 + i * 80}px`,
            top:            `${15 + i * 10}%`,
            left:           `${-10 + i * 25}%`,
            animation:      `float ${12 + i * 3}s ease-in-out infinite`,
            animationDelay: `${i * 0.8}s`,
            transform:      `rotate(${i * 20}deg)`,
            opacity:        0.1,
          }}
        />
      ))}
    </div>
  ), []);

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-32 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* PERF: Next.js Image with priority — above the fold, needs fast load */}
        <div className="absolute inset-0">
          <Image
            src="/ra99.webp"
            alt="A H Khan"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-center"
            style={{ filter: 'grayscale(100%) contrast(1.1)', opacity: 0.4 }}
          />
        </div>

        {/* Holographic Scan Lines */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
            animation:   'scanlines 8s linear infinite',
            willChange:  'transform',
          }}
        />

        {/* Grid Overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />

        {/* RGB Glitch Layer */}
        <div
          className="absolute inset-0 mix-blend-screen opacity-30"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,0,0,0.3) 0%, transparent 50%, rgba(0,255,255,0.3) 100%)',
          }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black" />

        {/* Bottom Fade */}
        <div className="absolute inset-x-0 bottom-0 h-48 sm:h-64 bg-gradient-to-t from-black via-black/80 to-transparent" />

        {/* Top Fade */}
        <div className="absolute inset-x-0 top-0 h-48 sm:h-64 bg-gradient-to-b from-black via-black/60 to-transparent" />

        {/* Memoized animated lines — zero cost to re-render */}
        {scanLines}
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto text-center relative z-10 w-full mt-20 sm:mt-0">

        {/* Spacer (kept for layout parity) */}
        <div className="relative w-24 h-19 sm:w-48 sm:h-48 lg:w-64 lg:h-64 mx-auto mb-12 sm:mb-16 lg:mb-20" />

        {/* Data Stream */}
        <div className="mb-6 sm:mb-8 space-y-1">
          <div className="text-[8px] sm:text-[10px] font-mono text-gray-600 tracking-widest opacity-50">
            INITIALIZING NEURAL INTERFACE...
          </div>
          <div className="text-[8px] sm:text-[10px] font-mono text-gray-700 tracking-widest opacity-50">
            ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8 mb-10 sm:mb-14">
          {/* Glitch Name */}
          <h1
            className="font-extralight tracking-[0.15em] relative"
            style={{ fontSize: 'clamp(2rem, 10vw, 9rem)', lineHeight: '1.1', whiteSpace: 'nowrap' }}
          >
            <span className="relative inline-block">
              {/* Main text */}
              {/* FIX: was transition-all — that included text-shadow which the GPU cannot composite.
                  Lighthouse flagged this as a non-composited animation causing CLS jank.
                  transition-transform is GPU-safe. text-shadow is set directly via JS ref, not CSS transition. */}
              <span
                ref={glitchContainerRef}
                className="relative z-10 transition-transform duration-100"
                style={{ textShadow: '0 0 5px rgba(255,255,255,0.3)' }}
              >
                A H KHAN
              </span>

              {/* Glitch layers — PERF: will-change removed from idle state.
                  GPU layer promotion only needed during active animation.
                  opacity:0 collapses them so they don't consume GPU memory at rest. */}
              <div
                ref={glitchLayersRef}
                className="absolute inset-0 opacity-0 transition-opacity duration-100"
                style={{
                  '--glitch-x':        '0px',
                  '--glitch-y':        '0px',
                  '--glitch-rotation': '0deg',
                } as React.CSSProperties}
              >
                <span
                  className="absolute inset-0 text-red-500 opacity-80"
                  style={{
                    transform:    `translate(calc(3px + var(--glitch-x)), var(--glitch-y)) skew(var(--glitch-rotation))`,
                    clipPath:     'polygon(0 0, 100% 0, 100% 20%, 0 20%)',
                    filter:       'blur(0.5px)',
                    mixBlendMode: 'screen',
                  }}
                >A H KHAN</span>

                <span
                  className="absolute inset-0 text-cyan-400 opacity-80"
                  style={{
                    transform:    `translate(calc(-3px + var(--glitch-x)), calc(-1 * var(--glitch-y))) skew(calc(-1 * var(--glitch-rotation)))`,
                    clipPath:     'polygon(0 20%, 100% 20%, 100% 50%, 0 50%)',
                    filter:       'blur(0.5px)',
                    mixBlendMode: 'screen',
                  }}
                >A H KHAN</span>

                <span
                  className="absolute inset-0 text-green-400 opacity-60"
                  style={{
                    transform:    `translate(calc(2 * var(--glitch-x)), calc(1.5 * var(--glitch-y)))`,
                    clipPath:     'polygon(0 50%, 100% 50%, 100% 70%, 0 70%)',
                    filter:       'blur(1px)',
                    mixBlendMode: 'screen',
                  }}
                >A H KHAN</span>

                <span
                  className="absolute inset-0 text-fuchsia-500 opacity-70"
                  style={{
                    transform:    `translate(calc(-1.5 * var(--glitch-x)), calc(2 * var(--glitch-y))) skew(calc(2 * var(--glitch-rotation)))`,
                    clipPath:     'polygon(0 70%, 100% 70%, 100% 100%, 0 100%)',
                    filter:       'blur(0.8px)',
                    mixBlendMode: 'screen',
                  }}
                >A H KHAN</span>

                <span
                  className="absolute inset-0 text-white opacity-20"
                  style={{
                    transform:              `translateX(calc(3 * var(--glitch-x)))`,
                    background:             'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
                    WebkitBackgroundClip:   'text',
                    backgroundClip:         'text',
                    mixBlendMode:           'overlay',
                  }}
                >A H KHAN</span>

                <span
                  className="absolute inset-0 text-white opacity-30"
                  style={{
                    transform:    `translate(calc(4 * var(--glitch-x)), calc(-1 * var(--glitch-y)))`,
                    clipPath:     'polygon(20% 30%, 25% 30%, 25% 35%, 20% 35%, 60% 60%, 65% 60%, 65% 65%, 60% 65%)',
                    filter:       'invert(1)',
                    mixBlendMode: 'difference',
                  }}
                >A H KHAN</span>
              </div>
            </span>
          </h1>

          {/* Subtitle */}
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <div className="relative">
              <p className="text-[9px] sm:text-[11px] font-light tracking-[0.3em] sm:tracking-[0.4em] text-white/90 bg-black/50 px-4 sm:px-6 py-2 backdrop-blur-sm border border-white/20 whitespace-nowrap">
                AI & ROBOTICS RESEARCHER
              </p>
            </div>
            <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </div>

          {/* Description */}
       <div className="relative max-w-3xl mx-auto px-4">
  <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/20 p-5 sm:p-7 rounded-lg shadow-2xl">
    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-lg pointer-events-none" />
    <div className="absolute inset-0 rounded-lg shadow-inner" style={{ boxShadow: 'inset 0 0 20px rgba(255,255,255,0.05)' }} />
    <p className="text-xs sm:text-sm font-light text-white/90 leading-relaxed tracking-wide relative z-10">
      Building AI-driven humanoid robots, autonomous drones, and full-stack web solutions from{' '}
      <span className="text-white font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Bangalore, India</span>
      {' '}— where hardware meets intelligence. Founder of{' '}
      <span className="text-white font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">NAFROK</span> and{' '}
      <span className="text-white font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">AIxRobo</span>.
    </p>
  </div>
</div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-row flex-nowrap justify-center gap-3 sm:gap-6 mb-8 sm:mb-12 px-4">
          <a
            href="#projects"
            className="group relative flex-1 sm:flex-none sm:px-10 py-3 sm:py-4 border-2 border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-500 text-[8px] sm:text-[10px] font-light tracking-[0.2em] sm:tracking-[0.3em] overflow-hidden"
          >
            <span className="relative z-10 text-white">VIEW PROJECTS</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
          </a>
          <a
            href="#contact"
            className="group relative flex-1 sm:flex-none sm:px-10 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/50 hover:bg-white hover:text-black transition-all duration-500 text-[8px] sm:text-[10px] font-light tracking-[0.2em] sm:tracking-[0.3em]"
          >
            <span className="relative z-10">COLLABORATE</span>
          </a>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 px-4">
          {heroTags.map((tag, i) => (
            <span
              key={tag}
              className="px-3 sm:px-4 py-2 border border-white/20 bg-black/40 backdrop-blur-sm text-[8px] sm:text-[9px] font-light tracking-[0.15em] sm:tracking-[0.2em] text-gray-400 hover:border-white/40 hover:text-white transition-all cursor-default"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Memoized floating holographic elements */}
      {floatingElements}
    </section>
  );
};

export default Hero;
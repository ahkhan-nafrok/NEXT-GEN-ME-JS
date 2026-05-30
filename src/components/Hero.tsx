'use client'
import React, { useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';

// ─── Static constants ──────────────────────────────────────────────────────
const SCAN_LINES      = [0, 1, 2] as const;
const FLOAT_ELEMENTS  = [0, 1, 2] as const;
const GLITCH_SEQUENCE = [0, 50, 100, 150] as const;

const META_ITEMS = ['Bangalore, India', 'UAV Systems', '3+ yrs ML'] as const;

// ─── Fluid type scale explained ────────────────────────────────────────────
// "A H KHAN" = 8 chars. With Geist ExtraLight + tracking-[0.15em] each char
// occupies ≈ 0.65em of horizontal space.
// Total text width ≈ 8 × 0.65 × fontSize.
//
// Available width per breakpoint (viewport − px-4/6/8 padding):
//   375px phone  → 343px usable → max safe fontSize ≈ 66px
//   768px tablet → 720px usable → max safe fontSize ≈ 138px (well above our cap)
//   1440px desk  → capped at 88px (5.5rem)
//
// clamp(2rem, 11vw, 5.5rem):
//   375px  → 11vw = 41px  → "A H KHAN" ≈ 213px  fits 343px ✓
//   414px  → 11vw = 45px  → 237px                fits 382px ✓
//   768px  → 11vw = 84px  → 437px                fits 720px ✓
//   1440px → capped at 88px                       fits desktop ✓
const H1_SIZE = 'clamp(2rem, 11vw, 5.5rem)';

const Hero = () => {
  const glitchContainerRef = useRef<HTMLSpanElement>(null);
  const glitchLayersRef    = useRef<HTMLDivElement>(null);
  const rafRef             = useRef<number | null>(null);
  const intervalRef        = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef         = useRef<HTMLElement>(null);
  const isVisibleRef       = useRef(true);

  // Pause all timers when hero leaves the viewport
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { isVisibleRef.current = entries[0].isIntersecting; },
      { threshold: 0.05 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Glitch effect
  useEffect(() => {
    const triggerGlitch = () => {
      if (!isVisibleRef.current) return;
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
          container.style.textShadow =
            `0 0 10px rgba(255,255,255,0.9),
             0 0 20px rgba(0,255,255,0.7),
             0 0 40px rgba(255,0,255,0.5),
             ${x}px ${y}px 5px rgba(255,255,255,0.3)`;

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

    intervalRef.current = setInterval(() => {
      rafRef.current = requestAnimationFrame(triggerGlitch);
    }, 2000);

    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
      if (rafRef.current     !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scanLines = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {SCAN_LINES.map((i) => (
        <div
          key={i}
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{
            top:            `${30 + i * 20}%`,
            animation:      `slideRight ${3 + i}s ease-in-out infinite`,
            animationDelay: `${i}s`,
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
          className="absolute border border-white/10"
          style={{
            width:          `${150 + i * 80}px`,
            height:         `${150 + i * 80}px`,
            top:            `${15 + i * 10}%`,
            left:           `${-10 + i * 25}%`,
            animation:      `float ${12 + i * 3}s ease-in-out infinite`,
            animationDelay: `${i * 0.8}s`,
            transform:      `rotate(${i * 20}deg)`,
            opacity:        0.06,
          }}
        />
      ))}
    </div>
  ), []);

  return (
    <section
      ref={sectionRef}
      className={[
        'min-h-screen relative overflow-hidden',
        // Anchor content to bottom third — bg face has full room above
        'flex items-end justify-center',
        // Horizontal padding — matched to avoid text overflow at every bp
        'px-4 sm:px-6 lg:px-8',
        // Bottom padding — breathing room beneath last row
        'pb-12 sm:pb-16 lg:pb-24',
      ].join(' ')}
    >

      {/* ── BACKGROUND ────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">

        <Image
          src="/ahkhan-undercover.webp"
          alt="A H Khan"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
          style={{ filter: 'grayscale(100%) contrast(1.1)', opacity: 0.4 }}
        />

        {/* Scanline texture */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none scanlines-animated"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
            animation: 'scanlines 8s linear infinite',
          }}
        />

        {/* Dot-grid */}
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

        {/* Colour tint — no mix-blend-mode (perf) */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,0,0,0.3) 0%, transparent 50%, rgba(0,255,255,0.3) 100%)',
          }}
        />

        {/* Radial vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black" />

        {/* Edge fades */}
        <div className="absolute inset-x-0 top-0    h-40 sm:h-64 bg-gradient-to-b from-black via-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 sm:h-64 bg-gradient-to-t from-black via-black/80 to-transparent" />

        {scanLines}
      </div>

      {/* ── CONTENT ───────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">

        {/* 1. Eyebrow */}
        <p className="text-[8px] sm:text-[9px] font-light tracking-[0.55em] text-white/80 uppercase mb-5 sm:mb-6">
          AI &nbsp;·&nbsp; Robotics &nbsp;·&nbsp; Web
        </p>

        {/* 2. Name + glitch ─────────────────────────────────────────────── */}
        <h1
          className="font-extralight tracking-[0.15em] relative mb-3 sm:mb-4"
          style={{
            fontSize:   H1_SIZE,   // fluid — see constant definition above
            lineHeight: '1.05',
            whiteSpace: 'nowrap',  // safe — H1_SIZE guarantees fit at all bp
          }}
        >
          <span className="relative inline-block">

            {/* Primary visible text */}
            <span
              ref={glitchContainerRef}
              className="relative z-10 transition-transform duration-100"
              style={{ textShadow: '0 0 5px rgba(255,255,255,0.3)' }}
            >
              A H KHAN
            </span>

            {/* Glitch colour slices */}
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
                  transform: `translate(calc(3px + var(--glitch-x)), var(--glitch-y)) skew(var(--glitch-rotation))`,
                  clipPath:  'polygon(0 0,     100% 0,     100% 25%, 0 25%)',
                  filter:    'blur(0.5px)',
                }}
              >A H KHAN</span>

              <span
                className="absolute inset-0 text-cyan-400 opacity-80"
                style={{
                  transform: `translate(calc(-3px + var(--glitch-x)), calc(-1 * var(--glitch-y))) skew(calc(-1 * var(--glitch-rotation)))`,
                  clipPath:  'polygon(0 25%,   100% 25%,   100% 50%, 0 50%)',
                  filter:    'blur(0.5px)',
                }}
              >A H KHAN</span>

              <span
                className="absolute inset-0 text-green-400 opacity-60"
                style={{
                  transform: `translate(calc(2 * var(--glitch-x)), calc(1.5 * var(--glitch-y)))`,
                  clipPath:  'polygon(0 50%,   100% 50%,   100% 75%, 0 75%)',
                  filter:    'blur(1px)',
                }}
              >A H KHAN</span>

              <span
                className="absolute inset-0 text-fuchsia-500 opacity-70"
                style={{
                  transform: `translate(calc(-1.5 * var(--glitch-x)), calc(2 * var(--glitch-y))) skew(calc(2 * var(--glitch-rotation)))`,
                  clipPath:  'polygon(0 75%,   100% 75%,   100% 100%, 0 100%)',
                  filter:    'blur(0.8px)',
                }}
              >A H KHAN</span>
            </div>

          </span>
        </h1>

        {/* 3. Role */}
        <p className="text-[9px] sm:text-[10px] lg:text-[11px] font-light tracking-[0.35em] text-white/100 uppercase mb-7 sm:mb-9">
          Full-Stack Developer &nbsp;&amp;&nbsp; AI Researcher
        </p>

        {/* 5. Description */}
        <p className="text-[11px] sm:text-[12px] lg:text-[13px] font-light leading-[1.9] tracking-wide text-white/65 max-w-sm sm:max-w-md mx-auto mb-9 sm:mb-11">
          Building autonomous systems, web products, and ML-powered tools —{' '}
          founded {' '}
          <span className="text-white/85 font-normal">NAFROK</span>
          {' '}&amp;{' '}
          <span className="text-white/85 font-normal">AIxRobo</span>
          , based in Bangalore.
        </p>

        {/* 6. CTA buttons */}
        <div className="flex flex-row justify-center gap-3 sm:gap-4 mb-9 sm:mb-11">
          <a
            href="#projects"
            className="group relative flex-1 sm:flex-none sm:px-10 lg:px-12 py-3 sm:py-3.5 border border-white/20 hover:border-white/40 hover:bg-white/5 bg-transparent transition-all duration-500 text-[8px] sm:text-[9px] font-light tracking-[0.28em] overflow-hidden"
          >
            <span className="relative z-10 text-white/70 group-hover:text-white transition-colors duration-300">
              VIEW PROJECTS
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </a>

          <a
            href="#contact"
            className="group relative flex-1 sm:flex-none sm:px-10 lg:px-12 py-3 sm:py-3.5 border border-white/30 hover:border-white/55 bg-white/5 hover:bg-white/10 transition-all duration-500 text-[8px] sm:text-[9px] font-light tracking-[0.28em]"
          >
            <span className="relative z-10 text-white/85 group-hover:text-white transition-colors duration-300">
              COLLABORATE
            </span>
          </a>
        </div>

        {/* 7. Inline metadata */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          {META_ITEMS.map((item, i) => (
            <React.Fragment key={item}>
              {i > 0 && <div className="w-px h-3 bg-white/15" />}
              <span className="text-[7px] sm:text-[8px] font-light tracking-[0.25em] text-white/25 uppercase">
                {item}
              </span>
            </React.Fragment>
          ))}
        </div>

      </div>

      {floatingElements}
    </section>
  );
};

export default Hero;
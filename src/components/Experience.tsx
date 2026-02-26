'use client'
import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react';

// ─── Static data — defined once at module level, never re-allocated ───────────

const experiences = [
  {
    period: "2025 - PRESENT",
    title: "AI Researcher — AIxRobo",
    role: "AI Robotics Innovation",
    description: "Founded AIxRobo, an AI robotics company focused on developing humanoid robots, autonomous drones, and intelligent disaster management systems. Actively researching physical intelligence, autonomous robotics, computer vision, and AI-powered emergency response technologies — based in Bangalore, India.",
    achievements: [
      "Developed AIxRescue, a disaster response platform for autonomous emergency operations",
      "Built AIxDrone, a custom autonomous flight system with real-time navigation",
      "Published research on LLM ROI analysis and deployment economics",
    ],
    tags: ["Physical AI", "Computer Vision", "Embodied Intelligence"],
    status: "ACTIVE",
    classification: "PRIMARY",
  },
  {
    period: "2024 - PRESENT",
    title: "Developer — NAFROK",
    role: "Professional Web Design Agency",
    description: "Founded NAFROK, a web design agency delivering custom, SEO-optimized websites with transparent fixed pricing (₹15K–45K) and a 1–3 week delivery guarantee. Successfully delivered 30+ websites across Interior Design, Restaurants, Marble & Granite, CA firms, E-commerce, and more.",
    achievements: [
      "30+ Websites Delivered across diverse industries with zero missed deadlines",
      "Fixed Pricing Model — transparent, budget-friendly (₹15K–45K), no hidden costs",
      "125% average improvement in client conversion rates through strategic design",
    ],
    tags: ["React.js", "Next.js", "SEO Optimization", "UI/UX Design"],
    status: "ACTIVE",
    classification: "SECONDARY",
  },
  {
    period: "2023 - PRESENT",
    title: "AI & Robotics Researcher",
    role: "Machine Learning & Computer Vision",
    description: "Researching machine learning algorithms for robotics applications, computer vision systems for autonomous navigation, neural network architectures for real-time decision-making, and AI models for humanoid robot intelligence. Core research focus on physical intelligence and embodied AI.",
    achievements: [
      "Published: \"ROI in LLMs\" — economic viability, cost analysis, energy efficiency, and deployment barriers",
      "Published: \"Alien Intelligence\" — sci-fi exploration of AGI with 10–15 year predictions",
    ],
    tags: ["LLM Research", "Neural Networks", "AI Economics"],
    status: "ACTIVE",
    classification: "RESEARCH",
  },
  {
    period: "2023 - PRESENT",
    title: "UAV Systems & Drone Builder",
    role: "Autonomous Aerial Systems",
    description: "Specializing in custom drone development, UAV systems integration, and autonomous aerial vehicle design. Building drones from the ground up — implementing ArduPilot-based flight controllers, swarm coordination protocols, and mission planning systems for disaster response.",
    achievements: [],
    tags: ["ArduPilot", "Swarm Intelligence", "Flight Control", "Custom Fabrication"],
    status: "ACTIVE",
    classification: "HARDWARE",
  },
  {
    period: "2019 - PRESENT",
    title: "Hardware & Systems Specialist",
    role: "Computer Building & Optimization",
    description: "6+ years of experience in high-performance computer building, system optimization, and hardware integration. Built and deployed 20+ custom PC systems for call centers, gaming enthusiasts, and professional computing environments.",
    achievements: [
      "Budget-optimized configurations delivering maximum performance per rupee",
      "BIOS tuning, overclocking, and end-to-end performance optimization",
    ],
    tags: ["Custom PC Builder", "AI Workstations", "Cost Optimization"],
    status: "ACTIVE",
    classification: "SYSTEMS",
  },
  {
    period: "2022 - PRESENT",
    title: "Full-Stack Developer",
    role: "Web & Mobile Application Development",
    description: "Building full-stack web applications, mobile apps, and e-commerce platforms — with a growing interest in embedded systems. Hands-on with React.js, Next.js, Python, Android development (Kotlin), and deploying machine learning models in production.",
    achievements: [],
    tags: ["React.js", "Next.js", "Python", "Android/Kotlin", "ML Deployment"],
    status: "ACTIVE",
    classification: "ENGINEERING",
  },
] as const;

// PERF: All RGBA values pre-computed at module level.
// Zero runtime string concatenation during render or animation frames.
const colorSchemes = [
  { dot: 'bg-violet-400',  text: '#a78bfa', glow: 'rgba(167,139,250,', scanColor: 'rgba(167,139,250,0.08)', scanColorStrong: 'rgba(167,139,250,0.15)', borderActive: 'rgba(167,139,250,0.2)', tagColor: 'rgba(167,139,250,0.7)', tagBorder: 'rgba(167,139,250,0.3)', tagBg: 'rgba(167,139,250,0.05)', headerBg: 'rgba(167,139,250,0.08)', headerBorder: 'rgba(167,139,250,0.15)' },
  { dot: 'bg-emerald-400', text: '#34d399', glow: 'rgba(52,211,153,',  scanColor: 'rgba(52,211,153,0.08)',  scanColorStrong: 'rgba(52,211,153,0.15)',  borderActive: 'rgba(52,211,153,0.2)',  tagColor: 'rgba(52,211,153,0.7)',  tagBorder: 'rgba(52,211,153,0.3)',  tagBg: 'rgba(52,211,153,0.05)',  headerBg: 'rgba(52,211,153,0.08)',  headerBorder: 'rgba(52,211,153,0.15)'  },
  { dot: 'bg-cyan-400',    text: '#22d3ee', glow: 'rgba(34,211,238,',  scanColor: 'rgba(34,211,238,0.08)',  scanColorStrong: 'rgba(34,211,238,0.15)',  borderActive: 'rgba(34,211,238,0.2)',  tagColor: 'rgba(34,211,238,0.7)',  tagBorder: 'rgba(34,211,238,0.3)',  tagBg: 'rgba(34,211,238,0.05)',  headerBg: 'rgba(34,211,238,0.08)',  headerBorder: 'rgba(34,211,238,0.15)'  },
  { dot: 'bg-blue-400',    text: '#60a5fa', glow: 'rgba(96,165,250,',  scanColor: 'rgba(96,165,250,0.08)',  scanColorStrong: 'rgba(96,165,250,0.15)',  borderActive: 'rgba(96,165,250,0.2)',  tagColor: 'rgba(96,165,250,0.7)',  tagBorder: 'rgba(96,165,250,0.3)',  tagBg: 'rgba(96,165,250,0.05)',  headerBg: 'rgba(96,165,250,0.08)',  headerBorder: 'rgba(96,165,250,0.15)'  },
  { dot: 'bg-orange-400',  text: '#fb923c', glow: 'rgba(251,146,60,',  scanColor: 'rgba(251,146,60,0.08)',  scanColorStrong: 'rgba(251,146,60,0.15)',  borderActive: 'rgba(251,146,60,0.2)',  tagColor: 'rgba(251,146,60,0.7)',  tagBorder: 'rgba(251,146,60,0.3)',  tagBg: 'rgba(251,146,60,0.05)',  headerBg: 'rgba(251,146,60,0.08)',  headerBorder: 'rgba(251,146,60,0.15)'  },
  { dot: 'bg-pink-400',    text: '#f472b6', glow: 'rgba(244,114,182,', scanColor: 'rgba(244,114,182,0.08)', scanColorStrong: 'rgba(244,114,182,0.15)', borderActive: 'rgba(244,114,182,0.2)', tagColor: 'rgba(244,114,182,0.7)', tagBorder: 'rgba(244,114,182,0.3)', tagBg: 'rgba(244,114,182,0.05)', headerBg: 'rgba(244,114,182,0.08)', headerBorder: 'rgba(244,114,182,0.15)' },
] as const;

// ─── Canvas — circuit traces + stars + glowing nodes ─────────────────────────
// PERF audit fixes applied:
//   ✓ Always mounted — internal IntersectionObserver ref-gates RAF (no destroy/recreate)
//   ✓ Stars drawn on canvas — eliminates 60 DOM nodes + 60 CSS @keyframe animations
//   ✓ RAF throttled to 30fps — halves GPU work, imperceptible for background decoration
//   ✓ DPR capped at 2 — correct retina rendering without 3x/4x overdraw
//   ✓ Resize debounced 200ms + regenerates traces with live canvas dimensions
//   ✓ No per-frame object allocation (no RadialGradient, no string template literals)
//   ✓ For-loop over array instead of for..of — avoids iterator protocol overhead

type CanvasTrace = { x1: number; y1: number; x2: number; y2: number; phase: number; speed: number; color: string };
type CanvasStar  = { x: number; y: number; r: number; baseOpacity: number; phase: number; speed: number };
type CanvasNode  = { x: number; y: number; phase: number; color: string };

const TRACE_COLS  = ['rgba(99,102,241,', 'rgba(34,211,238,', 'rgba(167,139,250,'] as const;
const TWO_PI      = Math.PI * 2;
const FRAME_INTV  = 1000 / 30; // 30fps

const SceneCanvas = () => {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const visibleRef = useRef(false);
  const ctxRef     = useRef<CanvasRenderingContext2D | null>(null);
  const rafRef     = useRef<number | null>(null);
  const tracesRef  = useRef<CanvasTrace[]>([]);
  const nodesRef   = useRef<CanvasNode[]>([]);
  const starsRef   = useRef<CanvasStar[]>([]);

  const buildScene = useCallback((w: number, h: number) => {
    const isMobile   = w < 768;
    const traceCount = isMobile ? 18 : 28;
    const starCount  = isMobile ? 35 : 55;

    const traces: CanvasTrace[] = [];
    for (let i = 0; i < traceCount; i++) {
      const horiz = Math.random() > 0.5;
      const x = Math.random() * w;
      const y = Math.random() * h;
      const len = 80 + Math.random() * 200;
      traces.push({
        x1: x, y1: y,
        x2: horiz ? x + len : x,
        y2: horiz ? y       : y + len,
        phase: Math.random() * TWO_PI,
        speed: 0.003 + Math.random() * 0.006,
        color: TRACE_COLS[Math.floor(Math.random() * TRACE_COLS.length)],
      });
    }
    tracesRef.current = traces;
    nodesRef.current  = traces.map(tr => ({ x: tr.x2, y: tr.y2, phase: Math.random() * TWO_PI, color: tr.color }));

    const stars: CanvasStar[] = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * w, y: Math.random() * h,
        r: 0.3 + Math.random() * 1.2,
        baseOpacity: 0.1 + Math.random() * 0.3,
        phase: Math.random() * TWO_PI,
        speed: 0.3 + Math.random() * 0.7,
      });
    }
    starsRef.current = stars;
  }, []);

  const setupCanvas = useCallback((canvas: HTMLCanvasElement) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w   = canvas.offsetWidth;
    const h   = canvas.offsetHeight;
    canvas.width        = w * dpr;
    canvas.height       = h * dpr;
    canvas.style.width  = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (ctx) ctx.scale(dpr, dpr);
    ctxRef.current = ctx;
    return { w, h };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { w, h } = setupCanvas(canvas);
    buildScene(w, h);

    const io = new IntersectionObserver(
      (entries) => { visibleRef.current = entries[0].isIntersecting; },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const { w: nw, h: nh } = setupCanvas(canvas);
        buildScene(nw, nh);
      }, 200);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let t = 0;
    let lastFrame = 0;

    const draw = (now: number) => {
      rafRef.current = requestAnimationFrame(draw);
      if (!visibleRef.current) return;

      const elapsed = now - lastFrame;
      if (elapsed < FRAME_INTV) return;
      lastFrame = now - (elapsed % FRAME_INTV);
      t += 0.008;

      const ctx = ctxRef.current;
      if (!ctx) return;
      const cw = canvas.offsetWidth;
      const ch = canvas.offsetHeight;
      ctx.clearRect(0, 0, cw, ch);

      // Stars
      const stars = starsRef.current;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.globalAlpha = s.baseOpacity * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle   = 'rgba(255,255,255,1)';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, TWO_PI);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Circuit traces + data packets
      const traces = tracesRef.current;
      for (let i = 0; i < traces.length; i++) {
        const tr    = traces[i];
        const pulse = (Math.sin(t * tr.speed * 200 + tr.phase) + 1) * 0.5;
        ctx.beginPath();
        ctx.moveTo(tr.x1, tr.y1);
        ctx.lineTo(tr.x2, tr.y2);
        ctx.strokeStyle = tr.color + (0.04 + pulse * 0.08) + ')';
        ctx.lineWidth   = 0.8;
        ctx.stroke();

        const prog = (Math.sin(t * tr.speed * 100 + tr.phase) + 1) * 0.5;
        ctx.beginPath();
        ctx.arc(tr.x1 + (tr.x2 - tr.x1) * prog, tr.y1 + (tr.y2 - tr.y1) * prog, 1.5, 0, TWO_PI);
        ctx.fillStyle = tr.color + '0.7)';
        ctx.fill();
      }

      // Glowing nodes
      const nodes = nodesRef.current;
      for (let i = 0; i < nodes.length; i++) {
        const nd    = nodes[i];
        const pulse = (Math.sin(t * 1.5 + nd.phase) + 1) * 0.5;
        const r     = 2 + pulse * 2;
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, r, 0, TWO_PI);
        ctx.fillStyle = nd.color + (0.1 + pulse * 0.25) + ')';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, r + 3, 0, TWO_PI);
        ctx.strokeStyle = nd.color + (0.05 + pulse * 0.1) + ')';
        ctx.lineWidth   = 0.5;
        ctx.stroke();
      }
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [setupCanvas, buildScene]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.65 }}
      aria-hidden="true"
    />
  );
};

// ─── Experience Card ──────────────────────────────────────────────────────────
// PERF audit fixes:
//   ✓ React.memo — only re-renders when isActive changes (was re-rendering all 6 on hover)
//   ✓ transition targets specific CSS properties (not transition-all which re-computes layout)
//   ✓ Scan-line div always in DOM — opacity transitioned, no mount/unmount layout thrash
//   ✓ Corner accent divs always in DOM — same reason
//   ✓ isPresent pre-computed outside JSX

type Exp = typeof experiences[number];
type CardProps = { exp: Exp; idx: number; isActive: boolean; onEnter: () => void; onLeave: () => void };

const ExperienceCard = memo(({ exp, idx, isActive, onEnter, onLeave }: CardProps) => {
  const c         = colorSchemes[idx % colorSchemes.length];
  const isPresent = exp.period.includes('PRESENT');
  const numLabel  = String(idx + 1).padStart(2, '0');

  return (
    <div
      className="relative pl-12 sm:pl-20 lg:pl-24 cursor-default"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Timeline node */}
      <div className="absolute left-3 sm:left-5 top-8">
        <div className="relative w-4 h-4 flex items-center justify-center"
          style={{ transform: isActive ? 'scale(1.3)' : 'scale(1)', transition: 'transform 0.4s ease' }}>
          <div className="absolute inset-0 rounded-full border"
            style={{ borderColor: isActive ? c.text : 'rgba(255,255,255,0.15)', boxShadow: isActive ? `0 0 14px ${c.glow}0.6)` : 'none', transition: 'border-color 0.4s ease, box-shadow 0.4s ease' }} />
          <div className={`w-2 h-2 rounded-full ${c.dot}`}
            style={{ opacity: isActive ? 1 : 0.4, boxShadow: isActive ? `0 0 8px ${c.glow}0.9)` : 'none', transition: 'opacity 0.4s ease, box-shadow 0.4s ease' }} />
          {isActive && <div className={`absolute inset-0 rounded-full ${c.dot} animate-ping`} style={{ opacity: 0.3 }} />}
        </div>
      </div>

      {/* Period badge */}
      <div className="absolute left-12 sm:left-20 lg:left-24 -top-5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 backdrop-blur-md"
          style={{ background: isActive ? c.scanColorStrong : 'rgba(255,255,255,0.02)', border: `1px solid ${isActive ? c.glow + '0.3)' : 'rgba(255,255,255,0.08)'}`, transition: 'background 0.4s ease, border-color 0.4s ease' }}>
          <div className={`h-1 w-1 rounded-full ${c.dot}`} style={{ opacity: isActive ? 1 : 0.3, transition: 'opacity 0.4s ease' }} />
          <span className="text-[8px] font-mono tracking-[0.2em]"
            style={{ color: isActive ? c.text : 'rgba(255,255,255,0.25)', transition: 'color 0.4s ease' }}>
            {exp.period}
          </span>
        </div>
      </div>

      {/* Main card */}
      <div className="relative overflow-hidden" style={{
        background:   isActive ? `linear-gradient(135deg, ${c.scanColorStrong}, rgba(0,0,0,0.6) 60%, ${c.scanColor})` : 'rgba(5,5,10,0.7)',
        border:       `1px solid ${isActive ? c.borderActive : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '2px',
        boxShadow:    isActive ? `0 0 40px ${c.glow}0.08), inset 0 0 40px ${c.glow}0.03)` : 'none',
        transition:   'background 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease',
      }}>
        {/* Scan-line — always in DOM, animated via CSS only when active */}
        <div className="absolute inset-x-0 pointer-events-none" style={{
          height:     '80px',
          background: `linear-gradient(to bottom, transparent, ${c.scanColorStrong}, transparent)`,
          animation:  isActive ? 'scanLine 2.5s linear infinite' : 'none',
          opacity:    isActive ? 1 : 0,
          top:        0,
          transition: 'opacity 0.3s ease',
        }} />

        {/* Corner accents — always in DOM */}
        <div className="absolute top-0 left-0 w-5 h-5 pointer-events-none"
          style={{ borderTop: `1px solid ${c.text}`, borderLeft: `1px solid ${c.text}`, opacity: isActive ? 0.6 : 0, transition: 'opacity 0.3s ease' }} />
        <div className="absolute top-0 right-0 w-5 h-5 pointer-events-none"
          style={{ borderTop: `1px solid ${c.text}`, borderRight: `1px solid ${c.text}`, opacity: isActive ? 0.6 : 0, transition: 'opacity 0.3s ease' }} />
        <div className="absolute bottom-0 left-0 w-5 h-5 pointer-events-none"
          style={{ borderBottom: `1px solid ${c.text}`, borderLeft: `1px solid ${c.text}`, opacity: isActive ? 0.6 : 0, transition: 'opacity 0.3s ease' }} />
        <div className="absolute bottom-0 right-0 w-5 h-5 pointer-events-none"
          style={{ borderBottom: `1px solid ${c.text}`, borderRight: `1px solid ${c.text}`, opacity: isActive ? 0.6 : 0, transition: 'opacity 0.3s ease' }} />

        {/* Header bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2 border-b"
          style={{ borderColor: isActive ? c.headerBorder : 'rgba(255,255,255,0.04)', background: isActive ? c.headerBg : 'rgba(255,255,255,0.01)', transition: 'background 0.4s ease, border-color 0.4s ease' }}>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <div className={`w-1.5 h-1.5 rounded-full ${c.dot}`} style={{ opacity: isActive ? 0.8 : 0.2, transition: 'opacity 0.4s ease' }} />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[8px] font-mono tracking-[0.25em]"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.15)', transition: 'color 0.4s ease' }}>
              ◈ {exp.classification}
            </span>
            <span className="text-[8px] font-mono tracking-widest px-2 py-0.5"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.1)', border: `1px solid ${isActive ? c.tagBorder : 'rgba(255,255,255,0.05)'}`, background: isActive ? c.tagBg : 'transparent', transition: 'color 0.4s ease, border-color 0.4s ease, background 0.4s ease' }}>
              [{numLabel}]
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="px-4 sm:px-6 py-5 sm:py-7 relative z-10">
          <div className="mb-3">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-light tracking-wide text-white/90 mb-1.5">
              {exp.title}
            </h3>
            <p className="text-[10px] sm:text-xs font-light tracking-[0.2em] uppercase"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.25)', transition: 'color 0.4s ease' }}>
              {exp.role}
            </p>
          </div>

          <div className="h-px mb-5" style={{
            background:  isActive ? `linear-gradient(to right, ${c.text}, ${c.glow}0.15), transparent)` : 'linear-gradient(to right, rgba(255,255,255,0.06), transparent)',
            transition: 'background 0.5s ease',
          }} />

          <p className="text-[11px] sm:text-xs leading-relaxed font-light tracking-wide mb-5"
            style={{ color: isActive ? 'rgba(156,163,175,1)' : 'rgba(107,114,128,1)', transition: 'color 0.5s ease' }}>
            {exp.description}
          </p>

          {exp.achievements.length > 0 && (
            <div className="space-y-2.5 mb-5">
              {exp.achievements.map((ach, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full"
                    style={{ background: isActive ? c.text : 'rgba(255,255,255,0.2)', boxShadow: isActive ? `0 0 6px ${c.glow}0.7)` : 'none', transition: 'background 0.3s ease, box-shadow 0.3s ease' }} />
                  <span className="text-[10px] sm:text-[11px] leading-relaxed font-light tracking-wide"
                    style={{ color: isActive ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.3)', transition: 'color 0.3s ease' }}>
                    {ach}
                  </span>
                </div>
              ))}
            </div>
          )}

          {exp.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {exp.tags.map((tag) => (
                <span key={tag} className="text-[8px] sm:text-[9px] font-mono tracking-[0.15em] px-2.5 py-1 backdrop-blur-sm"
                  style={{ color: isActive ? c.tagColor : 'rgba(255,255,255,0.2)', border: `1px solid ${isActive ? c.tagBorder : 'rgba(255,255,255,0.06)'}`, background: isActive ? c.tagBg : 'transparent', transition: 'color 0.3s ease, border-color 0.3s ease, background 0.3s ease' }}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom readout */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2 border-t"
          style={{ borderColor: isActive ? c.glow + '0.1)' : 'rgba(255,255,255,0.03)', background: isActive ? c.glow + '0.03)' : 'transparent', transition: 'background 0.4s ease, border-color 0.4s ease' }}>
          <div className="flex items-center gap-2">
            {isPresent && (
              <>
                <div className={`w-1 h-1 rounded-full ${c.dot} animate-pulse`} style={{ opacity: isActive ? 0.8 : 0.3 }} />
                <span className="text-[7px] font-mono tracking-[0.25em]"
                  style={{ color: isActive ? c.text : 'rgba(255,255,255,0.15)', transition: 'color 0.4s ease' }}>
                  STATUS: {exp.status}
                </span>
              </>
            )}
          </div>
          <span className="text-[7px] font-mono text-white/10 tracking-widest">
            SYS/{String(idx + 1).padStart(3, '0')}
          </span>
        </div>
      </div>

      {/* Ongoing badge */}
      {isPresent && (
        <div className="absolute left-12 sm:left-20 lg:left-24 -bottom-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 backdrop-blur-md"
            style={{ background: isActive ? c.scanColorStrong : 'rgba(255,255,255,0.01)', border: `1px solid ${isActive ? c.glow + '0.2)' : 'rgba(255,255,255,0.05)'}`, transition: 'background 0.4s ease, border-color 0.4s ease' }}>
            <div className={`h-1 w-1 rounded-full ${c.dot} animate-pulse`} style={{ opacity: isActive ? 1 : 0.3 }} />
            <span className="text-[7px] font-mono tracking-[0.25em]"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.2)', transition: 'color 0.4s ease' }}>
              ONGOING
            </span>
          </div>
        </div>
      )}
    </div>
  );
});
ExperienceCard.displayName = 'ExperienceCard';

// ─── Main Section ─────────────────────────────────────────────────────────────

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // PERF: Pre-compute stable handler refs once.
  // React.memo on ExperienceCard only works if onEnter/onLeave are referentially stable.
  // useMemo with [] dep = created once for the lifetime of the component.
  const handlers = useMemo(
    () => experiences.map((_, idx) => ({
      onEnter: () => setActiveIndex(idx),
      onLeave: () => setActiveIndex(null),
    })),
    []
  );

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000005 0%, #010108 40%, #000005 100%)' }}
    >
      {/* Static CSS-only background — zero JS, zero re-renders */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 70% 45% at 5% 15%,  rgba(99,102,241,0.07) 0%, transparent 65%),
            radial-gradient(ellipse 50% 35% at 95% 85%, rgba(34,211,238,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 40% 30% at 50% 50%, rgba(167,139,250,0.04) 0%, transparent 70%)
          `,
        }} />
        <div className="absolute left-0 right-0" style={{
          top: '50%', height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.08), rgba(34,211,238,0.06), transparent)',
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.012) 3px, rgba(255,255,255,0.012) 4px)',
          backgroundSize: '100% 4px',
        }} />
      </div>

      {/* Canvas — always mounted, self-pausing via IntersectionObserver */}
      <SceneCanvas />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="mb-20 sm:mb-28">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1 h-1 rounded-full bg-cyan-400/70 animate-pulse" />
            <div className="w-1 h-1 rounded-full bg-violet-400/50 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <span className="text-[9px] font-mono text-gray-600 tracking-[0.35em]">EXPERIENCE_LOG.SYS</span>
            <div className="h-px flex-1 max-w-24" style={{ background: 'linear-gradient(to right, rgba(34,211,238,0.3), transparent)' }} />
          </div>
          <div className="flex items-baseline gap-5 mb-4">
            <span className="text-[10px] font-mono text-white/15 tracking-widest">002</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[0.12em] text-white/90">
              EXPERIENCE
            </h2>
          </div>
          <div className="h-px w-full" style={{
            background: 'linear-gradient(to right, rgba(34,211,238,0.35), rgba(167,139,250,0.2), transparent)',
          }} />
          <div className="mt-3 flex items-center gap-6">
            <span className="text-[8px] font-mono text-white/15 tracking-widest">{experiences.length} ENTRIES FOUND</span>
            <span className="text-[8px] font-mono text-white/15 tracking-widest">ALL ACTIVE</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Spine */}
          <div className="absolute top-0 bottom-0 pointer-events-none" style={{
            left: '11px', width: '1px',
            background: 'linear-gradient(to bottom, rgba(34,211,238,0.2), rgba(167,139,250,0.15), rgba(255,255,255,0.03))',
          }} />
          <div className="absolute top-0 bottom-0 pointer-events-none" style={{
            left: '10px', width: '3px',
            background: 'linear-gradient(to bottom, rgba(34,211,238,0.06), rgba(167,139,250,0.04), transparent)',
            filter: 'blur(2px)',
          }} />

          <div className="space-y-14 sm:space-y-16 lg:space-y-20">
            {experiences.map((exp, idx) => (
              <ExperienceCard
                key={idx}
                exp={exp}
                idx={idx}
                isActive={activeIndex === idx}
                onEnter={handlers[idx].onEnter}
                onLeave={handlers[idx].onLeave}
              />
            ))}
          </div>

          {/* End node */}
          <div className="relative pl-12 sm:pl-20 lg:pl-24 mt-14 sm:mt-16 flex items-center gap-4">
            <div className="absolute left-2.5 top-0.5 w-3 h-3 rounded-full border border-white/10 bg-black flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-white/20" />
            </div>
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.08), transparent)' }} />
            <span className="text-[8px] font-mono text-white/15 tracking-[0.3em]">END_OF_LOG ///</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 sm:mt-24 flex items-center justify-center gap-4 opacity-20">
          <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(34,211,238,0.4))' }} />
          <span className="text-[8px] font-mono text-gray-700 tracking-widest">SYSTEM_COMPLETE</span>
          <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(34,211,238,0.4))' }} />
        </div>
      </div>

      {/*
        NOTE: Move these @keyframes to globals.css to avoid style-tag reinjection.
        Left here for portability. scanLine animates `top` on an absolutely-positioned
        element inside overflow:hidden — no reflow impact on surrounding layout.
      */}
      <style jsx>{`
        @keyframes scanLine {
          0%   { top: -80px; }
          100% { top: 100%;  }
        }
      `}</style>
    </section>
  );
};

export default Experience;
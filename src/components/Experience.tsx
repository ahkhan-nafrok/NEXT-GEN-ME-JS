'use client'
import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react';

// ─── Static data ──────────────────────────────────────────────────────────────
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

const colorSchemes = [
  { dot: 'bg-violet-400',  text: '#a78bfa', glow: 'rgba(167,139,250,', scanColor: 'rgba(167,139,250,0.08)', scanColorStrong: 'rgba(167,139,250,0.15)', borderActive: 'rgba(167,139,250,0.2)', tagColor: 'rgba(167,139,250,0.7)', tagBorder: 'rgba(167,139,250,0.3)', tagBg: 'rgba(167,139,250,0.08)', headerBg: 'rgba(167,139,250,0.08)', headerBorder: 'rgba(167,139,250,0.15)' },
  { dot: 'bg-emerald-400', text: '#34d399', glow: 'rgba(52,211,153,',  scanColor: 'rgba(52,211,153,0.08)',  scanColorStrong: 'rgba(52,211,153,0.15)',  borderActive: 'rgba(52,211,153,0.2)',  tagColor: 'rgba(52,211,153,0.7)',  tagBorder: 'rgba(52,211,153,0.3)',  tagBg: 'rgba(52,211,153,0.08)',  headerBg: 'rgba(52,211,153,0.08)',  headerBorder: 'rgba(52,211,153,0.15)'  },
  { dot: 'bg-cyan-400',    text: '#22d3ee', glow: 'rgba(34,211,238,',  scanColor: 'rgba(34,211,238,0.08)',  scanColorStrong: 'rgba(34,211,238,0.15)',  borderActive: 'rgba(34,211,238,0.2)',  tagColor: 'rgba(34,211,238,0.7)',  tagBorder: 'rgba(34,211,238,0.3)',  tagBg: 'rgba(34,211,238,0.08)',  headerBg: 'rgba(34,211,238,0.08)',  headerBorder: 'rgba(34,211,238,0.15)'  },
  { dot: 'bg-blue-400',    text: '#60a5fa', glow: 'rgba(96,165,250,',  scanColor: 'rgba(96,165,250,0.08)',  scanColorStrong: 'rgba(96,165,250,0.15)',  borderActive: 'rgba(96,165,250,0.2)',  tagColor: 'rgba(96,165,250,0.7)',  tagBorder: 'rgba(96,165,250,0.3)',  tagBg: 'rgba(96,165,250,0.08)',  headerBg: 'rgba(96,165,250,0.08)',  headerBorder: 'rgba(96,165,250,0.15)'  },
  { dot: 'bg-orange-400',  text: '#fb923c', glow: 'rgba(251,146,60,',  scanColor: 'rgba(251,146,60,0.08)',  scanColorStrong: 'rgba(251,146,60,0.15)',  borderActive: 'rgba(251,146,60,0.2)',  tagColor: 'rgba(251,146,60,0.7)',  tagBorder: 'rgba(251,146,60,0.3)',  tagBg: 'rgba(251,146,60,0.08)',  headerBg: 'rgba(251,146,60,0.08)',  headerBorder: 'rgba(251,146,60,0.15)'  },
  { dot: 'bg-pink-400',    text: '#f472b6', glow: 'rgba(244,114,182,', scanColor: 'rgba(244,114,182,0.08)', scanColorStrong: 'rgba(244,114,182,0.15)', borderActive: 'rgba(244,114,182,0.2)', tagColor: 'rgba(244,114,182,0.7)', tagBorder: 'rgba(244,114,182,0.3)', tagBg: 'rgba(244,114,182,0.08)', headerBg: 'rgba(244,114,182,0.08)', headerBorder: 'rgba(244,114,182,0.15)' },
] as const;

// ─── Canvas ───────────────────────────────────────────────────────────────────
type CanvasTrace = { x1: number; y1: number; x2: number; y2: number; phase: number; speed: number; color: string };
type CanvasStar  = { x: number; y: number; r: number; baseOpacity: number; phase: number; speed: number };
type CanvasNode  = { x: number; y: number; phase: number; color: string };

const TRACE_COLS = ['rgba(99,102,241,', 'rgba(34,211,238,', 'rgba(167,139,250,'] as const;
const TWO_PI    = Math.PI * 2;
const FRAME_INTV = 1000 / 30;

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
      traces.push({ x1: x, y1: y, x2: horiz ? x + len : x, y2: horiz ? y : y + len, phase: Math.random() * TWO_PI, speed: 0.003 + Math.random() * 0.006, color: TRACE_COLS[Math.floor(Math.random() * TRACE_COLS.length)] });
    }
    tracesRef.current = traces;
    nodesRef.current  = traces.map(tr => ({ x: tr.x2, y: tr.y2, phase: Math.random() * TWO_PI, color: tr.color }));
    const stars: CanvasStar[] = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({ x: Math.random() * w, y: Math.random() * h, r: 0.3 + Math.random() * 1.2, baseOpacity: 0.1 + Math.random() * 0.3, phase: Math.random() * TWO_PI, speed: 0.3 + Math.random() * 0.7 });
    }
    starsRef.current = stars;
  }, []);

  const setupCanvas = useCallback((canvas: HTMLCanvasElement) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w   = canvas.offsetWidth;
    const h   = canvas.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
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
    const io = new IntersectionObserver((entries) => { visibleRef.current = entries[0].isIntersecting; }, { threshold: 0.05 });
    io.observe(canvas);
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { const { w: nw, h: nh } = setupCanvas(canvas); buildScene(nw, nh); }, 200); };
    window.addEventListener('resize', onResize, { passive: true });
    let t = 0; let lastFrame = 0;
    const draw = (now: number) => {
      rafRef.current = requestAnimationFrame(draw);
      if (!visibleRef.current) return;
      const elapsed = now - lastFrame;
      if (elapsed < FRAME_INTV) return;
      lastFrame = now - (elapsed % FRAME_INTV);
      t += 0.008;
      const ctx = ctxRef.current;
      if (!ctx) return;
      const cw = canvas.offsetWidth; const ch = canvas.offsetHeight;
      ctx.clearRect(0, 0, cw, ch);
      const stars = starsRef.current;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.globalAlpha = s.baseOpacity * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = 'rgba(255,255,255,1)';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TWO_PI); ctx.fill();
      }
      ctx.globalAlpha = 1;
      const traces = tracesRef.current;
      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i];
        const pulse = (Math.sin(t * tr.speed * 200 + tr.phase) + 1) * 0.5;
        ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2);
        ctx.strokeStyle = tr.color + (0.04 + pulse * 0.08) + ')'; ctx.lineWidth = 0.8; ctx.stroke();
        const prog = (Math.sin(t * tr.speed * 100 + tr.phase) + 1) * 0.5;
        ctx.beginPath(); ctx.arc(tr.x1 + (tr.x2 - tr.x1) * prog, tr.y1 + (tr.y2 - tr.y1) * prog, 1.5, 0, TWO_PI);
        ctx.fillStyle = tr.color + '0.7)'; ctx.fill();
      }
      const nodes = nodesRef.current;
      for (let i = 0; i < nodes.length; i++) {
        const nd = nodes[i];
        const pulse = (Math.sin(t * 1.5 + nd.phase) + 1) * 0.5;
        const r = 2 + pulse * 2;
        ctx.beginPath(); ctx.arc(nd.x, nd.y, r, 0, TWO_PI);
        ctx.fillStyle = nd.color + (0.1 + pulse * 0.25) + ')'; ctx.fill();
        ctx.beginPath(); ctx.arc(nd.x, nd.y, r + 3, 0, TWO_PI);
        ctx.strokeStyle = nd.color + (0.05 + pulse * 0.1) + ')'; ctx.lineWidth = 0.5; ctx.stroke();
      }
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { io.disconnect(); window.removeEventListener('resize', onResize); clearTimeout(resizeTimer); if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); };
  }, [setupCanvas, buildScene]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.65 }} aria-hidden="true" />;
};

// ─── Experience Card ──────────────────────────────────────────────────────────
type Exp = typeof experiences[number];
type CardProps = { exp: Exp; idx: number; isActive: boolean; onEnter: () => void; onLeave: () => void };

const ExperienceCard = memo(({ exp, idx, isActive, onEnter, onLeave }: CardProps) => {
  const c         = colorSchemes[idx % colorSchemes.length];
  const isPresent = exp.period.includes('PRESENT');
  const numLabel  = String(idx + 1).padStart(2, '0');

  return (
    <div
      className="relative pl-6 sm:pl-20 lg:pl-24 cursor-default"
      // FIX MOBILE: pl-12→pl-6 (24px). Original 48px consumed ~15% of the 390px
      // mobile viewport just for left padding, leaving the card uncomfortably narrow.
      // sm:pl-20 keeps desktop layout unchanged.
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Timeline node
          FIX: left-3 sm:left-5 → left-0.5 sm:left-5
          On mobile the node was sitting at 12px, visible beside a 48px-padded card.
          Now it's 2px from the section edge — flush with the spine — freeing all
          that horizontal space for card content. Desktop (sm:left-5) unchanged. */}
      <div className="absolute left-0.5 sm:left-5 top-6">
        <div
          className="relative w-3.5 h-3.5 sm:w-4 sm:h-4 flex items-center justify-center"
          style={{ transform: isActive ? 'scale(1.3)' : 'scale(1)', transition: 'transform 0.4s ease' }}
        >
          <div
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor: isActive ? c.text : 'rgba(255,255,255,0.15)',
              boxShadow:   isActive ? `0 0 14px ${c.glow}0.6)` : 'none',
              transition:  'border-color 0.4s ease, box-shadow 0.4s ease',
            }}
          />
          <div
            className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${c.dot}`}
            style={{ opacity: isActive ? 1 : 0.4, boxShadow: isActive ? `0 0 8px ${c.glow}0.9)` : 'none', transition: 'opacity 0.4s ease, box-shadow 0.4s ease' }}
          />
          {isActive && (
            <div className={`absolute inset-0 rounded-full ${c.dot} animate-ping`} style={{ opacity: 0.3 }} />
          )}
        </div>
      </div>

      {/* ── Main card ─────────────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden"
        style={{
          background:  isActive ? `linear-gradient(135deg, ${c.scanColorStrong}, rgba(0,0,0,0.6) 60%, ${c.scanColor})` : 'rgba(5,5,10,0.85)',
          border:      `1px solid ${isActive ? c.borderActive : 'rgba(255,255,255,0.08)'}`,
          borderRadius: '2px',
          boxShadow:   isActive ? `0 0 40px ${c.glow}0.08), inset 0 0 40px ${c.glow}0.03)` : 'none',
          transition:  'background 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease',
        }}
      >
        {/* Scan-line sweep */}
        <div
          className="absolute inset-x-0 pointer-events-none"
          style={{
            height: '80px',
            background: `linear-gradient(to bottom, transparent, ${c.scanColorStrong}, transparent)`,
            animation:  isActive ? 'scanLine 2.5s linear infinite' : 'none',
            opacity:    isActive ? 1 : 0,
            top: 0,
            transition: 'opacity 0.3s ease',
          }}
        />

        {/* Corner accents */}
        {(['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'] as const).map((pos) => (
          <div
            key={pos}
            className={`absolute w-4 h-4 pointer-events-none ${pos}`}
            style={{ borderColor: c.text, opacity: isActive ? 0.6 : 0, transition: 'opacity 0.3s ease' }}
          />
        ))}

        {/* ── Header bar ────────────────────────────────────────────────── */}
        {/*
          FIX: Period badge was a floating element at -top-5 (above the card).
          On mobile this created ~20px of dead space per card, plus it was
          visually disconnected from the card it described.
          
          Now the period lives INSIDE the header bar, left side.
          Classification + index stay on the right.
          This eliminates the dead space entirely and makes the relationship
          between period and card immediately clear.
        */}
        <div
          className="flex items-center justify-between px-3 sm:px-5 py-2 border-b"
          style={{
            borderColor: isActive ? c.headerBorder : 'rgba(255,255,255,0.05)',
            background:  isActive ? c.headerBg : 'rgba(255,255,255,0.01)',
            transition:  'background 0.4s ease, border-color 0.4s ease',
          }}
        >
          {/* Period — left side of header */}
          <div className="flex items-center gap-1.5">
            <div
              className={`h-1 w-1 rounded-full flex-shrink-0 ${c.dot}`}
              style={{ opacity: isActive ? 1 : 0.3, transition: 'opacity 0.4s ease' }}
            />
            <span
              className="text-[8px] sm:text-[8px] font-mono tracking-[0.18em]"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.3)', transition: 'color 0.4s ease' }}
            >
              {exp.period}
            </span>
          </div>

          {/* Classification + index — right side */}
          <div className="flex items-center gap-2">
            <span
              className="hidden sm:inline text-[8px] font-mono tracking-[0.2em]"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.15)', transition: 'color 0.4s ease' }}
            >
              ◈ {exp.classification}
            </span>
            {/* FIX: On mobile show only classification without the ◈ symbol — saves space */}
            <span
              className="sm:hidden text-[7px] font-mono tracking-[0.15em]"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.2)', transition: 'color 0.4s ease' }}
            >
              {exp.classification}
            </span>
            <span
              className="text-[7px] sm:text-[8px] font-mono tracking-widest px-1.5 sm:px-2 py-0.5"
              style={{
                color:       isActive ? c.text : 'rgba(255,255,255,0.12)',
                border:      `1px solid ${isActive ? c.tagBorder : 'rgba(255,255,255,0.06)'}`,
                background:  isActive ? c.tagBg : 'transparent',
                transition:  'color 0.4s ease, border-color 0.4s ease, background 0.4s ease',
              }}
            >
              [{numLabel}]
            </span>
          </div>
        </div>

        {/* ── Body ──────────────────────────────────────────────────────── */}
        <div className="px-3 sm:px-6 py-4 sm:py-7 relative z-10">

          {/* Title + role */}
          <div className="mb-3 sm:mb-4">
            <h3 className="text-base sm:text-xl lg:text-2xl font-light tracking-wide text-white/90 mb-1 leading-snug">
              {exp.title}
            </h3>
            <p
              className="text-[9px] sm:text-[10px] font-light tracking-[0.2em] uppercase"
              style={{ color: isActive ? c.text : 'rgba(255,255,255,0.25)', transition: 'color 0.4s ease' }}
            >
              {exp.role}
            </p>
          </div>

          {/* Divider */}
          <div
            className="h-px mb-4"
            style={{
              background:  isActive ? `linear-gradient(to right, ${c.text}, ${c.glow}0.1), transparent)` : 'linear-gradient(to right, rgba(255,255,255,0.07), transparent)',
              transition: 'background 0.5s ease',
            }}
          />

          {/* Description */}
          <p
            className="text-[10px] sm:text-xs leading-relaxed font-light tracking-wide mb-4"
            style={{ color: isActive ? 'rgba(156,163,175,1)' : 'rgba(107,114,128,1)', transition: 'color 0.5s ease' }}
          >
            {exp.description}
          </p>

          {/* Achievements */}
          {exp.achievements.length > 0 && (
            <div className="space-y-2 mb-4">
              {exp.achievements.map((ach, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div
                    className="flex-shrink-0 mt-1.5 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full"
                    style={{
                      background: isActive ? c.text : 'rgba(255,255,255,0.2)',
                      boxShadow:  isActive ? `0 0 6px ${c.glow}0.7)` : 'none',
                      transition: 'background 0.3s ease, box-shadow 0.3s ease',
                    }}
                  />
                  <span
                    className="text-[10px] sm:text-[11px] leading-relaxed font-light tracking-wide"
                    style={{ color: isActive ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.28)', transition: 'color 0.3s ease' }}
                  >
                    {ach}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tags
              FIX: Removed backdrop-blur-sm from every tag chip.
              With 6 cards × up to 5 tags = up to 30 simultaneously blurred
              elements in the DOM during scroll. Replaced with a solid low-opacity
              background that looks identical on a dark card. */}
          {exp.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[7px] sm:text-[8px] font-mono tracking-[0.12em] px-2 py-0.5 sm:py-1"
                  style={{
                    color:      isActive ? c.tagColor : 'rgba(255,255,255,0.2)',
                    border:     `1px solid ${isActive ? c.tagBorder : 'rgba(255,255,255,0.07)'}`,
                    background: isActive ? c.tagBg : 'rgba(255,255,255,0.02)',
                    transition: 'color 0.3s ease, border-color 0.3s ease, background 0.3s ease',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ── Footer bar ────────────────────────────────────────────────── */}
        <div
          className="flex items-center justify-between px-3 sm:px-5 py-1.5 border-t"
          style={{
            borderColor: isActive ? `${c.glow}0.1)` : 'rgba(255,255,255,0.04)',
            background:  isActive ? `${c.glow}0.03)` : 'transparent',
            transition:  'background 0.4s ease, border-color 0.4s ease',
          }}
        >
          {/*
            FIX: Removed the floating "ONGOING" badge (-bottom-4).
            It was positioned outside the card boundary, causing the space-y
            gap between cards to need to be extra large to avoid overlap — that's
            what was creating the massive vertical gaps on mobile.
            Status is now shown here in the footer bar (already was, just de-emphasized).
          */}
          <div className="flex items-center gap-1.5">
            {isPresent && (
              <>
                <div className={`w-1 h-1 rounded-full ${c.dot} animate-pulse`} style={{ opacity: isActive ? 0.8 : 0.3 }} />
                <span
                  className="text-[7px] font-mono tracking-[0.2em]"
                  style={{ color: isActive ? c.text : 'rgba(255,255,255,0.15)', transition: 'color 0.4s ease' }}
                >
                  {exp.status} · ONGOING
                </span>
              </>
            )}
          </div>
          <span className="text-[7px] font-mono text-white/10 tracking-widest">
            SYS/{String(idx + 1).padStart(3, '0')}
          </span>
        </div>
      </div>
    </div>
  );
});
ExperienceCard.displayName = 'ExperienceCard';

// ─── Main Section ─────────────────────────────────────────────────────────────
const Experience = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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
      {/* Static CSS-only background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 70% 45% at 5% 15%,  rgba(99,102,241,0.07) 0%, transparent 65%),
            radial-gradient(ellipse 50% 35% at 95% 85%, rgba(34,211,238,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 40% 30% at 50% 50%, rgba(167,139,250,0.04) 0%, transparent 70%)
          `,
        }} />
        <div className="absolute left-0 right-0" style={{ top: '50%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.08), rgba(34,211,238,0.06), transparent)' }} />
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.012) 3px, rgba(255,255,255,0.012) 4px)', backgroundSize: '100% 4px' }} />
      </div>

      <SceneCanvas />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="mb-16 sm:mb-28">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1 h-1 rounded-full bg-cyan-400/70 animate-pulse" />
            <div className="w-1 h-1 rounded-full bg-violet-400/50 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <span className="text-[9px] font-mono text-gray-600 tracking-[0.35em]">EXPERIENCE_LOG.SYS</span>
            <div className="h-px flex-1 max-w-24" style={{ background: 'linear-gradient(to right, rgba(34,211,238,0.3), transparent)' }} />
          </div>
          <div className="flex items-baseline gap-4 mb-4">
            <span className="text-[10px] font-mono text-white/15 tracking-widest">002</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[0.12em] text-white/90">
              EXPERIENCE
            </h2>
          </div>
          <div className="h-px w-full" style={{ background: 'linear-gradient(to right, rgba(34,211,238,0.35), rgba(167,139,250,0.2), transparent)' }} />
          <div className="mt-3 flex items-center gap-6">
            <span className="text-[8px] font-mono text-white/15 tracking-widest">{experiences.length} ENTRIES FOUND</span>
            <span className="text-[8px] font-mono text-white/15 tracking-widest">ALL ACTIVE</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/*
            FIX: Spine was at left:11px on all screen sizes.
            On mobile (pl-6 = 24px card indent), 11px put the spine ~halfway
            between the edge and the card — visually unanchored.
            Now the spine is at left:3px on mobile (flush to section edge),
            left:18px sm and up (matches sm:left-5 node position).
          */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none"
            style={{
              left: '3px',
              width: '1px',
              background: 'linear-gradient(to bottom, rgba(34,211,238,0.2), rgba(167,139,250,0.15), rgba(255,255,255,0.03))',
            }}
          />
          <div
            className="absolute top-0 bottom-0 pointer-events-none sm:hidden"
            style={{ left: '2px', width: '3px', background: 'linear-gradient(to bottom, rgba(34,211,238,0.06), rgba(167,139,250,0.04), transparent)', filter: 'blur(2px)' }}
          />
          {/* Desktop spine at original position */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none hidden sm:block"
            style={{ left: '18px', width: '1px', background: 'linear-gradient(to bottom, rgba(34,211,238,0.2), rgba(167,139,250,0.15), rgba(255,255,255,0.03))' }}
          />

          {/*
            FIX: space-y-14 sm:space-y-16 → space-y-6 sm:space-y-14
            The huge vertical gaps were caused by:
            (a) The floating period badge needing ~20px clearance above each card
            (b) The floating ONGOING badge needing ~16px clearance below
            Both floats are gone, so gaps can collapse to normal card spacing.
          */}
          <div className="space-y-6 sm:space-y-14 lg:space-y-20">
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
          <div className="relative pl-6 sm:pl-20 lg:pl-24 mt-8 sm:mt-14 flex items-center gap-4">
            <div className="absolute left-0.5 sm:left-5 top-0.5 w-3 h-3 rounded-full border border-white/10 bg-black flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-white/20" />
            </div>
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.08), transparent)' }} />
            <span className="text-[8px] font-mono text-white/15 tracking-[0.3em]">END_OF_LOG ///</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 sm:mt-24 flex items-center justify-center gap-4 opacity-20">
          <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(34,211,238,0.4))' }} />
          <span className="text-[8px] font-mono text-gray-700 tracking-widest">SYSTEM_COMPLETE</span>
          <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(34,211,238,0.4))' }} />
        </div>
      </div>

      <style jsx>{`
        @keyframes scanLine {
          0%   { top: -80px; }
          100% { top: 100%;  }w
        }
      `}</style>
    </section>
  );
};

export default Experience;
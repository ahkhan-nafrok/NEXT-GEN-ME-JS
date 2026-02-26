'use client'
import React, { useState, useEffect, useRef, useCallback, memo } from 'react';

// ─── Static data ─────────────────────────────────────────────────────────────
const projects = [
  {
    title:    "NAFROK",
    subtitle: "Professional Web Design Agency",
    description:
      "Started NAFROK with a simple belief — small businesses deserve great websites without agency-scale invoices. Based in Bangalore, we've delivered 30+ custom sites across industries, with fixed pricing and a delivery timeline most agencies won't promise.",
    highlights: [
      { label: "30+ Projects",      detail: "High-converting websites across diverse industries" },
      { label: "Fixed Pricing",     detail: "₹15K–45K packages, no hidden costs, money-back guarantee" },
      { label: "1–3 Week Delivery", detail: "Fastest turnaround without compromising quality" },
      { label: "125% Conversion",   detail: "Average client conversion rate boost via strategic design" },
      { label: "SEO Optimised",     detail: "Every site built to rank on Google, mobile-first" },
      { label: "End-to-End",        detail: "Design, development, hosting, maintenance & support" },
    ],
    tags:     ["nafrok.com", "Web Design", "E-commerce", "SEO", "Agency"],
    iconType: "globe",
    year:     "2024",
    accent:   { r: 255, g: 255, b: 255 },
    featured: true,
  },
  {
    title:    "Retail Joints",
    subtitle: "Call Center Infrastructure",
    description:
      "Built a fully operational call center from zero — 20+ machines, network, software, and security. Every rupee was accounted for. The result: a system that runs lean and handles real production load without fuss.",
    highlights: [
      { label: "20+ PC Builds",     detail: "Custom-assembled systems for call center operations" },
      { label: "Cost-ROI Analysis", detail: "Max performance-per-rupee across all hardware decisions" },
      { label: "Network Setup",     detail: "Call management software & communications infrastructure" },
      { label: "Security Layer",    detail: "Network security protocols & system safeguards" },
    ],
    tags:     ["Hardware", "Systems", "Infrastructure", "Optimization"],
    iconType: "computer",
    year:     "2023",
    accent:   { r: 161, g: 161, b: 170 },
    featured: false,
  },
  {
    title:    "AIxRescue",
    subtitle: "Intelligent Disaster Response",
    description:
      "Disasters don't wait — and neither should rescue systems. AIxRescue coordinates drone swarms and ground robots to map, detect, and respond in real time. Built for the scenarios where every second directly determines who survives.",
    highlights: [
      { label: "Drone Swarms",       detail: "Coordinated autonomous search & rescue missions" },
      { label: "Real-time Mapping",  detail: "AI-based disaster area analysis & situational awareness" },
      { label: "Victim Detection",   detail: "Thermal imaging + computer vision for survivor identification" },
      { label: "Resource Dashboard", detail: "Centralised command interface for emergency response teams" },
    ],
    tags:     ["Drones", "AI", "Emergency", "Autonomous"],
    iconType: "drone1",
    year:     "2025",
    accent:   { r: 251, g: 146, b: 60 },
    featured: false,
  },
  {
    title:    "AIxDrone",
    subtitle: "Autonomous Flight System",
    description:
      "Not just a drone — an aerial intelligence platform. AIxDrone fuses LiDAR, GPS, and IMU data to navigate, avoid, and decide in real time. Designed for multi-drone coordination in environments where GPS alone isn't enough.",
    highlights: [
      { label: "AI Navigation",  detail: "Autonomous path planning & real-time decision algorithms" },
      { label: "Sensor Fusion",  detail: "LiDAR, GPS & IMU combined for full environmental awareness" },
      { label: "Object Tracking",detail: "Real-time detection & tracking for safe autonomous flight" },
      { label: "Swarm Intel",    detail: "Multi-drone coordination & dynamic formation protocols" },
    ],
    tags:     ["Autonomous", "Vision", "Sensors", "AI"],
    iconType: "drone2",
    year:     "2025",
    accent:   { r: 34, g: 211, b: 238 },
    featured: false,
  },
  {
    title:    "AI Research",
    subtitle: "Published Research Papers",
    description:
      "Two papers exploring very different corners of AI. One asks a practical question the industry avoids — are LLMs worth the cost? The other asks a bigger one — what happens when AGI takes over completely?",
    highlights: [
      { label: "ROI in LLMs",      detail: "Economic viability of LLM deployment — cost, energy, real business trade-offs" },
      { label: "LLM vs SLM",       detail: "Comparative analysis for practical, production-grade AI decisions" },
      { label: "RAG Efficiency",   detail: "Retrieval-Augmented Generation evaluated in real-world applications" },
      { label: "Alien Intelligence",detail: "Sci-fi research paper — AGI takeover scenarios and 10–15 year predictions" },
    ],
    tags:     ["Research", "LLM", "Economics", "RAG", "AGI"],
    iconType: "research",
    year:     "2024",
    accent:   { r: 167, g: 139, b: 250 },
    featured: false,
  },
] as const;

type Project = typeof projects[number];

// ─── PERF: Pre-computed accent strings to avoid runtime template literals ─────
// rgba() strings are built once at module level, never inside render or RAF loops.
function buildAccent(p: Project) {
  const { r, g, b } = p.accent;
  return {
    glow10:  `rgba(${r},${g},${b},0.10)`,
    glow15:  `rgba(${r},${g},${b},0.15)`,
    glow20:  `rgba(${r},${g},${b},0.20)`,
    glow30:  `rgba(${r},${g},${b},0.30)`,
    glow60:  `rgba(${r},${g},${b},0.60)`,
    bg03:    `rgba(${r},${g},${b},0.03)`,
    bg06:    `rgba(${r},${g},${b},0.06)`,
    text:    `rgb(${r},${g},${b})`,
    border:  `rgba(${r},${g},${b},0.25)`,
    shimmer: `rgba(${r},${g},${b},0.08)`,
  };
}
const ACCENTS = projects.map(buildAccent);

// ─── Icons ────────────────────────────────────────────────────────────────────
const ICON_PATHS: Record<string, React.ReactNode> = {
  globe:    (<><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>),
  computer: (<><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>),
  drone1:   (<><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><line x1="8" y1="6" x2="11" y2="9"/><line x1="16" y1="6" x2="13" y2="9"/><line x1="8" y1="18" x2="11" y2="15"/><line x1="16" y1="18" x2="13" y2="15"/></>),
  drone2:   (<><path d="M12 3L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-4z"/><circle cx="12" cy="12" r="3"/><path d="M12 9v6"/><path d="M9 12h6"/></>),
  research: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/><line x1="8" y1="9" x2="10" y2="9"/></>),
};

const Icon = memo(({ type, size = 18 }: { type: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICON_PATHS[type]}
  </svg>
));
Icon.displayName = 'Icon';

// ─── Shared atoms ─────────────────────────────────────────────────────────────
const Mono = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`font-mono text-[9px] tracking-[0.25em] text-white/30 ${className}`}>
    {children}
  </span>
);

const Divider = ({ className = '' }: { className?: string }) => (
  <div className={`h-px bg-white/[0.07] ${className}`} />
);

// ─── HRow — staggered reveal on hover ────────────────────────────────────────
// PERF: Uses CSS `transition-delay` driven by the parent's `active` prop.
// No mount/unmount, no JS timers — pure CSS composited transition.
const HRow = memo(({ label, detail, idx, active }: {
  label: string; detail: string; idx: number; active: boolean;
}) => (
  <div
    className="flex items-start gap-2.5"
    style={{
      opacity:   active ? 1 : 0.4,
      transform: active ? 'translateY(0)' : 'translateY(5px)',
      transition: `opacity 0.35s ease ${idx * 55}ms, transform 0.35s ease ${idx * 55}ms`,
    }}
  >
    <div
      className="mt-[6px] w-[3px] h-[3px] rounded-full flex-shrink-0"
      style={{
        background:  active ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.18)',
        transition: `background 0.35s ease ${idx * 55}ms`,
      }}
    />
    <div>
      <p className="text-[10px] sm:text-[11px] font-light text-white/75 tracking-wide leading-snug">
        {label}
      </p>
      <p className="text-[9px] text-white/30 font-light leading-relaxed tracking-wide mt-0.5">
        {detail}
      </p>
    </div>
  </div>
));
HRow.displayName = 'HRow';

const Tag = memo(({ label }: { label: string }) => (
  <span className="text-[8px] sm:text-[9px] font-mono text-white/25 border border-white/[0.08]
                   px-2 py-[3px] tracking-[0.18em] hover:text-white/50 hover:border-white/20
                   transition-all duration-300 cursor-default">
    {label}
  </span>
));
Tag.displayName = 'Tag';

// ─── Hooks ────────────────────────────────────────────────────────────────────

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%*/<>[]{}!?';

// Text scramble: direct DOM mutation — zero React re-renders during animation.
// Characters cycle through random glyphs, then settle left-to-right.
function useScramble(
  elRef: React.RefObject<HTMLElement | null>,
  text: string,
) {
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const trigger = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    let progress = 0;
    timerRef.current = setInterval(() => {
      const el = elRef.current;
      if (!el) return;
      el.textContent = text
        .split('')
        .map((ch, i) => {
          if (' —–·'.includes(ch)) return ch;
          if (i < progress) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      progress += 1.5;
      if (progress >= text.length) {
        clearInterval(timerRef.current!);
        if (elRef.current) elRef.current.textContent = text;
      }
    }, 30);
  }, [elRef, text]);

  const reset = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (elRef.current) elRef.current.textContent = text;
  }, [elRef, text]);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  return { trigger, reset };
}

// 3D holographic tilt: RAF-gated direct DOM mutation — zero state updates on mousemove.
// `willChange` is set only during active tilt and cleared on leave to avoid layer bloat.
function useTilt(
  outerRef: React.RefObject<HTMLElement | null>,
  innerRef: React.RefObject<HTMLElement | null>,
) {
  const rafRef = useRef<number | null>(null);

  const onMove = useCallback((e: React.MouseEvent) => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const rect = outer.getBoundingClientRect();
    const dx = ((e.clientX - rect.left)  / rect.width  - 0.5) * 2; // -1..1
    const dy = ((e.clientY - rect.top)   / rect.height - 0.5) * 2;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      inner.style.transform  = `perspective(900px) rotateY(${dx * 3.5}deg) rotateX(${dy * -2.5}deg)`;
      inner.style.willChange = 'transform';
    });
  }, [outerRef, innerRef]);

  const onLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const inner = innerRef.current;
    if (inner) {
      inner.style.transform  = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
      inner.style.transition = 'transform 0.5s ease';
      // Clear will-change after transition to release GPU layer
      setTimeout(() => {
        if (inner) inner.style.willChange = 'auto';
      }, 500);
    }
  }, [innerRef]);

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  return { onMove, onLeave };
}

// ─── Shared hover overlay layer ───────────────────────────────────────────────
// PERF: All decorative overlays are ALWAYS in the DOM (never conditionally rendered).
// Visibility is driven by CSS opacity transitions — no mount/unmount layout thrash.
// This includes: shimmer sweep, radial pulse, corner brackets, border ring.
type OverlayProps = { active: boolean; accent: ReturnType<typeof buildAccent> };

const HoverOverlays = memo(({ active, accent }: OverlayProps) => (
  <>
    {/* Ambient outer glow ring */}
    <div
      className="absolute -inset-px pointer-events-none rounded-sm"
      style={{
        boxShadow:  `0 0 45px ${accent.glow20}`,
        opacity:    active ? 1 : 0,
        transition: 'opacity 0.6s ease',
      }}
    />

    {/* Radial center pulse — replaces scan line entirely.
        Emanates from card center, very different from Experience's linear scan. */}
    <div
      className="absolute inset-0 pointer-events-none rounded-sm overflow-hidden"
      style={{ opacity: active ? 1 : 0, transition: 'opacity 0.5s ease' }}
    >
      <div style={{
        position:   'absolute',
        inset:      0,
        background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${accent.glow10} 0%, transparent 70%)`,
        animation:  active ? 'radialPulse 2s ease-in-out infinite' : 'none',
      }} />
    </div>

    {/* Holographic shimmer sweep — light streak slides left→right.
        CSS transition trick: off-state = translateX(-110%), on-state = translateX(110%).
        transition:'none' when off ensures instant reset for next hover. */}
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden rounded-sm"
      aria-hidden="true"
    >
      <div style={{
        position:   'absolute',
        top:        0,
        bottom:     0,
        width:      '55%',
        background: `linear-gradient(105deg, transparent 0%, ${accent.shimmer} 30%, rgba(255,255,255,0.06) 50%, ${accent.shimmer} 70%, transparent 100%)`,
        transform:  active ? 'translateX(210%)' : 'translateX(-110%)',
        transition: active ? 'transform 0.75s ease' : 'none',
      }} />
    </div>

    {/* Data grid reveal — dot grid brightens inside card on hover */}
    <div
      className="absolute inset-0 pointer-events-none rounded-sm"
      style={{
        backgroundImage:  'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize:   '24px 24px',
        opacity:          active ? 1 : 0,
        transition:       'opacity 0.5s ease',
        mixBlendMode:     'screen',
      }}
    />

    {/* Corner brackets — always in DOM, drawn-in via CSS clip-path scale */}
    {(['tl','tr','bl','br'] as const).map(pos => {
      const isT = pos.startsWith('t');
      const isL = pos.endsWith('l');
      return (
        <div
          key={pos}
          className="absolute w-5 h-5 pointer-events-none"
          style={{
            top:         isT ? 0 : 'auto',
            bottom:      isT ? 'auto' : 0,
            left:        isL ? 0 : 'auto',
            right:       isL ? 'auto' : 0,
            borderTop:    isT ? `1px solid ${accent.glow60}` : 'none',
            borderBottom: isT ? 'none' : `1px solid ${accent.glow60}`,
            borderLeft:   isL ? `1px solid ${accent.glow60}` : 'none',
            borderRight:  isL ? 'none' : `1px solid ${accent.glow60}`,
            opacity:      active ? 0.7 : 0,
            transform:    active ? 'scale(1)' : 'scale(0.5)',
            transformOrigin: `${isT ? 'top' : 'bottom'} ${isL ? 'left' : 'right'}`,
            transition:   'opacity 0.3s ease, transform 0.3s ease',
          }}
        />
      );
    })}
  </>
));
HoverOverlays.displayName = 'HoverOverlays';

// ─── FEATURED card ────────────────────────────────────────────────────────────
type CardProps = { p: Project; idx: number };

const FeaturedCard = memo(({ p, idx }: CardProps) => {
  const [on, setOn] = useState(false);
  const accent       = ACCENTS[idx];
  const outerRef     = useRef<HTMLElement>(null);
  const innerRef     = useRef<HTMLDivElement>(null);
  const titleRef     = useRef<HTMLHeadingElement>(null);
  const { onMove, onLeave: tiltLeave } = useTilt(outerRef, innerRef);
  const { trigger: scramble }          = useScramble(titleRef, p.title);

  const handleEnter = useCallback(() => {
    setOn(true);
    scramble();
  }, [scramble]);

  const handleLeave = useCallback(() => {
    setOn(false);
    tiltLeave();
  }, [tiltLeave]);

  return (
    <article
      ref={outerRef as React.RefObject<HTMLElement>}
      className="relative w-full"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={onMove}
    >
      <HoverOverlays active={on} accent={accent} />

      {/* Tilt target — 3D transform applied here via ref */}
      <div
        ref={innerRef}
        className="relative border overflow-hidden"
        style={{
          borderColor: on ? accent.border : 'rgba(255,255,255,0.08)',
          background:  on ? accent.bg06   : 'transparent',
          transition:  'border-color 0.5s ease, background 0.5s ease',
          // Initial transform state for smooth tilt
          transform:   'perspective(900px) rotateY(0deg) rotateX(0deg)',
        }}
      >
        {/* FEATURED badge */}
        <div className="absolute top-5 right-5 sm:top-7 sm:right-7 flex items-center gap-2 z-10">
          <div className="w-1.5 h-1.5 rounded-full bg-white/35 animate-pulse" />
          <Mono>FEATURED</Mono>
        </div>

        <div className="p-5 sm:p-8 lg:p-12">
          {/* Meta row */}
          <div className="flex items-center gap-3 mb-7">
            <div style={{ color: on ? accent.text : 'rgba(255,255,255,0.2)', transition: 'color 0.4s ease' }}>
              <Icon type={p.iconType} size={16} />
            </div>
            <div className="h-px flex-1 bg-white/[0.06]" />
            <Mono>{String(idx + 1).padStart(2, '0')}</Mono>
            <span className="text-white/15 text-xs">·</span>
            <Mono>{p.year}</Mono>
          </div>

          {/* 2-col desktop layout */}
          <div className="grid lg:grid-cols-[5fr_4fr] gap-8 lg:gap-14">

            {/* LEFT */}
            <div className="flex flex-col gap-5">
              <div>
                {/* Title — scramble ref attached here */}
                <h3
                  ref={titleRef}
                  className="text-3xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-white/95 mb-1.5"
                  style={{ transform: on ? 'translateX(2px)' : 'none', transition: 'transform 0.4s ease' }}
                >
                  {p.title}
                </h3>
                <p className="text-[10px] sm:text-[11px] font-light tracking-[0.22em] text-white/35 uppercase">
                  {p.subtitle}
                </p>
              </div>

              <Divider />

              <p
                className="text-sm sm:text-[15px] font-light leading-relaxed tracking-wide"
                style={{ color: on ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.5)', transition: 'color 0.5s ease' }}
              >
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto pt-1">
                {p.tags.map((t) => <Tag key={t} label={t} />)}
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Mono>KEY HIGHLIGHTS</Mono>
                <div className="h-px flex-1 bg-white/[0.06]" />
              </div>
              <div className="grid xl:grid-cols-2 gap-x-5 gap-y-3 mt-1">
                {p.highlights.map((h, i) => (
                  <HRow key={i} label={h.label} detail={h.detail} idx={i} active={on} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
});
FeaturedCard.displayName = 'FeaturedCard';

// ─── STANDARD card ────────────────────────────────────────────────────────────
const StdCard = memo(({ p, idx }: CardProps) => {
  const [on, setOn] = useState(false);
  const accent       = ACCENTS[idx];
  const outerRef     = useRef<HTMLElement>(null);
  const innerRef     = useRef<HTMLDivElement>(null);
  const titleRef     = useRef<HTMLHeadingElement>(null);
  const { onMove, onLeave: tiltLeave } = useTilt(outerRef, innerRef);
  const { trigger: scramble }          = useScramble(titleRef, p.title);

  const handleEnter = useCallback(() => {
    setOn(true);
    scramble();
  }, [scramble]);

  const handleLeave = useCallback(() => {
    setOn(false);
    tiltLeave();
  }, [tiltLeave]);

  return (
    <article
      ref={outerRef as React.RefObject<HTMLElement>}
      className="relative h-full"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={onMove}
    >
      <HoverOverlays active={on} accent={accent} />

      <div
        ref={innerRef}
        className="relative h-full flex flex-col border overflow-hidden"
        style={{
          borderColor: on ? accent.border : 'rgba(255,255,255,0.08)',
          background:  on ? accent.bg06   : 'transparent',
          transition:  'border-color 0.5s ease, background 0.5s ease',
          transform:   'perspective(900px) rotateY(0deg) rotateX(0deg)',
        }}
      >
        <div className="flex flex-col h-full p-5 sm:p-6 lg:p-7">

          {/* Header row */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div style={{ color: on ? accent.text : 'rgba(255,255,255,0.2)', transition: 'color 0.4s ease' }}>
                <Icon type={p.iconType} size={15} />
              </div>
              <div className="h-px w-6 bg-white/[0.07]" />
              <Mono>{p.year}</Mono>
            </div>
            <span
              className="text-4xl sm:text-5xl font-extralight leading-none select-none"
              style={{
                color:      on ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.028)',
                transition: 'color 0.4s ease',
              }}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Title */}
          <div className="mb-3.5">
            <h3
              ref={titleRef}
              className="text-xl sm:text-2xl font-light tracking-wide text-white/90 mb-1"
              style={{ transform: on ? 'translateX(2px)' : 'none', transition: 'transform 0.4s ease' }}
            >
              {p.title}
            </h3>
            <p className="text-[9px] sm:text-[10px] font-light tracking-[0.2em] text-white/30 uppercase">
              {p.subtitle}
            </p>
          </div>

          {/* Accent divider */}
          <div className="h-px mb-3.5" style={{
            background:  on
              ? `linear-gradient(to right, ${accent.text}, ${accent.glow15}, transparent)`
              : 'linear-gradient(to right, rgba(255,255,255,0.06), transparent)',
            transition: 'background 0.5s ease',
          }} />

          {/* Description */}
          <p
            className="text-[11px] sm:text-xs leading-relaxed font-light mb-5"
            style={{ color: on ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.45)', transition: 'color 0.4s ease' }}
          >
            {p.description}
          </p>

          {/* Highlights — stagger-animated */}
          <div className="mb-5 flex-1">
            <div className="flex items-center gap-2.5 mb-3">
              <Mono>HIGHLIGHTS</Mono>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>
            <div className="space-y-3">
              {p.highlights.map((h, i) => (
                <HRow key={i} label={h.label} detail={h.detail} idx={i} active={on} />
              ))}
            </div>
          </div>

          {/* Tags pinned to bottom */}
          <div className="mt-auto flex flex-wrap gap-1.5">
            {p.tags.map((t) => <Tag key={t} label={t} />)}
          </div>
        </div>
      </div>
    </article>
  );
});
StdCard.displayName = 'StdCard';

// ─── Page ─────────────────────────────────────────────────────────────────────
const Projects = () => {
  const [feat, ...rest] = projects;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black"
    >
      {/* Dot grid background — pure CSS, zero JS */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.018) 1px, transparent 1px)',
          backgroundSize:  '40px 40px',
        }}
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-14 sm:mb-20">
          <div className="flex items-baseline gap-5 mb-3">
            <Mono>004</Mono>
            <h2 className="text-5xl sm:text-7xl md:text-8xl font-extralight tracking-tight text-white">
              PROJECTS
            </h2>
          </div>
          <Divider />
          <div className="flex items-center justify-between mt-4">
            <Mono>SELECTED WORK · {projects.length} PROJECTS</Mono>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse" />
              <Mono>BANGALORE, IN</Mono>
            </div>
          </div>
        </div>

        {/* Featured */}
        <div className="mb-4 sm:mb-5">
          <FeaturedCard p={feat} idx={0} />
        </div>

        {/* Grid row 1 */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
          {rest.slice(0, 2).map((p, i) => (
            <StdCard key={p.title} p={p} idx={i + 1} />
          ))}
        </div>

        {/* Grid row 2 */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {rest.slice(2).map((p, i) => (
            <StdCard key={p.title} p={p} idx={i + 3} />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 sm:mt-28 flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-white/[0.07]" />
          <Mono>{projects.length} PROJECTS · BANGALORE 2023–2026</Mono>
          <div className="h-px w-10 bg-white/[0.07]" />
        </div>
      </div>

      {/*
        NOTE: Move @keyframes to globals.css for production.
        radialPulse animates opacity only — composited on GPU, zero layout impact.
      */}
      <style jsx>{`
        @keyframes radialPulse {
          0%, 100% { opacity: 0.6; transform: scale(1);    }
          50%       { opacity: 1;   transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
};

export default Projects;
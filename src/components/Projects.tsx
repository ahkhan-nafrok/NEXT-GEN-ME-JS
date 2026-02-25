'use client'
import React, { useState } from 'react';

// ─── Data ────────────────────────────────────────────────────────────────────
const projects = [
  {
    title:    "NAFROK",
    subtitle: "Professional Web Design Agency",
    description:
      "Started NAFROK with a simple belief — small businesses deserve great websites without agency-scale invoices. Based in Bangalore, we've since delivered 30+ custom sites across industries, with fixed pricing and a delivery timeline most agencies won't promise.",
    highlights: [
      { label: "30+ Projects",       detail: "High-converting websites across diverse industries" },
      { label: "Fixed Pricing",      detail: "₹15K–45K packages, no hidden costs, money-back guarantee" },
      { label: "1–3 Week Delivery",  detail: "Fastest turnaround without compromising quality" },
      { label: "125% Conversion",    detail: "Average client conversion rate boost via strategic design" },
      { label: "SEO Optimised",      detail: "Every site built to rank on Google, mobile-first" },
      { label: "End-to-End",         detail: "Design, development, hosting, maintenance & support" },
    ],
    tags:         ["nafrok.com", "Web Design", "E-commerce", "SEO", "Agency"],
    iconType:     "globe",
    year:         "2024",
    accentGlow:   "rgba(255,255,255,0.12)",
    accentBg:     "rgba(255,255,255,0.025)",
    featured:     true,
  },
  {
    title:    "Retail Joints",
    subtitle: "Call Center Infrastructure",
    description:
      "Took on the challenge of building a fully operational call center from zero — 20+ machines, network, software, and security. Every rupee was accounted for. The result was a system that runs lean and handles real production load without fuss.",
    highlights: [
      { label: "20+ PC Builds",      detail: "Custom-assembled systems for call center operations" },
      { label: "Cost-ROI Analysis",  detail: "Max performance-per-rupee across all hardware decisions" },
      { label: "Network Setup",      detail: "Call management software & communications infrastructure" },
      { label: "Security Layer",     detail: "Network security protocols & system safeguards" },
    ],
    tags:         ["Hardware", "Systems", "Infrastructure", "Optimization"],
    iconType:     "computer",
    year:         "2023",
    accentGlow:   "rgba(161,161,170,0.15)",
    accentBg:     "rgba(161,161,170,0.025)",
    featured:     false,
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
    tags:         ["Drones", "AI", "Emergency", "Autonomous"],
    iconType:     "drone1",
    year:         "2025",
    accentGlow:   "rgba(251,146,60,0.2)",
    accentBg:     "rgba(251,146,60,0.03)",
    featured:     false,
  },
  {
    title:    "AIxDrone",
    subtitle: "Autonomous Flight System",
    description:
      "Not just a drone — an aerial intelligence platform. AIxDrone fuses LiDAR, GPS, and IMU data to navigate, avoid, and decide in real time. Designed from the ground up for multi-drone coordination and environments where GPS alone isn't enough.",
    highlights: [
      { label: "AI Navigation",      detail: "Autonomous path planning & real-time decision algorithms" },
      { label: "Sensor Fusion",      detail: "LiDAR, GPS & IMU combined for full environmental awareness" },
      { label: "Object Tracking",    detail: "Real-time detection & tracking for safe autonomous flight" },
      { label: "Swarm Intel",        detail: "Multi-drone coordination & dynamic formation protocols" },
    ],
    tags:         ["Autonomous", "Vision", "Sensors", "AI"],
    iconType:     "drone2",
    year:         "2025",
    accentGlow:   "rgba(34,211,238,0.18)",
    accentBg:     "rgba(34,211,238,0.03)",
    featured:     false,
  },
  {
    title:    "AI Research",
    subtitle: "Published Research Papers",
    description:
      "Two papers exploring very different corners of AI. The first asks a practical question the industry avoids — are LLMs actually worth the cost? The second asks a bigger one — what happens to humanity when AGI takes over completely? One is economics, the other is a warning.",
    highlights: [
      { label: "ROI in LLMs",           detail: "Economic viability of LLM deployment — cost, energy, and real business trade-offs" },
      { label: "LLM vs SLM",            detail: "Comparative analysis for practical, production-grade AI decisions" },
      { label: "RAG Efficiency",         detail: "Retrieval-Augmented Generation evaluated in real-world applications" },
      { label: "Alien Intelligence",     detail: "Sci-fi research paper — AGI takeover scenarios and 10–15 year civilisation predictions" },
    ],
    tags:         ["Research", "LLM", "Economics", "RAG", "AGI"],
    iconType:     "research",
    year:         "2024",
    accentGlow:   "rgba(167,139,250,0.2)",
    accentBg:     "rgba(167,139,250,0.03)",
    featured:     false,
  },
] as const;

type Project = typeof projects[number];

// ─── Icons ───────────────────────────────────────────────────────────────────

const ICON_PATHS: Record<string, React.ReactNode> = {
  globe: (<><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>),
  computer: (<><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>),
  drone1: (<><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><line x1="8" y1="6" x2="11" y2="9"/><line x1="16" y1="6" x2="13" y2="9"/><line x1="8" y1="18" x2="11" y2="15"/><line x1="16" y1="18" x2="13" y2="15"/></>),
  drone2: (<><path d="M12 3L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-4z"/><circle cx="12" cy="12" r="3"/><path d="M12 9v6"/><path d="M9 12h6"/></>),
  research: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/><line x1="8" y1="9" x2="10" y2="9"/></>),
};

const Icon = React.memo(({ type, size = 18 }: { type: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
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

/** A single highlight row — always rendered, never hidden */
const HRow = ({ label, detail }: { label: string; detail: string }) => (
  <div className="flex items-start gap-2.5 group/h">
    <div className="mt-[6px] w-[3px] h-[3px] rounded-full bg-white/20 flex-shrink-0 group-hover/h:bg-white/55 transition-colors duration-300" />
    <div>
      <p className="text-[10px] sm:text-[11px] font-light text-white/75 tracking-wide leading-snug">
        {label}
      </p>
      <p className="text-[9px] text-white/30 font-light leading-relaxed tracking-wide mt-0.5">
        {detail}
      </p>
    </div>
  </div>
);

/** Tag chip */
const Tag = ({ label }: { label: string }) => (
  <span className="text-[8px] sm:text-[9px] font-mono text-white/25 border border-white/[0.08]
                   px-2 py-[3px] tracking-[0.18em] hover:text-white/50 hover:border-white/20
                   transition-all duration-300 cursor-default">
    {label}
  </span>
);

// ─── FEATURED card (full-width hero) ─────────────────────────────────────────
// Desktop: 2-col split — left has title/desc/tags, right has highlights 2×3 grid
// Mobile: stacked — title → desc → highlights → tags

const FeaturedCard = ({ p, idx }: { p: Project; idx: number }) => {
  const [on, setOn] = useState(false);

  return (
    <article
      className="relative w-full"
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
    >
      {/* ambient glow ring */}
      <div
        className="absolute -inset-px pointer-events-none transition-opacity duration-700 rounded-sm"
        style={{ opacity: on ? 1 : 0, boxShadow: `0 0 50px ${p.accentGlow}` }}
      />

      <div
        className="relative border transition-all duration-700 overflow-hidden"
        style={{
          borderColor: on ? p.accentGlow : 'rgba(255,255,255,0.08)',
          background:  on ? p.accentBg   : 'transparent',
        }}
      >
        {/* corner brackets */}
        <Corner pos="tl" glow={on ? p.accentGlow : 'rgba(255,255,255,0.12)'} />
        <Corner pos="br" glow={on ? p.accentGlow : 'rgba(255,255,255,0.12)'} />

        {/* FEATURED badge */}
        <div className="absolute top-5 right-5 sm:top-7 sm:right-7 flex items-center gap-2 z-10">
          <div className="w-1.5 h-1.5 rounded-full bg-white/35 animate-pulse" />
          <Mono>FEATURED</Mono>
        </div>

        <div className="p-5 sm:p-8 lg:p-12">
          {/* top meta row */}
          <div className="flex items-center gap-3 mb-7">
            <div className="text-white/22 transition-colors duration-500" style={{ color: on ? 'rgba(255,255,255,0.45)' : undefined }}>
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
                <h3 className="text-3xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-white/95 mb-1.5
                               transition-transform duration-500"
                    style={{ transform: on ? 'translateX(2px)' : 'none' }}>
                  {p.title}
                </h3>
                <p className="text-[10px] sm:text-[11px] font-light tracking-[0.22em] text-white/35 uppercase">
                  {p.subtitle}
                </p>
              </div>

              <Divider />

              <p className="text-sm sm:text-[15px] font-light text-white/55 leading-relaxed tracking-wide
                            transition-colors duration-500"
                 style={{ color: on ? 'rgba(255,255,255,0.7)' : undefined }}>
                {p.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto pt-1">
                {p.tags.map((t) => <Tag key={t} label={t} />)}
              </div>
            </div>

            {/* RIGHT — highlights, always visible */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Mono>KEY HIGHLIGHTS</Mono>
                <div className="h-px flex-1 bg-white/[0.06]" />
              </div>
              {/* 2-col grid on xl, 1-col otherwise */}
              <div className="grid xl:grid-cols-2 gap-x-5 gap-y-4 mt-1">
                {p.highlights.map((h, i) => (
                  <HRow key={i} label={h.label} detail={h.detail} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* scan line */}
        {on && <ScanLine color={p.accentGlow} />}
      </div>
    </article>
  );
};

// ─── STANDARD card ───────────────────────────────────────────────────────────
// Highlights ALWAYS visible below description — no expand/collapse.

const StdCard = ({ p, idx }: { p: Project; idx: number }) => {
  const [on, setOn] = useState(false);

  return (
    <article
      className="relative h-full"
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
    >
      {/* glow ring */}
      <div
        className="absolute -inset-px pointer-events-none transition-opacity duration-700 rounded-sm"
        style={{ opacity: on ? 1 : 0, boxShadow: `0 0 30px ${p.accentGlow}` }}
      />

      <div
        className="relative h-full flex flex-col border transition-all duration-700 overflow-hidden"
        style={{
          borderColor: on ? p.accentGlow : 'rgba(255,255,255,0.08)',
          background:  on ? p.accentBg   : 'transparent',
        }}
      >
        <Corner pos="tl" glow={on ? p.accentGlow : 'rgba(255,255,255,0.1)'} />
        <Corner pos="br" glow={on ? p.accentGlow : 'rgba(255,255,255,0.1)'} />

        <div className="flex flex-col h-full p-5 sm:p-6 lg:p-7">

          {/* header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="text-white/22 transition-colors duration-500"
                   style={{ color: on ? 'rgba(255,255,255,0.5)' : undefined }}>
                <Icon type={p.iconType} size={15} />
              </div>
              <div className="h-px w-6 bg-white/[0.07]" />
              <Mono>{p.year}</Mono>
            </div>
            <span
              className="text-4xl sm:text-5xl font-extralight leading-none select-none transition-colors duration-500"
              style={{ color: on ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.028)' }}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
          </div>

          {/* title */}
          <div className="mb-3.5">
            <h3 className="text-xl sm:text-2xl font-light tracking-wide text-white/90 mb-1
                           transition-transform duration-500"
                style={{ transform: on ? 'translateX(2px)' : 'none' }}>
              {p.title}
            </h3>
            <p className="text-[9px] sm:text-[10px] font-light tracking-[0.2em] text-white/32 uppercase">
              {p.subtitle}
            </p>
          </div>

          <Divider className="mb-3.5" />

          {/* description */}
          <p className="text-[11px] sm:text-xs text-white/48 leading-relaxed font-light mb-5
                        transition-colors duration-500"
             style={{ color: on ? 'rgba(255,255,255,0.65)' : undefined }}>
            {p.description}
          </p>

          {/* ── Highlights — always visible ── */}
          <div className="mb-5 flex-1">
            <div className="flex items-center gap-2.5 mb-3">
              <Mono>HIGHLIGHTS</Mono>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>
            <div className="space-y-3">
              {p.highlights.map((h, i) => (
                <HRow key={i} label={h.label} detail={h.detail} />
              ))}
            </div>
          </div>

          {/* tags pinned to bottom */}
          <div className="mt-auto flex flex-wrap gap-1.5">
            {p.tags.map((t) => <Tag key={t} label={t} />)}
          </div>
        </div>

        {on && <ScanLine color={p.accentGlow} height={45} speed={2.5} />}
      </div>
    </article>
  );
};

// ─── Utility elements ─────────────────────────────────────────────────────────

function Corner({ pos, glow }: { pos: 'tl' | 'br'; glow: string }) {
  const isTL = pos === 'tl';
  return (
    <div
      className={`absolute w-5 h-5 ${isTL ? 'top-0 left-0 border-l border-t' : 'bottom-0 right-0 border-r border-b'} transition-colors duration-500`}
      style={{ borderColor: glow }}
    />
  );
}

function ScanLine({ color, height = 70, speed = 3 }: { color: string; height?: number; speed?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div style={{
        position:    'absolute',
        insetInline: 0,
        height:      `${height}px`,
        background:  `linear-gradient(to bottom, transparent, ${color}, transparent)`,
        animation:   `scanLine ${speed}s linear infinite`,
        opacity:     0.45,
        top:         0,
      }} />
    </div>
  );
}

// ─── Page layout ──────────────────────────────────────────────────────────────

const Projects = () => {
  const [feat, ...rest] = projects;

  return (
    <section id="projects" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black">

      {/* subtle dot-grid background */}
      <div className="absolute inset-0 opacity-[0.018] pointer-events-none"
           style={{
             backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.25) 1px, transparent 1px)`,
             backgroundSize:  '40px 40px',
           }} />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Header ── */}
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

        {/* ── Layout ──
            Mobile:  single column stack (all cards full-width)
            sm+:     featured full-width, then 2-col grid for rest
        ── */}

        {/* Featured */}
        <div className="mb-4 sm:mb-5">
          <FeaturedCard p={feat} idx={0} />
        </div>

        {/* Grid rows of 2 */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
          {rest.slice(0, 2).map((p, i) => (
            <StdCard key={p.title} p={p} idx={i + 1} />
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {rest.slice(2).map((p, i) => (
            <StdCard key={p.title} p={p} idx={i + 3} />
          ))}
        </div>

        {/* ── Footer ── */}
        <div className="mt-20 sm:mt-28 flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-white/[0.07]" />
          <Mono>{projects.length} PROJECTS · BANGALORE 2023–2026</Mono>
          <div className="h-px w-10 bg-white/[0.07]" />
        </div>

      </div>
    </section>
  );
};

export default Projects;
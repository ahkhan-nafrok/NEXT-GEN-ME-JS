'use client'
import React, { useState, memo } from 'react';
import Image from 'next/image';

// ─── Data ─────────────────────────────────────────────────────────────────────
type Highlight = { label: string; sub: string };

type Project = {
  id:          string;
  title:       string;
  subtitle:    string;
  description: string;
  tech:        string[];
  highlights:  Highlight[];
  link:        string | null;
  image:       string;
  featured:    boolean;
  year:        string;
  tag:         string;
  domain:      string | null;
};

const projects: Project[] = [
  {
    id:       'nafrok',
    title:    'NAFROK',
    subtitle: 'Professional Web Design Agency',
    description:
      'Started NAFROK with a simple belief — small businesses deserve great websites without agency-scale invoices. Based in Bangalore, delivering 30+ custom sites across industries with fixed pricing and a timeline most agencies won\'t promise.',
    tech:       ['Next.js', 'React', 'Tailwind', 'Node.js', 'MongoDB', 'Vercel'],
    highlights: [
      { label: '30+',    sub: 'Projects'        },
      { label: '₹15–45K', sub: 'Fixed Pricing'  },
      { label: '1–3 Wk', sub: 'Delivery'        },
      { label: '125%',   sub: 'Avg. Conversion' },
    ],
    link:     'https://www.nafrok.com',
    image:    '/nafrok.com.webp',
    featured: true,
    year:     '2024',
    tag:      'WEB AGENCY',
    domain:   'nafrok.com',
  },
  {
    id:       'retail-joints',
    title:    'RETAIL JOINTS',
    subtitle: 'Call Center Infrastructure',
    description:
      'Built a fully operational call center from zero — 20+ machines, network, software, and security. Every rupee accounted for. The result: a system that runs lean and handles real production load without fuss.',
    tech:       ['Hardware', 'Networking', 'Linux', 'Security', 'VoIP'],
    highlights: [
      { label: '20+',  sub: 'PC Builds'     },
      { label: 'Full', sub: 'Network Setup'  },
      { label: 'ROI',  sub: 'Cost Analysis'  },
      { label: 'Sec.', sub: 'Hardened'       },
    ],
    link:     null,
    image:    '/computer.webp',
    featured: false,
    year:     '2023',
    tag:      'INFRASTRUCTURE',
    domain:   null,
  },
  {
    id:       'aixrescue',
    title:    'AIxRESCUE',
    subtitle: 'Intelligent Disaster Response Dashboard',
    description:
      'A real-time disaster intelligence platform fusing satellite imagery, weather telemetry, and AI-driven anomaly detection into a unified command dashboard. Surfaces flood zones, thermal anomalies, and at-risk populations the moment they emerge.',
    tech:       ['Next.js', 'Python', 'FastAPI', 'TensorFlow', 'OpenCV', 'WebSocket', 'Mapbox GL', 'PostgreSQL'],
    highlights: [
      { label: 'Live Map', sub: 'Geospatial' },
      { label: 'AI',       sub: 'Detection'  },
      { label: 'Alerts',   sub: 'Real-time'  },
      { label: 'Predict',  sub: 'Risk Model' },
    ],
    link:     null,
    image:    '/AixRescue.webp',
    featured: false,
    year:     '2025',
    tag:      'AI · DISASTER TECH',
    domain:   null,
  },
  {
    id:       'aixdrone',
    title:    'AIxDRONE',
    subtitle: 'Autonomous Flight System',
    description:
      'Not just a drone — an aerial intelligence platform. Fuses LiDAR, GPS, and IMU data to navigate, avoid, and decide in real time. Designed for multi-drone coordination in environments where GPS alone isn\'t enough.',
    tech:       ['Python', 'LiDAR', 'GPS / IMU', 'PyTorch', 'ROS', 'C++'],
    highlights: [
      { label: 'AI',     sub: 'Navigation'    },
      { label: 'Fused',  sub: 'Sensors'       },
      { label: 'Object', sub: 'Tracking'      },
      { label: 'Swarm',  sub: 'Coordination'  },
    ],
    link:     null,
    image:    '/AIxDrone.webp',
    featured: false,
    year:     '2025',
    tag:      'AUTONOMOUS',
    domain:   null,
  },
  {
    id:       'aixrobo',
    title:    'AIxROBO',
    subtitle: 'AI & Robotics Research Lab',
    description:
      'Research lab focused on autonomous systems, humanoid robotics, and applied machine learning. Building the next generation of intelligent physical systems through AIxRescue, AIxDrone, LLM research, and physical intelligence experiments.',
    tech:       ['Python', 'TensorFlow', 'PyTorch', 'ROS', 'LLMs', 'OpenCV'],
    highlights: [
      { label: '4+',  sub: 'Active Projects' },
      { label: 'UAV', sub: 'Systems'         },
      { label: 'LLM', sub: 'Research'        },
      { label: 'Lab', sub: 'Robotics'        },
    ],
    link:     'https://www.aixrobo.com',
    image:    '/previews/aixrobo.webp',
    featured: false,
    year:     '2025',
    tag:      'AI · ROBOTICS',
    domain:   'aixrobo.com',
  },
];

// ─── Browser Mockup ───────────────────────────────────────────────────────────
const BrowserMockup = memo(({ image, title, domain }: {
  image: string; title: string; domain: string | null;
}) => (
  <div className="overflow-hidden border border-white/[0.08] bg-[#0d0d0d]">
    {/* Chrome bar */}
    <div className="flex items-center gap-2 px-3 py-2 bg-[#111] border-b border-white/[0.05]">
      <div className="flex items-center gap-[5px]">
        <div className="w-[9px] h-[9px] rounded-full bg-[#ff5f57]" />
        <div className="w-[9px] h-[9px] rounded-full bg-[#febc2e]" />
        <div className="w-[9px] h-[9px] rounded-full bg-[#28c840]" />
      </div>
      <div className="flex-1 mx-2">
        <div className="bg-[#1a1a1a] px-2.5 py-[4px] flex items-center gap-1.5">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span className="text-[8px] font-mono text-white/22 tracking-wide truncate">
            {domain ?? `${title.toLowerCase().replace(/\s/g, '')}.io`}
          </span>
        </div>
      </div>
    </div>
    {/* Screenshot */}
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0d0d0d]">
      <Image
        src={image}
        alt={`${title} preview`}
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 100vw, 55vw"
        loading="lazy"
      />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0d0d0d] to-transparent pointer-events-none" />
    </div>
  </div>
));
BrowserMockup.displayName = 'BrowserMockup';

// ─── Tech Pill ────────────────────────────────────────────────────────────────
const TechPill = memo(({ label }: { label: string }) => (
  <span className="inline-flex items-center text-[8px] font-mono tracking-[0.14em] text-white/35
                   border border-white/[0.07] px-2 py-[3px]
                   hover:text-white/65 hover:border-white/18
                   transition-all duration-200 cursor-default">
    {label}
  </span>
));
TechPill.displayName = 'TechPill';

// ─── Stat ─────────────────────────────────────────────────────────────────────
const Stat = memo(({ label, sub }: Highlight) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-xs sm:text-sm font-extralight text-white/75 leading-none tabular-nums">
      {label}
    </span>
    <span className="text-[7px] font-mono text-white/20 tracking-[0.22em] uppercase">{sub}</span>
  </div>
));
Stat.displayName = 'Stat';

// ─── Live Button ──────────────────────────────────────────────────────────────
const LiveBtn = memo(({ href, filled }: { href: string; filled?: boolean }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={[
      'inline-flex items-center gap-2 text-[8px] sm:text-[9px] font-mono tracking-[0.25em]',
      'transition-all duration-300',
      filled
        ? 'px-7 py-3 bg-white text-black hover:bg-white/90'
        : 'px-5 py-2.5 border border-white/20 text-white/55 hover:border-white/35 hover:text-white/85',
    ].join(' ')}
  >
    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
    VIEW LIVE SITE
  </a>
));
LiveBtn.displayName = 'LiveBtn';

// ─── Featured Card ────────────────────────────────────────────────────────────
const FeaturedCard = memo(({ p }: { p: Project }) => (
  <article className="group border border-white/[0.07] hover:border-white/[0.13]
                      bg-black/50 backdrop-blur-sm transition-colors duration-500">

    {/* Top label bar */}
    <div className="flex items-center justify-between px-5 sm:px-7 py-3
                    border-b border-white/[0.06]">
      <div className="flex items-center gap-3">
        <div className="w-1 h-1 bg-white/30 animate-pulse" />
        <span className="text-[8px] font-mono tracking-[0.32em] text-white/25">FEATURED PROJECT</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[8px] font-mono tracking-[0.22em] text-white/20 border border-white/[0.06] px-2 py-0.5">
          {p.tag}
        </span>
        <span className="text-[8px] font-mono text-white/15 tracking-widest">{p.year}</span>
      </div>
    </div>

    <div className="grid lg:grid-cols-[1.2fr_1fr]">

      {/* LEFT — mockup */}
      <div className="p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-white/[0.06]">
        <BrowserMockup image={p.image} title={p.title} domain={p.domain} />
      </div>

      {/* RIGHT — details */}
      <div className="p-6 sm:p-8 flex flex-col">

        {/* Title block */}
        <div className="mb-6">
          <h3
            className="font-extralight tracking-[0.08em] text-white leading-none mb-2"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
          >
            {p.title}
          </h3>
          <p className="text-[9px] font-light tracking-[0.25em] text-white/25 uppercase">
            {p.subtitle}
          </p>
        </div>

        <div className="h-px bg-white/[0.05] mb-6" />

        {/* Description */}
        <p className="text-[11px] sm:text-xs font-light text-white/45 leading-[1.9]
                      tracking-wide mb-6 flex-none">
          {p.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 py-5 mb-6 border-y border-white/[0.05]">
          {p.highlights.map((h) => <Stat key={h.sub} {...h} />)}
        </div>

        {/* Tech */}
        <div className="mb-6">
          <p className="text-[7px] font-mono tracking-[0.35em] text-white/18 mb-2.5">STACK</p>
          <div className="flex flex-wrap gap-1.5">
            {p.tech.map((t) => <TechPill key={t} label={t} />)}
          </div>
        </div>

        {/* CTA */}
        {p.link && (
          <div className="mt-auto">
            <LiveBtn href={p.link} filled />
          </div>
        )}
      </div>

    </div>
  </article>
));
FeaturedCard.displayName = 'FeaturedCard';

// ─── Standard Card ────────────────────────────────────────────────────────────
const StdCard = memo(({ p, index }: { p: Project; index: number }) => (
  <article className="group border border-white/[0.07] hover:border-white/[0.13]
                      bg-black/50 backdrop-blur-sm transition-colors duration-500
                      flex flex-col">

    {/* Index bar */}
    <div className="flex items-center justify-between px-4 sm:px-5 py-2.5
                    border-b border-white/[0.05]">
      <span className="text-[8px] font-mono text-white/15 tracking-[0.3em]">
        {String(index).padStart(2, '0')}
      </span>
      <div className="flex items-center gap-2">
        <span className="text-[7px] font-mono tracking-[0.22em] text-white/20 border border-white/[0.06] px-1.5 py-0.5">
          {p.tag}
        </span>
        <span className="text-[7px] font-mono text-white/12 tracking-widest">{p.year}</span>
      </div>
    </div>

    {/* Mockup */}
    <div className="px-4 sm:px-5 pt-4 border-b border-white/[0.05]">
      <BrowserMockup image={p.image} title={p.title} domain={p.domain} />
      <div className="h-4" />
    </div>

    {/* Details */}
    <div className="p-5 sm:p-6 flex flex-col flex-1">

      <h3 className="text-base sm:text-lg font-light tracking-[0.06em] text-white/85 mb-1 leading-tight">
        {p.title}
      </h3>
      <p className="text-[8px] font-light tracking-[0.2em] text-white/22 uppercase mb-4">
        {p.subtitle}
      </p>

      <div className="h-px bg-white/[0.05] mb-4" />

      <p className="text-[10px] sm:text-[11px] font-light text-white/40 leading-[1.85]
                    tracking-wide mb-4 flex-1">
        {p.description}
      </p>

      {/* Tech */}
      <div className="mb-5">
        <p className="text-[7px] font-mono tracking-[0.32em] text-white/18 mb-2">STACK</p>
        <div className="flex flex-wrap gap-1">
          {p.tech.map((t) => <TechPill key={t} label={t} />)}
        </div>
      </div>

      {/* Bottom: CTA or stats */}
      <div className="mt-auto pt-4 border-t border-white/[0.05]">
        {p.link ? (
          <LiveBtn href={p.link} />
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {p.highlights.map((h) => <Stat key={h.sub} {...h} />)}
          </div>
        )}
      </div>
    </div>
  </article>
));
StdCard.displayName = 'StdCard';

// ─── Section ──────────────────────────────────────────────────────────────────
const Projects = () => {
  const [featured, ...rest] = projects;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >

      {/* ── Background ─────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/*
          Replace /projects-bg.webp with your own image.
          Recommended: a dark textured or grid image similar to hex.webp
        */}
        <Image
          src="/wht.webp"          
          alt=""
          fill
          sizes="100vw"
          quality={60}
          loading="lazy"
          className="object-cover opacity-25"
          aria-hidden="true"
        />

        {/* Dark base overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Top gradient fade — blends into preceding section */}
        <div className="absolute inset-x-0 top-0 h-40 sm:h-56
                        bg-gradient-to-b from-black via-black/50 to-transparent" />

        {/* Bottom gradient fade — blends into next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 sm:h-56
                        bg-gradient-to-t from-black via-black/70 to-transparent" />

        {/* Subtle dot grid on top of image */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize:  '36px 36px',
          }}
        />
      </div>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ── Header ───────────────────────────────────────────────────────── */}
        <header className="mb-12 sm:mb-16">

          <div className="flex items-center gap-4 sm:gap-6 mb-5">
            <span className="text-[9px] font-mono text-white/20 tracking-[0.3em]
                             border border-white/10 px-2 py-1 shrink-0">
              003
            </span>
            <div className="h-px w-6 bg-white/20 shrink-0" />
            <h2
              className="font-extralight tracking-[0.2em] text-white"
              style={{ fontSize: 'clamp(1.8rem, 7vw, 4rem)' }}
            >
              PROJECTS
            </h2>
          </div>

          {/* Rule */}
          <div className="h-px w-full bg-gradient-to-r from-white/30 via-white/10 to-transparent mb-4" />

          {/* Sub-row */}
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-mono text-white/20 tracking-[0.28em]">
              SELECTED WORK · {projects.length} PROJECTS
            </p>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-1 h-1 bg-white/20 animate-pulse" />
              <span className="text-[8px] font-mono text-white/15 tracking-widest">
                BANGALORE, IN · 2023–{new Date().getFullYear()}
              </span>
            </div>
          </div>
        </header>

        {/* ── Featured ─────────────────────────────────────────────────────── */}
        <div className="mb-3 sm:mb-4">
          <FeaturedCard p={featured} />
        </div>

        {/* ── Grid ─────────────────────────────────────────────────────────── */}
        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {rest.map((p, i) => (
            <StdCard key={p.id} p={p} index={i + 2} />
          ))}
        </div>

        {/* ── Footer note ───────────────────────────────────────────────────── */}
        <div className="mt-16 sm:mt-24 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/[0.06]" />
          <span className="text-[8px] font-mono text-white/15 tracking-[0.28em] shrink-0">
            {projects.length} PROJECTS · AND GROWING
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
        </div>

      </div>
    </section>
  );
};

export default Projects;
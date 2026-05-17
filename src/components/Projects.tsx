'use client'
import React, { useState, memo } from 'react';
import Image from 'next/image';

// ─── Data ─────────────────────────────────────────────────────────────────────
type Highlight = { label: string; sub: string };

type Project = {
  id:        string;
  title:     string;
  subtitle:  string;
  description: string;
  tech:      string[];
  highlights: Highlight[];
  link:      string | null;
  image:     string;
  featured:  boolean;
  year:      string;
  tag:       string;
  domain:    string | null;
};

const projects: Project[] = [
  {
    id:       'nafrok',
    title:    'NAFROK',
    subtitle: 'Professional Web Design Agency',
    description:
      'Started NAFROK with a simple belief — small businesses deserve great websites without agency-scale invoices. Based in Bangalore, delivering 30+ custom sites across industries with fixed pricing and a timeline most agencies won\'t promise.',
    tech:     ['Next.js', 'React', 'Tailwind', 'Node.js', 'MongoDB', 'Vercel'],
    highlights: [
      { label: '30+',    sub: 'Projects'       },
      { label: '₹15–45K', sub: 'Fixed Pricing'  },
      { label: '1–3 Wk', sub: 'Delivery'       },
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
    tech:     ['Hardware', 'Networking', 'Linux', 'Security', 'VoIP'],
    highlights: [
      { label: '20+',   sub: 'PC Builds'    },
      { label: 'Full',  sub: 'Network Setup' },
      { label: 'ROI',   sub: 'Cost Analysis' },
      { label: 'Sec.',  sub: 'Hardened'      },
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
    'A real-time disaster intelligence platform that fuses satellite imagery, weather telemetry, and AI-driven anomaly detection into a unified command dashboard. AIxRescue surfaces flood zones, thermal anomalies, and at-risk populations the moment they emerge — giving responders a live operational picture when it matters most.',
  tech: [
    'Next.js',
    'Python',
    'FastAPI',
    'TensorFlow',
    'OpenCV',
    'WebSocket',
    'Mapbox GL',
    'PostgreSQL',
  ],
  highlights: [
    { label: 'Live Map',   sub: 'Geospatial'  },
    { label: 'AI',         sub: 'Detection'   },
    { label: 'Alerts',     sub: 'Real-time'   },
    { label: 'Predict',    sub: 'Risk Model'  },
  ],
  link:     null,
  image:    '/AixRescue.webp',
  featured: false,
  year:     '2025',
  tag:      'AI · Disaster Tech',
  domain:   null,
},
  {
    id:       'aixdrone',
    title:    'AIxDRONE',
    subtitle: 'Autonomous Flight System',
    description:
      'Not just a drone — an aerial intelligence platform. Fuses LiDAR, GPS, and IMU data to navigate, avoid, and decide in real time. Designed for multi-drone coordination in environments where GPS alone isn\'t enough.',
    tech:     ['Python', 'LiDAR', 'GPS / IMU', 'PyTorch', 'ROS', 'C++'],
    highlights: [
      { label: 'AI',     sub: 'Navigation'   },
      { label: 'Fused',  sub: 'Sensors'      },
      { label: 'Object', sub: 'Tracking'     },
      { label: 'Swarm',  sub: 'Coordination' },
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
    tech:     ['Python', 'TensorFlow', 'PyTorch', 'ROS', 'LLMs', 'OpenCV'],
    highlights: [
      { label: '4+',   sub: 'Active Projects' },
      { label: 'UAV',  sub: 'Systems'         },
      { label: 'LLM',  sub: 'Research'        },
      { label: 'Lab',  sub: 'Robotics'        },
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
  image:  string;
  title:  string;
  domain: string | null;
}) => (
  <div className="rounded-lg overflow-hidden border border-white/[0.09] bg-[#0d0d0d] shadow-2xl">
    {/* Chrome bar */}
    <div className="flex items-center gap-2 px-3 py-2.5 bg-[#141414] border-b border-white/[0.05]">
      {/* Traffic lights */}
      <div className="flex items-center gap-[5px]">
        <div className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]" />
        <div className="w-[10px] h-[10px] rounded-full bg-[#febc2e]" />
        <div className="w-[10px] h-[10px] rounded-full bg-[#28c840]" />
      </div>
      {/* URL bar */}
      <div className="flex-1 mx-2.5">
        <div className="bg-[#1c1c1c] rounded-md px-3 py-[5px] flex items-center gap-2">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span className="text-[9px] font-mono text-white/25 tracking-wide truncate">
            {domain ?? `${title.toLowerCase().replace(/\s/g, '')}.io`}
          </span>
        </div>
      </div>
      <span className="text-[8px] font-mono text-white/[0.18] border border-white/[0.07] px-1.5 py-0.5 rounded">
        ↗
      </span>
    </div>

    {/* Screenshot area */}
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#111]">
      <Image
        src={image}
        alt={`${title} preview`}
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
      />
      {/* Subtle bottom fade so card edge looks clean */}
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0d0d0d] to-transparent pointer-events-none" />
    </div>
  </div>
));
BrowserMockup.displayName = 'BrowserMockup';

// ─── Tech Pill ────────────────────────────────────────────────────────────────
const TechPill = memo(({ label }: { label: string }) => (
  <span className="inline-flex items-center text-[9px] font-mono tracking-[0.12em] text-white/45
                   border border-white/[0.09] bg-white/[0.025] px-2.5 py-[5px] rounded-sm
                   hover:text-white/75 hover:border-white/20 hover:bg-white/[0.05]
                   transition-all duration-200 cursor-default">
    {label}
  </span>
));
TechPill.displayName = 'TechPill';

// ─── Stat Block ───────────────────────────────────────────────────────────────
const StatBlock = memo(({ label, sub }: Highlight) => (
  <div className="flex flex-col items-center gap-0.5 text-center">
    <span className="text-xs sm:text-sm font-light text-white/70 tracking-wide leading-none">
      {label}
    </span>
    <span className="text-[8px] font-mono text-white/25 tracking-[0.2em]">
      {sub.toUpperCase()}
    </span>
  </div>
));
StatBlock.displayName = 'StatBlock';

// ─── Live Site Button ─────────────────────────────────────────────────────────
const LiveBtn = memo(({ href, variant = 'fill' }: { href: string; variant?: 'fill' | 'outline' }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={[
      'group inline-flex items-center justify-center gap-2 rounded-sm',
      'text-[9px] sm:text-[10px] font-mono tracking-[0.22em] transition-all duration-300',
      variant === 'fill'
        ? 'px-6 py-3 bg-white text-black hover:bg-white/90'
        : 'px-5 py-2.5 border border-white/25 text-white/65 hover:bg-white/[0.06] hover:border-white/40 hover:text-white/90',
    ].join(' ')}
  >
    <svg
      width="10" height="10" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round"
      className="flex-shrink-0"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
    VIEW LIVE SITE
  </a>
));
LiveBtn.displayName = 'LiveBtn';

// ─── Featured Card ────────────────────────────────────────────────────────────
const FeaturedCard = memo(({ p }: { p: Project }) => {
  const [expanded, setExpanded] = useState(false);
  const SHORT = 130;
  const needsExpand = p.description.length > SHORT;
  const shown = expanded ? p.description : p.description.slice(0, SHORT).trimEnd() + (needsExpand ? '…' : '');

  return (
    <article className="group relative rounded-xl border border-white/[0.08] bg-[#080808]
                        overflow-hidden hover:border-white/[0.15] transition-all duration-500">
      {/* Featured badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-white/30 animate-pulse" />
        <span className="text-[8px] font-mono tracking-[0.3em] text-white/30">FEATURED</span>
      </div>

      <div className="grid lg:grid-cols-[1.15fr_1fr]">

        {/* LEFT — Browser mockup */}
        <div className="p-5 sm:p-7 lg:p-8 border-b lg:border-b-0 lg:border-r border-white/[0.05]
                        flex flex-col justify-center">
          <BrowserMockup image={p.image} title={p.title} domain={p.domain} />
        </div>

        {/* RIGHT — Details */}
        <div className="p-5 sm:p-7 lg:p-8 flex flex-col">

          {/* Tag + year */}
          <div className="flex items-center justify-between mb-6 mt-1">
            <span className="text-[8px] font-mono tracking-[0.28em] text-white/25
                             border border-white/[0.07] px-2.5 py-1">
              {p.tag}
            </span>
            <span className="text-[9px] font-mono text-white/20 tracking-widest">{p.year}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-extralight tracking-[0.06em]
                         text-white/92 mb-1.5 leading-tight">
            {p.title}
          </h3>
          <p className="text-[10px] font-light tracking-[0.22em] text-white/28 uppercase mb-5">
            {p.subtitle}
          </p>

          {/* Divider */}
          <div className="h-px bg-white/[0.06] mb-5" />

          {/* Description */}
          <div className="mb-5">
            <p className="text-[11px] sm:text-xs font-light text-white/50 leading-[1.85] tracking-wide">
              {shown}
            </p>
            {needsExpand && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-1.5 text-[10px] font-mono text-white/30 hover:text-white/60
                           tracking-wider transition-colors duration-200"
              >
                {expanded ? '↑ Show less' : '↓ Read more'}
              </button>
            )}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-3 py-4 mb-5 border-y border-white/[0.05]">
            {p.highlights.map((h) => (
              <StatBlock key={h.sub} label={h.label} sub={h.sub} />
            ))}
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <p className="text-[8px] font-mono tracking-[0.32em] text-white/22 mb-2.5">
              TECHNOLOGIES
            </p>
            <div className="flex flex-wrap gap-1.5">
              {p.tech.map((t) => <TechPill key={t} label={t} />)}
            </div>
          </div>

          {/* CTA */}
          {p.link && (
            <div className="mt-auto">
              <LiveBtn href={p.link} variant="fill" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
});
FeaturedCard.displayName = 'FeaturedCard';

// ─── Standard Card ────────────────────────────────────────────────────────────
const StdCard = memo(({ p }: { p: Project }) => {
  const [expanded, setExpanded] = useState(false);
  const SHORT = 110;
  const needsExpand = p.description.length > SHORT;
  const shown = expanded ? p.description : p.description.slice(0, SHORT).trimEnd() + (needsExpand ? '…' : '');

  return (
    <article className="group relative rounded-xl border border-white/[0.08] bg-[#080808]
                        overflow-hidden hover:border-white/[0.15] transition-all duration-500
                        flex flex-col">

      {/* Browser mockup */}
      <div className="p-4 sm:p-5 border-b border-white/[0.05]">
        <BrowserMockup image={p.image} title={p.title} domain={p.domain} />
      </div>

      {/* Details */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">

        {/* Tag + year */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[8px] font-mono tracking-[0.25em] text-white/25
                           border border-white/[0.07] px-2 py-[3px]">
            {p.tag}
          </span>
          <span className="text-[9px] font-mono text-white/20 tracking-widest">{p.year}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-light tracking-[0.05em] text-white/85 mb-1 leading-snug">
          {p.title}
        </h3>
        <p className="text-[9px] font-light tracking-[0.18em] text-white/25 uppercase mb-4">
          {p.subtitle}
        </p>

        {/* Divider */}
        <div className="h-px bg-white/[0.06] mb-4" />

        {/* Description */}
        <div className="mb-4">
          <p className="text-[11px] font-light text-white/42 leading-[1.8] tracking-wide">
            {shown}
          </p>
          {needsExpand && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-1 text-[9px] font-mono text-white/25 hover:text-white/55
                         tracking-wider transition-colors duration-200"
            >
              {expanded ? '↑ Show less' : '↓ Read more'}
            </button>
          )}
        </div>

        {/* Technologies */}
        <div className="mb-5">
          <p className="text-[8px] font-mono tracking-[0.3em] text-white/22 mb-2">
            TECHNOLOGIES
          </p>
          <div className="flex flex-wrap gap-1.5">
            {p.tech.map((t) => <TechPill key={t} label={t} />)}
          </div>
        </div>

        {/* CTA OR Stats — pinned to bottom */}
        <div className="mt-auto pt-4 border-t border-white/[0.05]">
          {p.link ? (
            <LiveBtn href={p.link} variant="outline" />
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {p.highlights.map((h) => (
                <StatBlock key={h.sub} label={h.label} sub={h.sub} />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
});
StdCard.displayName = 'StdCard';

// ─── Section ──────────────────────────────────────────────────────────────────
const Projects = () => {
  const [featured, ...rest] = projects;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black"
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.016) 1px, transparent 1px)',
          backgroundSize:  '40px 40px',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ── Header ─────────────────────────────────────────────────── */}
        <div className="mb-14 sm:mb-20">
          <div className="flex items-center gap-4 sm:gap-6 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider
                               border border-white/20 px-2 py-1 bg-black/90">
                004
              </span>
              <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-white/40 to-transparent" />
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
              PROJECTS
            </h2>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />

          <div className="flex items-center justify-between mt-4">
            <p className="text-[9px] font-mono text-white/[0.22] tracking-[0.25em]">
              SELECTED WORK · {projects.length} PROJECTS
            </p>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse" />
              <p className="text-[9px] font-mono text-white/[0.22] tracking-widest">BANGALORE, IN</p>
            </div>
          </div>
        </div>

        {/* ── Featured ───────────────────────────────────────────────── */}
        <div className="mb-4 sm:mb-5">
          <FeaturedCard p={featured} />
        </div>

        {/* ── Grid ───────────────────────────────────────────────────── */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {rest.map((p) => (
            <StdCard key={p.id} p={p} />
          ))}
        </div>

        {/* ── Footer ─────────────────────────────────────────────────── */}
        <div className="mt-20 sm:mt-28 flex items-center justify-center gap-4">
          <div className="h-px w-10 bg-white/[0.06]" />
          <p className="text-[8px] font-mono text-white/[0.2] tracking-widest">
            {projects.length} PROJECTS · BANGALORE 2023–2026
          </p>
          <div className="h-px w-10 bg-white/[0.06]" />
        </div>

      </div>
    </section>
  );
};

export default Projects;
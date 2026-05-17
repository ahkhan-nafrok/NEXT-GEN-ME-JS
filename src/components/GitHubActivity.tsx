'use client'
import React, { useEffect, useState } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────
type ContributionDay = {
  date: string;
  contributionCount: number;
};

type Week = {
  contributionDays: ContributionDay[];
};

type GitHubData = {
  totalRepos: number;
  totalContributions: number;
  weeks: Week[];
};

// ─── Constants ────────────────────────────────────────────────────────────────
const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Map contribution count → muted terminal-green (5 intensity levels)
// Using a desaturated green so it's distinctive but not neon-loud on dark bg
function getIntensity(count: number): string {
  if (count === 0) return 'rgba(22, 101, 52, 0.30)';   // dark green — empty cell
  if (count <= 2)  return 'rgba(34, 197, 94, 0.35)';   // green-500 dim
  if (count <= 5)  return 'rgba(34, 197, 94, 0.58)';   // green-500 mid
  if (count <= 9)  return 'rgba(74, 222, 128, 0.80)';  // green-400 bright
  return 'rgba(134, 239, 172, 0.97)';                   // green-300 peak
}

// Build month label positions from the weeks array
function buildMonthLabels(weeks: Week[]) {
  const labels: { text: string; colIndex: number }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, col) => {
    const firstDay = week.contributionDays[0];
    if (!firstDay) return;
    const month = new Date(firstDay.date).getMonth();
    if (month !== lastMonth) {
      labels.push({ text: MONTH_LABELS[month], colIndex: col });
      lastMonth = month;
    }
  });
  return labels;
}

// ─── Skeleton loader ──────────────────────────────────────────────────────────
const Skeleton = () => (
  <div className="mt-16 sm:mt-24">
    <div className="flex items-center gap-3 mb-6 sm:mb-8">
      <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/90">
        GITHUB
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent" />
    </div>
    {/* Graph skeleton */}
    <div className="bg-black/85 border border-white/10 p-5 sm:p-7 mb-px animate-pulse">
      <div className="h-3 w-40 bg-white/5 rounded mb-4" />
      <div className="h-24 bg-white/[0.03] rounded" />
    </div>
    {/* Stat cards skeleton */}
    <div className="grid grid-cols-2 gap-px bg-white/[0.08]">
      {[0, 1].map(i => (
        <div key={i} className="bg-black/85 px-5 sm:px-7 py-5 sm:py-6 animate-pulse">
          <div className="h-2 w-20 bg-white/5 rounded mb-3" />
          <div className="h-8 w-16 bg-white/5 rounded" />
        </div>
      ))}
    </div>
  </div>
);

// ─── Main component ───────────────────────────────────────────────────────────
const GitHubActivity = () => {
  const [data, setData]       = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(false);

  useEffect(() => {
    fetch('/api/github')
      .then(r => {
        if (!r.ok) throw new Error('fetch failed');
        return r.json();
      })
      .then((d: GitHubData & { error?: string }) => {
        if (d.error) throw new Error(d.error);
        setData(d);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading)      return <Skeleton />;
  if (error || !data) return null; // Fail silently — don't break the page

  const monthLabels = buildMonthLabels(data.weeks);

  // Cell size — 10px on desktop, 8px on mobile (handled via CSS var)
  const CELL = 10;
  const GAP  = 2;

  return (
    <div className="mt-16 sm:mt-24">

      {/* ── Section header ──────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 mb-6 sm:mb-8">
        <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/90">
          GITHUB
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent" />
        <a
          href="https://github.com/ahkhan-nafrok"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[9px] font-mono text-gray-700 tracking-widest hover:text-gray-400 transition-colors duration-300"
        >
          ahkhan-nafrok ↗
        </a>
      </div>

      {/* ── Contribution graph card ──────────────────────────────────────── */}
      <div className="relative bg-black/85 border border-white/10 p-5 sm:p-7 mb-px group hover:border-white/20 transition-colors duration-500">
        {/* Corner brackets — matching About section motif */}
        <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-white/30" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-white/30" />

        {/* Header row */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-[9px] font-mono text-gray-600 tracking-[0.3em]">
            CONTRIBUTION ACTIVITY
          </p>
          <p className="text-[9px] font-mono text-gray-700 tracking-widest">
            {data.totalContributions.toLocaleString()} CONTRIBUTIONS THIS YEAR
          </p>
        </div>

        {/* Scrollable graph wrapper — enables mobile horizontal scroll */}
        <div className="overflow-x-auto overflow-y-hidden">
          <div style={{ minWidth: `${data.weeks.length * (CELL + GAP)}px` }}>

            {/* Month labels */}
            <div
              className="flex mb-1"
              style={{ gap: `${GAP}px` }}
            >
              {data.weeks.map((_, wIdx) => {
                const label = monthLabels.find(l => l.colIndex === wIdx);
                return (
                  <div
                    key={wIdx}
                    style={{ width: `${CELL}px`, flexShrink: 0 }}
                  >
                    {label && (
                      <span className="text-[7px] font-mono text-gray-700 whitespace-nowrap">
                        {label.text}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Contribution grid */}
            <div className="flex" style={{ gap: `${GAP}px` }}>
              {data.weeks.map((week, wIdx) => (
                <div
                  key={wIdx}
                  className="flex flex-col"
                  style={{ gap: `${GAP}px` }}
                >
                  {week.contributionDays.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      title={`${day.date} · ${day.contributionCount} contribution${day.contributionCount !== 1 ? 's' : ''}`}
                      style={{
                        width:        `${CELL}px`,
                        height:       `${CELL}px`,
                        background:   getIntensity(day.contributionCount),
                        borderRadius: '1.5px',
                        flexShrink:   0,
                        cursor:       day.contributionCount > 0 ? 'default' : 'default',
                        transition:   'background 0.2s ease',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-1.5 mt-3">
              <span className="text-[7px] font-mono text-gray-700 tracking-wider">LESS</span>
              {([0, 2, 5, 9, 12] as const).map(val => (
                <div
                  key={val}
                  style={{
                    width:        '8px',
                    height:       '8px',
                    background:   getIntensity(val),
                    borderRadius: '1px',
                  }}
                />
              ))}
              <span className="text-[7px] font-mono text-gray-700 tracking-wider">MORE</span>
            </div>

          </div>
        </div>
      </div>

      {/* ── Stat cards ───────────────────────────────────────────────────── */}
      {/* gap-px with bg-white/[0.08] creates the 1px divider line between cards */}
      <div className="grid grid-cols-2 gap-px bg-white/[0.08]">

        {/* Current Repos — hardcoded */}
        <div className="bg-black/85 px-5 sm:px-7 py-5 sm:py-6 flex flex-col group hover:bg-black/70 transition-colors duration-300">
          <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-[0.25em] mb-2 group-hover:text-gray-500 transition-colors duration-300">
            CURRENT CORE REPOS
          </span>
          <span
            className="font-extralight text-white/90 leading-none"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '-0.02em' }}
          >
            22+
          </span>
        </div>

        {/* Total Contributions */}
        <div className="bg-black/85 px-5 sm:px-7 py-5 sm:py-6 flex flex-col group hover:bg-black/70 transition-colors duration-300">
          <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-[0.25em] mb-2 group-hover:text-gray-500 transition-colors duration-300">
            CONTRIBUTIONS · {new Date().getFullYear()}
          </span>
          <div className="flex items-baseline gap-1.5">
            <span
              className="font-extralight text-white/90 leading-none"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '-0.02em' }}
            >
              {data.totalContributions.toLocaleString()}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GitHubActivity;
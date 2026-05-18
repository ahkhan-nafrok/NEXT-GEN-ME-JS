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
const MONTH_LABELS = [
  'Jan','Feb','Mar','Apr','May','Jun',
  'Jul','Aug','Sep','Oct','Nov','Dec',
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getIntensity(count: number): string {
  if (count === 0) return 'rgba(22,  101, 52,  0.25)';
  if (count <= 2)  return 'rgba(34,  197, 94,  0.35)';
  if (count <= 5)  return 'rgba(34,  197, 94,  0.58)';
  if (count <= 9)  return 'rgba(74,  222, 128, 0.80)';
  return               'rgba(134, 239, 172, 0.97)';
}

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

// ─── Skeleton ─────────────────────────────────────────────────────────────────
const Skeleton = () => (
  <div className="mt-12 sm:mt-16">
    {/* Header */}
    <div className="flex items-center gap-3 mb-6">
      <span className="text-[9px] font-mono text-white/20 tracking-[0.3em] border border-white/10 px-2 py-1">
        GITHUB
      </span>
      <div className="h-px flex-1 bg-white/[0.08]" />
    </div>
    {/* Card skeleton */}
    <div className="border-t border-b border-white/[0.07] py-8 animate-pulse">
      <div className="h-2 w-36 bg-white/[0.05] rounded mb-5" />
      <div className="h-20 bg-white/[0.03] rounded" />
    </div>
    {/* Stat skeleton */}
    <div className="grid grid-cols-2 divide-x divide-white/[0.07] border-b border-white/[0.07] animate-pulse">
      {[0, 1].map(i => (
        <div key={i} className="py-6 px-4 sm:px-6">
          <div className="h-2 w-24 bg-white/[0.05] rounded mb-3" />
          <div className="h-8 w-14 bg-white/[0.05] rounded" />
        </div>
      ))}
    </div>
  </div>
);

// ─── Main ─────────────────────────────────────────────────────────────────────
const GitHubActivity = () => {
  const [data,    setData]    = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(false);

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

  if (loading)       return <Skeleton />;
  if (error || !data) return null;

  const monthLabels = buildMonthLabels(data.weeks);
  const CELL = 10;
  const GAP  = 2;

  return (
    <div className="mt-12 sm:mt-16">

      {/* ── Section label row ──────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[9px] font-mono text-white/20 tracking-[0.3em] border border-white/10 px-2 py-1 shrink-0">
          GITHUB
        </span>
        <div className="h-px flex-1 bg-white/[0.08]" />
        <a
          href="https://github.com/ahkhan-nafrok"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[8px] font-mono text-white/20 tracking-[0.2em] hover:text-white/50 transition-colors duration-300 shrink-0"
        >
          ahkhan-nafrok ↗
        </a>
      </div>

      {/* ── Contribution graph ─────────────────────────────────────────────── */}
      <div className="border-t border-white/[0.07] py-8">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <p className="text-[9px] font-mono text-white/20 tracking-[0.3em]">
            CONTRIBUTION ACTIVITY
          </p>
          <p className="text-[8px] font-mono text-white/15 tracking-[0.2em]">
            {data.totalContributions.toLocaleString()} CONTRIBUTIONS · {new Date().getFullYear()}
          </p>
        </div>

        {/* Scrollable graph */}
        <div className="overflow-x-auto overflow-y-hidden -mx-1 px-1">
          <div style={{ minWidth: `${data.weeks.length * (CELL + GAP)}px` }}>

            {/* Month labels */}
            <div className="flex mb-1" style={{ gap: `${GAP}px` }}>
              {data.weeks.map((_, wIdx) => {
                const label = monthLabels.find(l => l.colIndex === wIdx);
                return (
                  <div key={wIdx} style={{ width: `${CELL}px`, flexShrink: 0 }}>
                    {label && (
                      <span className="text-[7px] font-mono text-white/20 whitespace-nowrap">
                        {label.text}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Grid */}
            <div className="flex" style={{ gap: `${GAP}px` }}>
              {data.weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col" style={{ gap: `${GAP}px` }}>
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
                        transition:   'background 0.2s ease',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-1.5 mt-3">
              <span className="text-[7px] font-mono text-white/15 tracking-wider">LESS</span>
              {([0, 2, 5, 9, 12] as const).map(val => (
                <div
                  key={val}
                  style={{
                    width: '8px', height: '8px',
                    background: getIntensity(val),
                    borderRadius: '1px',
                  }}
                />
              ))}
              <span className="text-[7px] font-mono text-white/15 tracking-wider">MORE</span>
            </div>

          </div>
        </div>
      </div>

      {/* ── Stats ──────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 divide-x divide-white/[0.07] border-t border-b border-white/[0.07]">

        <div className="py-6 px-4 sm:px-6 flex flex-col">
          <span className="text-[8px] sm:text-[9px] font-mono text-white/20 tracking-[0.25em] mb-2">
            CORE REPOS
          </span>
          <span
            className="font-extralight text-white/85 leading-none tabular-nums"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', letterSpacing: '-0.02em' }}
          >
            22+
          </span>
        </div>

        <div className="py-6 px-4 sm:px-6 flex flex-col">
          <span className="text-[8px] sm:text-[9px] font-mono text-white/20 tracking-[0.25em] mb-2">
            CONTRIBUTIONS · {new Date().getFullYear()}
          </span>
          <span
            className="font-extralight text-white/85 leading-none tabular-nums"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', letterSpacing: '-0.02em' }}
          >
            {data.totalContributions.toLocaleString()}
          </span>
        </div>

      </div>

    </div>
  );
};

export default GitHubActivity;
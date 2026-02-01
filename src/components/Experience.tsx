'use client'
import React, { useState } from 'react';
import { experiences } from '@/data/portfolio';

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Individual color schemes for each experience card
  const colorSchemes = [
    { 
      name: 'violet',
      node: 'border-violet-400 bg-violet-400/50 shadow-[0_0_20px_rgba(167,139,250,0.6)]',
      nodeDefault: 'border-violet-400/30',
      nodeGlow: 'bg-violet-400/30',
      border: 'border-violet-400/30 bg-violet-950/10',
      borderDefault: 'border-white/10',
      accent: 'border-violet-400/60',
      line: 'bg-violet-400/50',
      text: 'text-violet-400',
      textLight: 'text-violet-400/70',
      badge: 'border-violet-400/50 bg-violet-950/30',
      divider: 'from-violet-400/50',
      glow: 'from-violet-400/5',
      bullet: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.6)]',
      bulletHover: 'group-hover/item:bg-violet-400',
      scan: 'from-violet-400/10'
    },
    { 
      name: 'emerald',
      node: 'border-emerald-400 bg-emerald-400/50 shadow-[0_0_20px_rgba(52,211,153,0.6)]',
      nodeDefault: 'border-emerald-400/30',
      nodeGlow: 'bg-emerald-400/30',
      border: 'border-emerald-400/30 bg-emerald-950/10',
      borderDefault: 'border-white/10',
      accent: 'border-emerald-400/60',
      line: 'bg-emerald-400/50',
      text: 'text-emerald-400',
      textLight: 'text-emerald-400/70',
      badge: 'border-emerald-400/50 bg-emerald-950/30',
      divider: 'from-emerald-400/50',
      glow: 'from-emerald-400/5',
      bullet: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]',
      bulletHover: 'group-hover/item:bg-emerald-400',
      scan: 'from-emerald-400/10'
    },
    { 
      name: 'cyan',
      node: 'border-cyan-400 bg-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.6)]',
      nodeDefault: 'border-cyan-400/30',
      nodeGlow: 'bg-cyan-400/30',
      border: 'border-cyan-400/30 bg-cyan-950/10',
      borderDefault: 'border-white/10',
      accent: 'border-cyan-400/60',
      line: 'bg-cyan-400/50',
      text: 'text-cyan-400',
      textLight: 'text-cyan-400/70',
      badge: 'border-cyan-400/50 bg-cyan-950/30',
      divider: 'from-cyan-400/50',
      glow: 'from-cyan-400/5',
      bullet: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]',
      bulletHover: 'group-hover/item:bg-cyan-400',
      scan: 'from-cyan-400/10'
    },
    { 
      name: 'blue',
      node: 'border-blue-400 bg-blue-400/50 shadow-[0_0_20px_rgba(96,165,250,0.6)]',
      nodeDefault: 'border-blue-400/30',
      nodeGlow: 'bg-blue-400/30',
      border: 'border-blue-400/30 bg-blue-950/10',
      borderDefault: 'border-white/10',
      accent: 'border-blue-400/60',
      line: 'bg-blue-400/50',
      text: 'text-blue-400',
      textLight: 'text-blue-400/70',
      badge: 'border-blue-400/50 bg-blue-950/30',
      divider: 'from-blue-400/50',
      glow: 'from-blue-400/5',
      bullet: 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]',
      bulletHover: 'group-hover/item:bg-blue-400',
      scan: 'from-blue-400/10'
    },
    { 
      name: 'orange',
      node: 'border-orange-400 bg-orange-400/50 shadow-[0_0_20px_rgba(251,146,60,0.6)]',
      nodeDefault: 'border-orange-400/30',
      nodeGlow: 'bg-orange-400/30',
      border: 'border-orange-400/30 bg-orange-950/10',
      borderDefault: 'border-white/10',
      accent: 'border-orange-400/60',
      line: 'bg-orange-400/50',
      text: 'text-orange-400',
      textLight: 'text-orange-400/70',
      badge: 'border-orange-400/50 bg-orange-950/30',
      divider: 'from-orange-400/50',
      glow: 'from-orange-400/5',
      bullet: 'bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.6)]',
      bulletHover: 'group-hover/item:bg-orange-400',
      scan: 'from-orange-400/10'
    }
  ];

  return (
    <section id="experience" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black">

      {/* ── MESH GRADIENT BACKGROUND ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 10% 20%,  rgba(139, 92, 246, 0.25) 0%, transparent 70%),
            radial-gradient(ellipse 60% 40% at 85% 15%,  rgba(34, 211, 238, 0.18) 0%, transparent 70%),
            radial-gradient(ellipse 70% 50% at 75% 70%,  rgba(139, 92, 246, 0.2)  0%, transparent 70%),
            radial-gradient(ellipse 50% 45% at 20% 75%,  rgba(52, 211, 153, 0.2)  0%, transparent 70%),
            radial-gradient(ellipse 40% 35% at 50% 45%,  rgba(34, 211, 238, 0.12) 0%, transparent 70%),
            radial-gradient(ellipse 55% 40% at 90% 45%,  rgba(52, 211, 153, 0.15) 0%, transparent 70%)
          `
        }}
      />

      {/* Dark vignette – keeps edges black so it doesn't bleed into adjacent sections */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)'
        }}
      />

      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.06 }}>
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Floating Holographic Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"
            style={{
              top: `${30 + i * 40}%`,
              animation: `slideRight ${6 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 2}s`
            }}
          />
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-16 sm:mb-24">
          {/* System Status */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <div className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-[0.3em]">
              EXPERIENCE_LOG.SYS
            </div>
          </div>

          {/* Title */}
          <div className="flex items-center gap-4 sm:gap-6 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-cyan-400/70 border border-cyan-400/30 px-2 py-1">
                002
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[0.2em] text-white/90">
              EXPERIENCE
            </h2>
          </div>
          
          {/* Divider */}
          <div className="relative h-px w-full bg-gradient-to-r from-cyan-500/50 via-white/20 to-transparent" />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Main Timeline Line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-white/20 to-transparent" />

          {/* Experience Items */}
          <div className="space-y-12 sm:space-y-16 lg:space-y-20">
            {experiences.map((exp, idx) => {
              const isActive = activeIndex === idx;
              const isLast = idx === experiences.length - 1;
              const colors = colorSchemes[idx % colorSchemes.length];
              
              return (
                <div 
                  key={idx}
                  className="relative pl-12 sm:pl-20 lg:pl-24"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 sm:left-8 top-6 sm:top-8">
                    <div className={`relative transition-all duration-500 ${isActive ? 'scale-125' : 'scale-100'}`}>
                      {/* Outer Glow Ring */}
                      <div className={`absolute inset-0 rounded-full transition-all duration-500 ${
                        isActive 
                          ? `${colors.nodeGlow} blur-md scale-150` 
                          : 'bg-white/10 blur-sm scale-100'
                      }`} />
                      
                      {/* Main Node */}
                      <div className={`relative w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 transition-all duration-500 ${
                        isActive 
                          ? colors.node
                          : `${colors.nodeDefault} bg-black`
                      }`}>
                        {/* Inner Pulse */}
                        {isActive && (
                          <div className={`absolute inset-0 rounded-full ${colors.text} animate-ping opacity-75`} />
                        )}
                      </div>
                      
                      {/* Connecting Line to Card */}
                      <div className={`absolute left-full top-1/2 -translate-y-1/2 h-px transition-all duration-500 ${
                        isActive ? `w-6 sm:w-8 ${colors.line}` : 'w-4 sm:w-6 bg-white/20'
                      }`} />
                    </div>
                  </div>

                  {/* Date Badge */}
                  <div className="absolute left-12 sm:left-20 lg:left-24 -top-6 sm:-top-8">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 border backdrop-blur-sm transition-all duration-500 ${
                      isActive 
                        ? `${colors.badge}` 
                        : 'border-white/20 bg-black/50'
                    }`}>
                      <div className={`h-1 w-1 rounded-full ${isActive ? colors.text : 'bg-white/40'}`} />
                      <span className={`text-[9px] sm:text-[10px] font-mono tracking-wider transition-colors ${
                        isActive ? colors.text : 'text-gray-500'
                      }`}>
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`group relative backdrop-blur-xl border transition-all duration-500 ${
                    isActive 
                      ? colors.border
                      : `${colors.borderDefault} bg-black/40`
                  }`}>
                    {/* Corner Accents */}
                    <div className={`absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 transition-all duration-500 ${
                      isActive ? colors.accent : 'border-white/10'
                    }`} />
                    <div className={`absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 transition-all duration-500 ${
                      isActive ? colors.accent : 'border-white/10'
                    }`} />

                    {/* Holographic Scan Effect */}
                    {isActive && (
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div 
                          className={`absolute inset-x-0 h-20 bg-gradient-to-b ${colors.scan} to-transparent`}
                          style={{
                            animation: 'scan 3s ease-in-out infinite'
                          }}
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="relative z-10 p-6 sm:p-8 lg:p-10">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4 mb-4 sm:mb-6">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-light tracking-wide text-white/95 mb-2">
                            {exp.title}
                          </h3>
                          <p className={`text-xs sm:text-sm font-light tracking-wider ${
                            isActive ? colors.textLight : 'text-gray-400'
                          } transition-colors`}>
                            {exp.role}
                          </p>
                        </div>
                        
                        {/* Index Number */}
                        <div className={`flex-shrink-0 text-[10px] font-mono tracking-wider border px-2 py-1 backdrop-blur-sm transition-all ${
                          isActive 
                            ? `${colors.badge} ${colors.text}` 
                            : 'border-white/20 text-gray-600 bg-black/50'
                        }`}>
                          [{String(idx + 1).padStart(2, '0')}]
                        </div>
                      </div>

                      {/* Divider */}
                      <div className={`h-px mb-4 sm:mb-6 transition-all duration-500 ${
                        isActive 
                          ? `bg-gradient-to-r ${colors.divider} to-transparent` 
                          : 'bg-gradient-to-r from-white/20 to-transparent'
                      }`} />

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light tracking-wide mb-6">
                        {exp.description}
                      </p>

                      {/* Achievements Grid */}
                      <div className="space-y-3">
                        <div className="text-[10px] font-mono text-gray-600 tracking-widest mb-3">
                          KEY_ACHIEVEMENTS:
                        </div>
                        {exp.achievements.map((achievement, i) => (
                          <div 
                            key={i} 
                            className="group/item flex items-start gap-3 transition-all duration-300"
                          >
                            {/* Bullet */}
                            <div className="flex-shrink-0 mt-1">
                              <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                                isActive 
                                  ? colors.bullet
                                  : `bg-white/40 ${colors.bulletHover}`
                              }`} />
                            </div>
                            
                            {/* Text */}
                            <span className={`text-[11px] sm:text-xs leading-relaxed font-light tracking-wide transition-colors ${
                              isActive 
                                ? 'text-gray-300' 
                                : 'text-gray-500 group-hover/item:text-gray-400'
                            }`}>
                              {achievement}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Glow Effect on Hover */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${colors.glow} via-transparent to-transparent`} />
                  </div>

                  {/* "PRESENT" Badge for Ongoing */}
                  {isLast && exp.period.includes('Present') && (
                    <div className="absolute left-0 sm:left-4 -bottom-8">
                      <div className={`flex items-center gap-2 px-3 py-1 border backdrop-blur-sm ${
                        isActive ? colors.badge : 'border-cyan-400/30 bg-cyan-950/20'
                      }`}>
                        <div className={`h-1.5 w-1.5 rounded-full animate-pulse ${
                          isActive ? colors.text : 'bg-cyan-400'
                        }`} />
                        <span className={`text-[9px] font-mono tracking-wider ${
                          isActive ? colors.text : 'text-cyan-400'
                        }`}>
                          ONGOING
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Timeline End Marker */}
          <div className="relative pl-12 sm:pl-20 lg:pl-24 mt-12 sm:mt-16">
            <div className="absolute left-4 sm:left-8 top-0">
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-white/20 bg-black">
                <div className="absolute inset-0 rounded-full bg-white/10 blur-sm" />
              </div>
            </div>
            <div className="text-[9px] font-mono text-gray-700 tracking-widest">
              END_OF_LOG
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 sm:mt-20 flex items-center justify-center gap-4 opacity-50">
          <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-white/20" />
          <div className="text-[8px] sm:text-[9px] font-mono text-gray-700 tracking-widest">
            SYSTEM_STATUS: COMPLETE
          </div>
          <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-white/20" />
        </div>
      </div>

      <style jsx>{`
        @keyframes slideRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes scan {
          0%, 100% { top: -20%; opacity: 0; }
          50% { top: 50%; opacity: 1; }
          100% { top: 120%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Experience;
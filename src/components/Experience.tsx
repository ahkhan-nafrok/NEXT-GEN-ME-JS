'use client'
import React, { useState } from 'react';
import { experiences } from '@/data/portfolio';

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const experienceStyles = [
    { 
      borderColor: 'border-violet-600', 
      gradient: 'from-violet-900/20 via-violet-950/10 to-transparent',
      hoverGradient: 'from-violet-900/30 via-violet-950/15 to-transparent'
    },
    { 
      borderColor: 'border-emerald-600', 
      gradient: 'from-emerald-900/20 via-emerald-950/10 to-transparent',
      hoverGradient: 'from-emerald-900/30 via-emerald-950/15 to-transparent'
    },
    { 
      borderColor: 'border-cyan-600', 
      gradient: 'from-cyan-900/20 via-cyan-950/10 to-transparent',
      hoverGradient: 'from-cyan-900/30 via-cyan-950/15 to-transparent'
    },
    { 
      borderColor: 'border-blue-600', 
      gradient: 'from-blue-900/20 via-blue-950/10 to-transparent',
      hoverGradient: 'from-blue-900/30 via-blue-950/15 to-transparent'
    },
    { 
      borderColor: 'border-orange-600', 
      gradient: 'from-orange-900/20 via-orange-950/10 to-transparent',
      hoverGradient: 'from-orange-900/30 via-orange-950/15 to-transparent'
    }
  ];

  return (
    <section id="experience" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black">
      {/* Holographic Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
            style={{
              top: `${20 + i * 30}%`,
              animation: `slideRight ${4 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          {/* Data Stream */}
          <div className="mb-4 space-y-1">
            <div className="text-[8px] sm:text-[9px] font-mono text-gray-600 tracking-widest opacity-50">
              LOADING EXPERIENCE DATA...
            </div>
            <div className="text-[8px] sm:text-[9px] font-mono text-gray-700 tracking-widest opacity-50">
              ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%
            </div>
          </div>

          {/* Title with Holographic Lines - Fully Responsive */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
            <div className="flex items-center gap-3">
              <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/80 backdrop-blur-sm whitespace-nowrap">
                002
              </span>
              <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-white/50 to-transparent" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight tracking-[0.15em] break-words">
              EXPERIENCE
            </h2>
          </div>
          
          {/* Holographic Divider */}
          <div className="relative h-px w-full">
            <div className="absolute inset-0 bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
          </div>
        </div>

        {/* Subtitle */}
        <div className="mb-12 sm:mb-16 text-center">
          <p className="text-xs sm:text-sm font-light text-gray-500 tracking-[0.2em]">
            Professional Experience in AI & Robotics
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10 lg:space-y-12">
          {experiences.map((exp, idx) => {
            const style = experienceStyles[idx];
            const isActive = activeIndex === idx;
            
            return (
              <div 
                key={idx} 
                className="relative pl-6 sm:pl-8 lg:pl-10 group"
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Vertical Timeline Border */}
                <div className={`absolute left-0 top-0 bottom-0 w-0.5 ${style.borderColor}`} />
                
                {/* Content Card with Colored Gradient Background */}
                <div className={`relative backdrop-blur-xl bg-gradient-to-br ${isActive ? style.hoverGradient : style.gradient} border ${style.borderColor} border-opacity-30 hover:border-opacity-50 transition-all duration-500 overflow-hidden rounded-lg`}>
                  {/* Corner Brackets */}
                  <div className={`absolute -top-1 -left-1 w-4 h-4 sm:w-6 sm:h-6 border-l-2 border-t-2 ${style.borderColor} opacity-40 group-hover:opacity-70 transition-all`} />
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 sm:w-6 sm:h-6 border-r-2 border-b-2 ${style.borderColor} opacity-40 group-hover:opacity-70 transition-all`} />
                  
                  {/* Subtle Glossy Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                  
                  {/* Scan Line Effect on Hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.02) 2px, rgba(255, 255, 255, 0.02) 4px)',
                    }}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10 p-4 sm:p-6 lg:p-8">
                    {/* Header Section */}
                    <div className="flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-5">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
                        <h3 className="text-base sm:text-lg lg:text-xl font-light tracking-wide text-white/95 break-words pr-8 sm:pr-0">
                          {exp.title}
                        </h3>
                        
                        {/* Index Number */}
                        <span className="text-[10px] font-mono text-gray-700 tracking-wider border border-white/10 px-2 py-1 bg-black/50 backdrop-blur-sm self-start whitespace-nowrap">
                          [{String(idx + 1).padStart(2, '0')}]
                        </span>
                      </div>
                      
                      <div>
                        <p className="text-[10px] sm:text-xs font-mono tracking-widest text-gray-500 mb-2 sm:mb-3">
                          {exp.period}
                        </p>
                        <div className="relative inline-block">
                          <p className="text-xs sm:text-sm font-light tracking-wider text-gray-400">
                            {exp.role}
                          </p>
                          <div className="absolute -bottom-1 left-0 h-px w-12 bg-gradient-to-r from-white/30 to-transparent" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light tracking-wide mb-4 sm:mb-5 lg:mb-6">
                      {exp.description}
                    </p>
                    
                    {/* Achievements */}
                    <div className="space-y-2 sm:space-y-2.5 lg:space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 group/achievement">
                          <span className="text-orange-500 text-[10px] mt-0.5 flex-shrink-0 transition-all duration-300 group-hover/achievement:scale-125">●</span>
                          <span className="text-[10px] sm:text-xs text-gray-500 leading-relaxed font-light tracking-wide group-hover/achievement:text-gray-400 transition-colors break-words">
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Data Stream */}
        <div className="mt-12 sm:mt-16 lg:mt-20 flex items-center justify-center gap-4">
          <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-white/20" />
          <div className="text-[8px] sm:text-[9px] font-mono text-gray-700 tracking-widest whitespace-nowrap">
            END OF EXPERIENCE DATA
          </div>
          <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-white/20" />
        </div>
      </div>

      <style jsx>{`
        @keyframes slideRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default Experience;
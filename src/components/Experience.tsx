'use client'
import React from 'react';
import { experiences } from '@/data/portfolio';

const Experience = () => {
  return (
    <section id="experience" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-20">
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider">002</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
              EXPERIENCE
            </h2>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        <div className="space-y-px bg-white/5">
          {experiences.map((exp, idx) => (
            <div key={idx} className="group bg-black p-6 sm:p-10 border border-white/5 hover:border-white/20 hover:bg-white/[0.02] transition-all duration-500 relative">
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-[10px] sm:text-xs font-mono text-white/20 group-hover:text-white/40 transition-colors">
                [{String(idx + 1).padStart(2, '0')}]
              </div>
              <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-4 sm:mb-6 gap-3 sm:gap-4">
                <div>
                  <h3 className="text-base sm:text-xl font-light tracking-wider mb-2 text-white/90">
                    {exp.title}
                  </h3>
                  <p className="text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-600">{exp.period}</p>
                </div>
                <span className="text-[10px] sm:text-xs font-light text-gray-500 tracking-wider">{exp.role}</span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-500 mb-4 sm:mb-6 font-light leading-relaxed">{exp.description}</p>
              <div className="space-y-2 sm:space-y-3">
                {exp.achievements.map((achievement, i) => (
                  <div key={i} className="flex items-start gap-3 sm:gap-4 group/item">
                    <span className="text-white/20 mt-1 group-hover/item:text-white/40 transition-colors text-xs">▸</span>
                    <span className="text-[10px] sm:text-xs text-gray-600 font-light leading-relaxed group-hover/item:text-gray-500 transition-colors">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
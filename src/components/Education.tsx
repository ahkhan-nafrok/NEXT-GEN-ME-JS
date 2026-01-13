'use client'
import React from 'react';
import { education } from '@/data/portfolio';

const Education = () => {
  return (
    <section id="education" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-20">
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider">003</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
              EDUCATION
            </h2>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-white/5">
          {education.map((edu, idx) => (
            <div key={idx} className="group bg-black p-6 sm:p-10 border border-white/5 hover:border-white/20 hover:bg-white/[0.02] transition-all duration-500 relative">
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-3xl sm:text-4xl font-extralight text-white/5 group-hover:text-white/10 transition-colors">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h3 className="text-xs sm:text-sm font-light tracking-wider mb-2 text-white/90">{edu.institution}</h3>
              <p className="text-[10px] sm:text-xs text-gray-500 mb-3 sm:mb-4 font-light">{edu.degree}</p>
              <p className="text-[9px] sm:text-[10px] text-gray-700 font-light leading-relaxed">
                <span className="text-gray-600">Focus:</span> {edu.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
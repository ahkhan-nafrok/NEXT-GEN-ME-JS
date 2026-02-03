'use client'
import React from 'react';
import { education } from '@/data/portfolio';

const Education = () => {
  // Icon components for each institution
  const GoogleIcon = () => (
    <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-white/20 transition-all duration-500">
      <span className="text-xl sm:text-2xl font-semibold text-white/90">G</span>
    </div>
  );

  const CourseraIcon = () => (
    <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-white/20 transition-all duration-500">
      <span className="text-xl sm:text-2xl font-semibold text-white/90">C</span>
    </div>
  );

  const CMRIcon = () => (
    <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-white/20 transition-all duration-500">
      <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5"
        className="w-6 h-6 sm:w-7 sm:h-7 text-white/90"
      >
        {/* Simplified swan/bird shape */}
        <path d="M12 3C10.5 3 9 4 8 5.5C7 7 6.5 9 6.5 11C6.5 13 7 15 8.5 16.5C10 18 12 19 14 19C16 19 18 18 19.5 16.5C21 15 21.5 13 21.5 11C21.5 9 21 7 20 5.5C19 4 17.5 3 16 3" />
        <circle cx="15" cy="8" r="1" fill="currentColor" />
        <path d="M6 11C4.5 10.5 3 10 2 9.5" strokeLinecap="round" />
      </svg>
    </div>
  );

  // Function to get the appropriate icon based on institution name
  const getIcon = (institution: string) => {
    if (institution.toLowerCase().includes('google')) return <GoogleIcon />;
    if (institution.toLowerCase().includes('coursera')) return <CourseraIcon />;
    if (institution.toLowerCase().includes('cmr')) return <CMRIcon />;
    // Default icon for any other institution
    return (
      <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-white/20 transition-all duration-500">
        <span className="text-xl sm:text-2xl font-semibold text-white/90">
          {institution.charAt(0)}
        </span>
      </div>
    );
  };

  return (
    <section id="education" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12 sm:mb-20">
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider">003</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
              EDUCATION
            </h2>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        {/* Education Grid */}
        <div className="grid sm:grid-cols-2 gap-px bg-white/5">
          {education.map((edu, idx) => (
            <div 
              key={idx} 
              className="group bg-black p-6 sm:p-8 border border-white/5 hover:border-white/20 hover:bg-white/[0.02] transition-all duration-500 relative"
            >
              {/* Number Badge */}
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-3xl sm:text-4xl font-extralight text-white/5 group-hover:text-white/10 transition-colors">
                {String(idx + 1).padStart(2, '0')}
              </div>

              {/* Content with Icon */}
              <div className="flex gap-4 sm:gap-5">
                {/* Icon */}
                <div className="flex-shrink-0">
                  {getIcon(edu.institution)}
                </div>

                {/* Text Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-base font-light tracking-wide mb-1.5 sm:mb-2 text-white/90 leading-snug">
                    {edu.institution}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-gray-400 mb-3 sm:mb-4 font-light leading-relaxed">
                    {edu.degree}
                  </p>
                  <div className="text-[9px] sm:text-[10px] text-gray-600 font-light leading-relaxed">
                    <span className="text-gray-500">Focus:</span> {edu.focus}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
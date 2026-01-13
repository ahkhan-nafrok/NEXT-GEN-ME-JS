'use client'
import React from 'react';
import { projects } from '@/data/portfolio';

const Projects = () => {
  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-20">
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider">004</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
              PROJECTS
            </h2>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-white/5">
          {projects.map((project, idx) => (
            <div key={idx} className="group bg-black p-6 sm:p-10 border border-white/5 hover:border-white/20 hover:bg-white/[0.02] transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-4xl sm:text-5xl opacity-5 group-hover:opacity-10 transition-opacity">
                {project.icon}
              </div>
              <div className="mb-6 sm:mb-8 relative z-10">
                <h3 className="text-base sm:text-xl font-light tracking-wider mb-2 text-white/90">{project.title}</h3>
                <p className="text-[9px] sm:text-[10px] font-light tracking-widest text-gray-600">{project.subtitle}</p>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-500 mb-4 sm:mb-6 font-light leading-relaxed">{project.description}</p>
              <div className="space-y-1.5 sm:space-y-2 mb-6 sm:mb-8">
                {project.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-center gap-2 sm:gap-3">
                    <span className="text-white/20 text-xs">▸</span>
                    <span className="text-[9px] sm:text-[10px] text-gray-600 font-light tracking-wide">{highlight}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[8px] sm:text-[9px] font-light tracking-wider text-gray-700 border-b border-white/10 pb-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
'use client'
import React, { useState } from 'react';

const projects = [
  {
    title: "NAFROK",
    subtitle: "Professional Web Design Agency",
    description: "Full-service web design agency delivering 30+ custom websites with fixed pricing (₹15K-45K) and fast turnaround across multiple industries.",
    highlights: ["30+ Projects", "Fixed Pricing", "1-3 Week Delivery", "125% Conversion Boost", "SEO Optimized", "Money-back Guarantee"],
    tags: ["nafrok.com", "Web Design", "E-commerce", "SEO", "Agency"],
    icon: "🌐",
    year: "2024"
  },
  {
    title: "Retail Joints",
    subtitle: "Call Center Infrastructure",
    description: "Designed and deployed complete 20+ computer call center system with focus on cost efficiency and performance optimization.",
    highlights: ["20+ PC Systems", "Cost-Performance Optimization", "Network Configuration", "System Security"],
    tags: ["Hardware", "Systems", "Infrastructure", "Optimization"],
    icon: "💻",
    year: "2024"
  },
  {
    title: "AIxRescue",
    subtitle: "Intelligent Disaster Response",
    description: "Next-generation autonomous disaster management platform integrating aerial drones and ground robots for real-time rescue operations.",
    highlights: ["Autonomous Drones", "Real-time Mapping", "AI Victim Detection", "Resource Management"],
    tags: ["Drones", "AI", "Emergency", "Autonomous"],
    icon: "🚁",
    year: "2025"
  },
  {
    title: "AIxDrone",
    subtitle: "Autonomous Flight System",
    description: "Advanced autonomous flight system with AI navigation, obstacle avoidance, and multi-sensor fusion technology.",
    highlights: ["AI Navigation", "Sensor Fusion (LiDAR, GPS, IMU)", "Object Detection", "Swarm Intelligence"],
    tags: ["Autonomous", "Vision", "Sensors", "AI"],
    icon: "🤖",
    year: "2025"
  },
  {
    title: "ROI in LLMs",
    subtitle: "Research Paper",
    description: "Comprehensive research analyzing Return on Investment of Large Language Models, evaluating economic sustainability and deployment challenges.",
    highlights: ["Economic Analysis", "Environmental Impact", "LLMs vs SLMs", "RAG Efficiency"],
    tags: ["Research", "LLM", "Economics", "RAG"],
    icon: "📚",
    year: "2024"
  }
];

const Projects = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black">
      {/* Minimal Grid Background */}
      <div className="absolute inset-0 opacity-[0.02]" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Minimal Header */}
        <div className="mb-20 sm:mb-32">
          <div className="flex items-baseline gap-6 mb-3">
            <span className="text-xs font-mono text-white/30 tracking-[0.3em]">004</span>
            <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extralight tracking-tight text-white">
              PROJECTS
            </h2>
          </div>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 auto-rows-[minmax(300px,auto)]">
          {projects.map((project, idx) => {
            const isExpanded = expandedCard === idx;
            
            // Define grid layout patterns for visual interest
            const gridPatterns = [
              'col-span-12 lg:col-span-7 row-span-2', // Large featured
              'col-span-12 lg:col-span-5',             // Medium
              'col-span-12 lg:col-span-5',             // Medium
              'col-span-12 lg:col-span-7',             // Large
              'col-span-12 lg:col-span-12',            // Full width
            ];
            
            return (
              <div 
                key={idx}
                className={`group relative ${gridPatterns[idx]} transition-all duration-700 cursor-pointer`}
                onClick={() => setExpandedCard(isExpanded ? null : idx)}
              >
                {/* Card Container */}
                <div className={`relative h-full bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 
                  hover:border-white/30 transition-all duration-700 overflow-hidden ${
                  isExpanded ? 'shadow-[0_0_50px_rgba(255,255,255,0.1)]' : ''
                }`}>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Scan Line Effect */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent 
                      translate-y-[-100%] group-hover:translate-y-[1000%] transition-transform duration-[3000ms] ease-linear" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col p-8 sm:p-10 lg:p-12">
                    {/* Top Section */}
                    <div className="flex items-start justify-between mb-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-5xl sm:text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
                            {project.icon}
                          </span>
                          <span className="text-xs font-mono text-white/40 tracking-wider">
                            {project.year}
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-white mb-2 
                          group-hover:translate-x-1 transition-transform duration-700">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-light text-white/50 tracking-wide">
                          {project.subtitle}
                        </p>
                      </div>
                      
                      {/* Index */}
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-7xl sm:text-8xl lg:text-9xl font-extralight text-white/[0.03] 
                          group-hover:text-white/[0.08] transition-colors leading-none">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-white/60 leading-relaxed font-light mb-8 
                      group-hover:text-white/80 transition-colors duration-700">
                      {project.description}
                    </p>

                    {/* Expandable Section */}
                    <div className={`transition-all duration-700 overflow-hidden ${
                      isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="mb-6 pt-6 border-t border-white/10">
                        <div className="grid sm:grid-cols-2 gap-3 mb-6">
                          {project.highlights.map((highlight, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <div className="w-1 h-1 rounded-full bg-white/40 mt-2 flex-shrink-0" />
                              <span className="text-xs text-white/60 leading-relaxed">
                                {highlight}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Tags - Always visible */}
                    <div className="mt-auto">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <span 
                            key={i}
                            className="text-[10px] font-mono text-white/30 border border-white/10 px-3 py-1.5 
                              hover:text-white/60 hover:border-white/30 transition-all duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Expand Indicator */}
                    <div className="absolute bottom-8 right-8 sm:bottom-10 sm:right-10 lg:bottom-12 lg:right-12">
                      <div className={`w-8 h-8 border border-white/20 flex items-center justify-center 
                        transition-all duration-700 ${isExpanded ? 'rotate-180 border-white/40' : 'rotate-0'}`}>
                        <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Corner Accent */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-l border-t border-white/10 
                      group-hover:border-white/30 transition-colors duration-700" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Footer */}
        <div className="mt-20 sm:mt-32 flex items-center justify-center">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-white/10" />
            <span className="text-[10px] font-mono text-white/20 tracking-[0.3em]">
              {projects.length} PROJECTS
            </span>
            <div className="h-px w-16 bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
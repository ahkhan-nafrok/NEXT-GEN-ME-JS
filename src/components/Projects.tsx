'use client'
import React, { useState, useEffect, useMemo, useCallback } from 'react';

const projects = [
  {
    title: "NAFROK",
    subtitle: "Professional Web Design Agency",
    description: "Founded and scaled NAFROK as a full-service professional web design agency in Bangalore, delivering 30+ custom websites with fixed pricing (₹15K-45K) and 1-3 week turnaround. Serving businesses across Interior Design, Restaurants & Cafés, Marble & Granite, Chartered Accountancy, E-commerce, and more.",
    highlights: [
      "30+ Successful Projects: Delivered high-converting websites across diverse industries",
      "Transparent Fixed Pricing: No hidden costs, budget-friendly packages (₹15K-45K)",
      "Fast 1-3 Week Delivery: Quick turnaround with 100% money-back guarantee",
      "SEO-Optimized Design: All websites rank high on Google with mobile-first approach",
      "125% Conversion Boost: Strategic design increased average client conversion rates",
      "End-to-End Service: Design, development, hosting, maintenance, and ongoing support"
    ],
    tags: ["nafrok.com", "Web Design", "E-commerce", "SEO", "Agency"],
    iconType: "globe",
    year: "2024"
  },
  {
    title: "Retail Joints",
    subtitle: "Call Center Infrastructure",
    description: "Designed and deployed a complete 20+ computer call center system from scratch with focus on cost efficiency, scalability, and performance optimization.",
    highlights: [
      "Planned and assembled customized PC builds optimized for call center operations",
      "Analyzed cost-to-performance ratios to maximize ROI",
      "Configured call management software and communication systems",
      "Implemented network security protocols and system safeguards"
    ],
    tags: ["Hardware", "Systems", "Infrastructure", "Optimization"],
    iconType: "computer",
    year: "2024"
  },
  {
    title: "AIxRescue",
    subtitle: "Intelligent Disaster Response",
    description: "Next-generation autonomous disaster management platform integrating aerial drones and ground robots for real-time rescue operations.",
    highlights: [
      "Autonomous Drone Swarms for coordinated search & rescue missions",
      "Real-time Disaster Area Mapping with AI-based situation analysis",
      "AI-powered Victim Detection using thermal imaging and computer vision",
      "Centralized Resource Management Dashboard for emergency teams"
    ],
    tags: ["Drones", "AI", "Emergency", "Autonomous"],
    iconType: "drone1",
    year: "2025"
  },
  {
    title: "AIxDrone",
    subtitle: "Autonomous Flight System",
    description: "Advanced autonomous flight system with AI navigation, obstacle avoidance, and multi-sensor fusion technology.",
    highlights: [
      "AI-powered Navigation and Autonomous Path Planning algorithms",
      "Sensor Fusion from LiDAR, GPS, and IMU for Environmental Awareness",
      "Real-time Object Detection & Tracking for Flight Safety",
      "Swarm Intelligence for Multi-Drone Coordination"
    ],
    tags: ["Autonomous", "Vision", "Sensors", "AI"],
    iconType: "drone2",
    year: "2025"
  },
  {
    title: "ROI in LLMs",
    subtitle: "Research Paper",
    description: "Comprehensive research analyzing Return on Investment of Large Language Models, evaluating economic sustainability and deployment challenges.",
    highlights: [
      "Economic Viability and Cost-to-Performance Analysis of LLMs",
      "Environmental Impact and Energy Efficiency Metrics in AI",
      "Comparison of LLMs vs. Small Language Models for business use",
      "RAG (Retrieval-Augmented Generation) Efficiency in Real-world Apps"
    ],
    tags: ["Research", "LLM", "Economics", "RAG"],
    iconType: "research",
    year: "2024"
  }
];

// Memoized Icon Component - prevents re-renders
const ProjectIcon = React.memo(({ type, className }: { type: string; className?: string }) => {
  const iconClass = `${className || 'w-12 h-12 sm:w-14 sm:h-14'}`;
  
  const paths = useMemo(() => {
    switch (type) {
      case 'globe':
        return (
          <>
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </>
        );
      case 'computer':
        return (
          <>
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </>
        );
      case 'drone1':
        return (
          <>
            <circle cx="6" cy="6" r="2" />
            <circle cx="18" cy="6" r="2" />
            <circle cx="6" cy="18" r="2" />
            <circle cx="18" cy="18" r="2" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
            <line x1="8" y1="6" x2="11" y2="9" />
            <line x1="16" y1="6" x2="13" y2="9" />
            <line x1="8" y1="18" x2="11" y2="15" />
            <line x1="16" y1="18" x2="13" y2="15" />
          </>
        );
      case 'drone2':
        return (
          <>
            <path d="M12 3L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-4z" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 9v6" />
            <path d="M9 12h6" />
          </>
        );
      case 'research':
        return (
          <>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="8" y1="13" x2="16" y2="13" />
            <line x1="8" y1="17" x2="16" y2="17" />
            <line x1="8" y1="9" x2="10" y2="9" />
          </>
        );
      default:
        return null;
    }
  }, [type]);
  
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      {paths}
    </svg>
  );
});

ProjectIcon.displayName = 'ProjectIcon';

const Projects = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  // Memoized interaction handler
  const handleCardInteraction = useCallback((idx: number, action: 'enter' | 'leave' | 'click') => {
    if (isTouchDevice) {
      if (action === 'click') {
        setExpandedCard(prev => prev === idx ? null : idx);
      }
    } else {
      if (action === 'enter') {
        setExpandedCard(idx);
      } else if (action === 'leave') {
        setExpandedCard(null);
      }
    }
  }, [isTouchDevice]);

  // Memoized grid patterns
  const gridPatterns = useMemo(() => [
    'col-span-12 lg:col-span-7 row-span-2',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-7',
    'col-span-12 lg:col-span-12',
  ], []);

  return (
    <section id="projects" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black">
      {/* Minimal Grid Background - Static, no animation */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none" 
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

        {/* Optimized Bento Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 auto-rows-[minmax(300px,auto)]">
          {projects.map((project, idx) => {
            const isExpanded = expandedCard === idx;
            
            return (
              <div 
                key={idx}
                className={`group relative ${gridPatterns[idx]} transition-all duration-700 cursor-pointer`}
                onMouseEnter={() => handleCardInteraction(idx, 'enter')}
                onMouseLeave={() => handleCardInteraction(idx, 'leave')}
                onClick={() => handleCardInteraction(idx, 'click')}
              >
                {/* Card Container - Optimized layers */}
                <div className="relative h-full bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 hover:border-white/30 transition-all duration-700 overflow-hidden">
                  
                  {/* Single hover overlay instead of multiple */}
                  <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Optimized Scan Line - CSS transform only */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div 
                      className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      style={{
                        transform: 'translateY(-100%)',
                        transition: 'transform 3s linear',
                        willChange: 'transform'
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col p-8 sm:p-10 lg:p-12">
                    {/* Top Section */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-4 mb-4">
                          {/* Memoized Icon */}
                          <div className="text-white/20 group-hover:text-white/40 transition-colors duration-700">
                            <ProjectIcon type={project.iconType} />
                          </div>
                          <span className="text-xs font-mono text-white/40 tracking-wider">
                            {project.year}
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-white mb-2 group-hover:translate-x-1 transition-transform duration-700">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-light text-white/50 tracking-wide">
                          {project.subtitle}
                        </p>
                      </div>
                      
                      {/* Index */}
                      <div className="flex-shrink-0">
                        <span className="text-7xl sm:text-8xl lg:text-9xl font-extralight text-white/[0.03] group-hover:text-white/[0.08] transition-colors leading-none">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-white/60 leading-relaxed font-light mb-6 group-hover:text-white/80 transition-colors duration-700">
                      {project.description}
                    </p>

                    {/* Optimized Expandable Section - use max-height for smoother animation */}
                    <div 
                      className="transition-all duration-700 overflow-hidden"
                      style={{
                        maxHeight: isExpanded ? '800px' : '0',
                        opacity: isExpanded ? 1 : 0
                      }}
                    >
                      <div className="pt-6 border-t border-white/10 mb-6">
                        <div className="text-[10px] font-mono text-white/40 tracking-widest mb-4">
                          KEY HIGHLIGHTS
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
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
                            className="text-[10px] font-mono text-white/30 border border-white/10 px-3 py-1.5 hover:text-white/60 hover:border-white/30 transition-all duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Single corner accent */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-l border-t border-white/10 group-hover:border-white/30 transition-colors duration-700" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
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

      {/* Optimized scan line animation - trigger on hover */}
      <style jsx>{`
        .group:hover .absolute.inset-x-0.h-px {
          transform: translateY(1000%) !important;
        }
      `}</style>
    </section>
  );
};

export default Projects;
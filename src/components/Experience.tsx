'use client'
import React, { useState, useEffect, useRef } from 'react';

const experiences = [
  {
    period: "2025 - PRESENT",
    title: "AI Researcher - AIxRobo",
    role: "AI Robotics Innovation",
    description: "Founded AIxRobo, a cutting-edge AI robotics company focused on developing humanoid robots, autonomous drones, and intelligent disaster management systems. Researcher in physical intelligence, autonomous robotics, computer vision, and AI-powered emergency response technologies in Bangalore, India.",
    achievements: [
      "Developed AIxRescue disaster response platform",
      "Built AIxDrone autonomous flight system",
      "Published research on LLM ROI analysis"
    ],
    tags: []
  },
  {
    period: "2024 - PRESENT",
    title: "Developer - NAFROK",
    role: "Professional Web Design Agency",
    description: "Founded NAFROK, a professional web design agency delivering custom, SEO-optimized websites with fixed pricing (₹15K-45K) and 1-3 week delivery guarantee in Bangalore, India. Successfully delivered 30+ websites across Interior Design, Restaurants & Cafés, Marble & Granite businesses, Chartered Accountancy Firms, E-commerce platforms, and more.",
    achievements: [
      "30+ Websites Delivered: Successfully launched professional websites for diverse clients across multiple industries",
      "Fixed Pricing Model: Transparent, budget-friendly pricing with no hidden costs (₹15K-45K)",
      "Fast Delivery: Average 1-3 week turnaround with 100% money-back guarantee",
      "SEO Excellence: All websites optimized for Google search rankings and mobile-first design",
      "Conversion-Focused: Increased average client conversion rates by 125% through strategic design"
    ],
    tags: ["React.js", "Next.js", "SEO Optimization", "UI/UX Design", "E-commerce"]
  },
  {
    period: "2023 - PRESENT",
    title: "AI & Robotics Researcher",
    role: "Machine Learning & Computer Vision Specialist",
    description: "Researching next Gen machine learning algorithms for robotics applications, computer vision systems for autonomous navigation, neural network architectures for real-time decision making, and AI models for humanoid robot intelligence. Research focus on physical intelligence and embodied AI.",
    achievements: [
      "📄 Published Research Paper: \"ROI in LLMs: Analyzing Return on Investment Limitations in Large Language Models\"",
      "Comprehensive research analyzing economic viability and ROI challenges in Large Language Model deployment, addressing practical implementation barriers, cost analysis, energy efficiency, and integration strategies for AI systems"
    ],
    tags: []
  },
  {
    period: "2023 - PRESENT",
    title: "UAV Systems & Drone Builder",
    role: "Autonomous Aerial Systems Development",
    description: "Specializing in custom drone development, UAV systems integration, and autonomous aerial vehicle design. Building drones from ground up, implementing ArduPilot-based flight controllers, developing drone swarm coordination protocols, and creating mission planning systems for disaster response applications.",
    achievements: [],
    tags: ["Custom Drone Fabrication", "ArduPilot Configuration", "Flight Control Systems", "Swarm Intelligence"]
  },
  {
    period: "2019 - PRESENT",
    title: "Hardware & Systems Specialist",
    role: "Computer Building & Optimization Expert",
    description: "6+ years of expertise in high-performance computer building, system optimization, and hardware integration. Built and deployed 20+ custom PC systems for call centers, gaming enthusiasts, and professional computing environments.",
    achievements: [
      "Cost-Efficient Builds: Specializing in budget-optimized configurations without compromising performance",
      "Component Selection: Expert analysis of hardware compatibility and performance benchmarking",
      "System Optimization: BIOS tuning, overclocking, and performance optimization"
    ],
    tags: ["Gaming PCs", "Custom PC Builder", "AI Workstations", "Cost Optimization"]
  },
  {
    period: "2022 - PRESENT",
    title: "Full-Stack Developer at NAFROK",
    role: "Web & Mobile Application Development",
    description: "Leading full-stack development at NAFROK, building comprehensive AI-powered web applications, mobile apps, e-commerce platforms, and embedded systems. Expertise in React.js, Next.js, Python, Android development (Kotlin), and deploying machine learning models in production environments. Created 30+ websites for businesses across multiple industries with focus on performance, SEO, and conversion optimization.",
    achievements: [],
    tags: ["React.js", "Next.js", "Python", "Android/Kotlin", "ML Deployment", "SEO"]
  }
];

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);

  // Color schemes - rotating palette
  const colorSchemes = [
    { 
      name: 'violet',
      line: 'bg-violet-400/60',
      text: 'text-violet-400',
      textLight: 'text-violet-400/60',
      dot: 'bg-violet-400',
      dotGlow: 'shadow-[0_0_12px_rgba(167,139,250,0.8)]',
      blur: 'bg-violet-500/5',
      tag: 'border-violet-400/40 text-violet-400/80'
    },
    { 
      name: 'emerald',
      line: 'bg-emerald-400/60',
      text: 'text-emerald-400',
      textLight: 'text-emerald-400/60',
      dot: 'bg-emerald-400',
      dotGlow: 'shadow-[0_0_12px_rgba(52,211,153,0.8)]',
      blur: 'bg-emerald-500/5',
      tag: 'border-emerald-400/40 text-emerald-400/80'
    },
    { 
      name: 'cyan',
      line: 'bg-cyan-400/60',
      text: 'text-cyan-400',
      textLight: 'text-cyan-400/60',
      dot: 'bg-cyan-400',
      dotGlow: 'shadow-[0_0_12px_rgba(34,211,238,0.8)]',
      blur: 'bg-cyan-500/5',
      tag: 'border-cyan-400/40 text-cyan-400/80'
    },
    { 
      name: 'blue',
      line: 'bg-blue-400/60',
      text: 'text-blue-400',
      textLight: 'text-blue-400/60',
      dot: 'bg-blue-400',
      dotGlow: 'shadow-[0_0_12px_rgba(96,165,250,0.8)]',
      blur: 'bg-blue-500/5',
      tag: 'border-blue-400/40 text-blue-400/80'
    },
    { 
      name: 'orange',
      line: 'bg-orange-400/60',
      text: 'text-orange-400',
      textLight: 'text-orange-400/60',
      dot: 'bg-orange-400',
      dotGlow: 'shadow-[0_0_12px_rgba(251,146,60,0.8)]',
      blur: 'bg-orange-500/5',
      tag: 'border-orange-400/40 text-orange-400/80'
    },
    { 
      name: 'pink',
      line: 'bg-pink-400/60',
      text: 'text-pink-400',
      textLight: 'text-pink-400/60',
      dot: 'bg-pink-400',
      dotGlow: 'shadow-[0_0_12px_rgba(244,114,182,0.8)]',
      blur: 'bg-pink-500/5',
      tag: 'border-pink-400/40 text-pink-400/80'
    }
  ];

  // Intersection Observer for visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0].isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Optimized scan line animation - single RAF loop
  useEffect(() => {
    if (!isVisible) return;

    let scanProgress = 0;
    const scanSpeed = 0.0005; // Slower for smoother effect

    const animate = () => {
      scanProgress += scanSpeed;
      if (scanProgress > 1) scanProgress = 0;

      // Update CSS custom property for all scan lines at once
      if (sectionRef.current) {
        sectionRef.current.style.setProperty('--scan-progress', `${scanProgress * 100}%`);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible]);

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black"
      style={{ '--scan-progress': '0%' } as React.CSSProperties}
    >
      {/* Minimal Mesh Gradient Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 10% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 90% 80%, rgba(34, 211, 238, 0.12) 0%, transparent 60%)
          `
        }}
      />

      {/* Subtle Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
          className="absolute inset-0"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Minimal Header */}
        <div className="mb-20 sm:mb-28">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-1 rounded-full bg-cyan-400/60 animate-pulse" />
            <div className="text-[9px] font-mono text-gray-600 tracking-[0.3em]">
              EXPERIENCE_LOG
            </div>
          </div>

          <div className="flex items-baseline gap-6 mb-3">
            <span className="text-[10px] font-mono text-white/20 tracking-widest">002</span>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-tight text-white/95">
              EXPERIENCE
            </h2>
          </div>
          
          <div className="h-px w-full bg-gradient-to-r from-cyan-400/40 via-white/10 to-transparent" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Timeline Line - Thinner and more subtle */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/30 via-white/10 to-transparent" />

          {/* Experience Items */}
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {experiences.map((exp, idx) => {
              const isActive = activeIndex === idx;
              const colors = colorSchemes[idx % colorSchemes.length];
              
              return (
                <div 
                  key={idx}
                  className="relative pl-10 sm:pl-16 lg:pl-20 group"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {/* Timeline Dot - Minimal */}
                  <div className="absolute left-4 sm:left-6 top-6 sm:top-7">
                    <div className={`relative transition-all duration-500 ${isActive ? 'scale-125' : 'scale-100'}`}>
                      {/* Glow */}
                      <div className={`absolute inset-0 rounded-full blur-sm transition-all duration-500 ${
                        isActive ? `${colors.dot} opacity-60 scale-150` : 'bg-white/20 opacity-30'
                      }`} />
                      
                      {/* Dot */}
                      <div className={`relative w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-500 ${
                        isActive ? `${colors.dot} ${colors.dotGlow}` : 'bg-white/40'
                      }`}>
                        {isActive && (
                          <div className={`absolute inset-0 rounded-full ${colors.dot} animate-ping opacity-75`} />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Period Badge - Floating */}
                  <div className="absolute left-10 sm:left-16 lg:left-20 -top-7 sm:-top-8">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 backdrop-blur-md transition-all duration-500 ${
                      isActive 
                        ? `${colors.blur} border ${colors.tag.split(' ')[0]}` 
                        : 'bg-white/[0.02] border border-white/10'
                    }`}>
                      <div className={`h-0.5 w-0.5 rounded-full ${isActive ? colors.dot : 'bg-white/30'}`} />
                      <span className={`text-[9px] font-mono tracking-wider transition-colors ${
                        isActive ? colors.text : 'text-gray-600'
                      }`}>
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Content - No Card, Just Blur Overlay */}
                  <div className="relative">
                    {/* Minimal Blur Background - Only on Hover */}
                    <div className={`absolute inset-0 backdrop-blur-xl rounded-sm transition-all duration-700 ${
                      isActive ? `${colors.blur} opacity-100` : 'opacity-0'
                    }`} />

                    {/* Optimized Scan Line - Single element with CSS var */}
                    {isActive && (
                      <div 
                        className="absolute inset-0 overflow-hidden pointer-events-none rounded-sm"
                        style={{
                          background: `linear-gradient(to bottom, transparent calc(var(--scan-progress) - 10%), ${colors.line.replace('bg-', 'rgba(')} calc(var(--scan-progress)), transparent calc(var(--scan-progress) + 10%))`,
                          opacity: 0.3
                        }}
                      />
                    )}

                    {/* Subtle Corner Accents - Only on Hover */}
                    {isActive && (
                      <>
                        <div className={`absolute top-0 left-0 w-6 h-6 border-l border-t transition-all duration-500 ${colors.tag.split(' ')[0]}`} />
                        <div className={`absolute bottom-0 right-0 w-6 h-6 border-r border-b transition-all duration-500 ${colors.tag.split(' ')[0]}`} />
                      </>
                    )}

                    {/* Content Padding */}
                    <div className="relative z-10 py-6 sm:py-8 pr-4 sm:pr-6">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl sm:text-2xl lg:text-3xl font-light tracking-wide text-white/95 mb-2">
                            {exp.title}
                          </h3>
                          <p className={`text-xs sm:text-sm font-light tracking-wider transition-colors duration-500 ${
                            isActive ? colors.textLight : 'text-gray-500'
                          }`}>
                            {exp.role}
                          </p>
                        </div>
                        
                        {/* Index - More subtle */}
                        <div className={`flex-shrink-0 text-[9px] font-mono tracking-wider px-2 py-1 transition-all duration-500 ${
                          isActive 
                            ? `${colors.tag}` 
                            : 'text-gray-700 border border-white/5'
                        }`}>
                          [{String(idx + 1).padStart(2, '0')}]
                        </div>
                      </div>

                      {/* Minimal Divider */}
                      <div className={`h-px mb-5 transition-all duration-500 ${
                        isActive 
                          ? `bg-gradient-to-r ${colors.line} to-transparent` 
                          : 'bg-gradient-to-r from-white/10 to-transparent'
                      }`} />

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light tracking-wide mb-5">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      {exp.achievements.length > 0 && (
                        <div className="space-y-2.5 mb-5">
                          {exp.achievements.map((achievement, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <div className={`flex-shrink-0 mt-1.5 w-1 h-1 rounded-full transition-all duration-300 ${
                                isActive ? colors.dot : 'bg-white/30'
                              }`} />
                              <span className={`text-[11px] sm:text-xs leading-relaxed font-light tracking-wide transition-colors duration-300 ${
                                isActive ? 'text-gray-300' : 'text-gray-600'
                              }`}>
                                {achievement}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tags */}
                      {exp.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {exp.tags.map((tag, i) => (
                            <span 
                              key={i}
                              className={`text-[9px] font-mono px-2.5 py-1 border backdrop-blur-sm transition-all duration-300 ${
                                isActive 
                                  ? colors.tag 
                                  : 'border-white/10 text-gray-600'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* "PRESENT" Badge for Ongoing - More subtle */}
                  {exp.period.includes('PRESENT') && (
                    <div className="absolute left-10 sm:left-16 lg:left-20 -bottom-7">
                      <div className={`flex items-center gap-2 px-2.5 py-1 backdrop-blur-md transition-all duration-500 ${
                        isActive ? `${colors.blur} border ${colors.tag.split(' ')[0]}` : 'bg-white/[0.02] border border-white/10'
                      }`}>
                        <div className={`h-0.5 w-0.5 rounded-full animate-pulse ${
                          isActive ? colors.dot : 'bg-white/30'
                        }`} />
                        <span className={`text-[8px] font-mono tracking-wider ${
                          isActive ? colors.text : 'text-gray-700'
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

          {/* End Marker - Minimal */}
          <div className="relative pl-10 sm:pl-16 lg:pl-20 mt-16 sm:mt-20">
            <div className="absolute left-4 sm:left-6 top-0">
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white/20 backdrop-blur-sm">
                <div className="absolute inset-0 rounded-full bg-white/10 blur-sm" />
              </div>
            </div>
            <div className="text-[8px] font-mono text-gray-800 tracking-widest">
              END_OF_LOG
            </div>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-20 sm:mt-24 flex items-center justify-center gap-4 opacity-30">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/10" />
          <div className="text-[8px] font-mono text-gray-800 tracking-widest">
            SYSTEM_COMPLETE
          </div>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/10" />
        </div>
      </div>
    </section>
  );
};

export default Experience;
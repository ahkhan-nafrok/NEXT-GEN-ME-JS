'use client'
import React, { useState, useEffect, useRef, useMemo } from 'react';

const skills = [
  {
    title: "AI & MACHINE LEARNING",
    desc: "Deep expertise in Computer Vision, Deep Learning, Neural Networks, and NLP for robotics applications.",
    skills: ["TENSORFLOW", "PYTORCH", "OPENCV", "DEEP LEARNING"]
  },
  {
    title: "RESEARCH PUBLICATIONS",
    desc: "Published research on 'ROI in LLM' analyzing ROI limitations in Large Language Models.",
    skills: ["LLM RESEARCH", "ROI ANALYSIS", "AI ECONOMICS"]
  },
  {
    title: "UAV & AUTONOMOUS DRONES",
    desc: "Specialized in UAVs, drone development, and ArduPilot flight control systems.",
    skills: ["ARDUPILOT", "DRONE SWARMS", "FLIGHT CONTROL"]
  },
  {
    title: "FULL-STACK DEVELOPMENT",
    desc: "Comprehensive expertise in React.js, Next.js, Android, Python, and Node.js.",
    skills: ["REACT.JS", "PYTHON", "KOTLIN", "NODE.JS"]
  }
];

const About = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [glitchActive, setGlitchActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const glitchTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Intersection Observer - pause animations when not visible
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

  // Optimized glitch effect - only when visible
  useEffect(() => {
    if (!isVisible) {
      if (glitchTimerRef.current) {
        clearInterval(glitchTimerRef.current);
      }
      return;
    }

    glitchTimerRef.current = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 150);
    }, 5000); // Increased interval to reduce renders

    return () => {
      if (glitchTimerRef.current) {
        clearInterval(glitchTimerRef.current);
      }
    };
  }, [isVisible]);

  // Memoize static animated lines to prevent re-renders
  const animatedLines = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent will-change-transform"
          style={{
            top: `${20 + i * 30}%`,
            animation: `slideRight ${4 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 1.5}s`
          }}
        />
      ))}
    </div>
  ), []);

  // Memoize floating elements to prevent re-renders
  const floatingElements = useMemo(() => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute border border-white/10 will-change-transform"
          style={{
            width: `${200 + i * 100}px`,
            height: `${200 + i * 100}px`,
            top: `${10 + i * 15}%`,
            right: `${-20 + i * 15}%`,
            animation: `float ${15 + i * 3}s ease-in-out infinite`,
            animationDelay: `${i * 1.2}s`,
            transform: `rotate(${i * 25}deg)`,
          }}
        />
      ))}
    </div>
  ), []);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Optimized Background - using static image with CSS overlay */}
      <div className="absolute inset-0 z-0">
        {/* Static background image */}
        <div className="absolute inset-0">
          <img 
            src="/hex.webp"
            alt="Background"
            loading="lazy"
            className="w-full h-full object-cover opacity-60"
            style={{ willChange: 'auto' }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        </div>

        {/* Combined overlays - reduce layers from 4 to 2 */}
        <div className="absolute inset-0 bg-black/50" />
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%),
              linear-gradient(to top, black 0%, rgba(0,0,0,0.8) 20%, transparent 50%)
            `
          }}
        />

        {/* Memoized animated elements - only render when visible */}
        {isVisible && animatedLines}
      </div>

      {/* Memoized floating elements - only render when visible */}
      {isVisible && floatingElements}

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-16 sm:mb-24">
          {/* Data Stream - static, no animation needed */}
          <div className="mb-4 space-y-1">
            <div className="text-[8px] sm:text-[9px] font-mono text-gray-600 tracking-widest opacity-50">
              LOADING PROFILE DATA...
            </div>
            <div className="text-[8px] sm:text-[9px] font-mono text-gray-700 tracking-widest opacity-50">
              ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%
            </div>
          </div>

          {/* Optimized Title with glitch - only 2 layers when active */}
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="flex items-center gap-3">
              <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/80 backdrop-blur-sm">
                001
              </span>
              <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-white/50 to-transparent" />
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em] relative">
              ABOUT
              {glitchActive && (
                <>
                  <span className="absolute inset-0 text-red-500 opacity-70" style={{ transform: 'translate(2px, -1px)' }}>ABOUT</span>
                  <span className="absolute inset-0 text-cyan-400 opacity-70" style={{ transform: 'translate(-2px, 1px)' }}>ABOUT</span>
                </>
              )}
            </h2>
          </div>
          
          {/* Simplified divider - single element */}
          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        {/* Optimized About Text */}
        <div className="mb-16 sm:mb-24 space-y-6">
          <div className="relative backdrop-blur-xl bg-black/80 border border-white/10 p-6 sm:p-8 rounded-lg shadow-2xl group">
            {/* Reduced corner brackets - thinner borders */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-white/30" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-white/30" />
            
            {/* Combined overlays into one */}
            <div 
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom right, rgba(255,255,255,0.05), transparent)',
                boxShadow: 'inset 0 0 30px rgba(0,0,0,0.5)'
              }}
            />
            
            {/* Content */}
            <div className="relative z-10 space-y-4 sm:space-y-5">
              <p className="text-base sm:text-lg font-light text-white/95 leading-relaxed tracking-wide">
                Hi, I'm <span className="text-white font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">A H Khan (Ahmed Hussain Khan)</span> — an AI and robotics researcher blending artificial intelligence and robotics to build systems that make real-world impact.
              </p>
              <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed tracking-wide">
                With over <span className="text-white/90 font-normal">2+ years of hands-on experience</span> in AI, robotics, and web development, I've been building intelligent products across AI models, full-stack development (React, JavaScript, Python, Kotlin), Android applications, and machine learning systems.
              </p>
              <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed tracking-wide">
                At <span className="text-white/90 font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">NAFROK</span>, we've successfully delivered <span className="text-white/90 font-normal">30+ professional websites</span> for businesses across multiple industries with fixed pricing, fast delivery, and guaranteed results. At <span className="text-white/90 font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">AIxRobo</span>, I'm leading projects like AIxRescue, AIxDrone, and research in physical intelligence.
              </p>
            </div>

            {/* Simplified hover effect */}
            <div className="absolute inset-0 rounded-lg border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>

        {/* Optimized Skills Grid */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider border border-white/20 px-2 py-1 bg-black/80 backdrop-blur-sm">
              EXPERTISE
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {skills.map((skill, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setActiveCard(idx)}
                onMouseLeave={() => setActiveCard(null)}
                className="group relative"
              >
                <div className="relative h-full backdrop-blur-xl bg-black/85 border border-white/10 hover:border-white/25 p-6 sm:p-8 transition-all duration-500 overflow-hidden">
                  {/* Simplified corner accents */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-white/15 group-hover:border-white/30 transition-colors duration-500" />
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-white/15 group-hover:border-white/30 transition-colors duration-500" />
                  
                  {/* Optimized number - single element */}
                  <div className="absolute top-4 right-4 text-5xl sm:text-6xl font-extralight text-white/[0.02] group-hover:text-white/[0.06] transition-all duration-500">
                    {String(idx + 1).padStart(2, '0')}
                  </div>

                  {/* Simplified RGB effect - only when active */}
                  {activeCard === idx && (
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(135deg, rgba(239,68,68,0.1) 0%, transparent 50%, rgba(34,211,238,0.1) 100%)',
                        mixBlendMode: 'screen'
                      }}
                    />
                  )}

                  {/* CSS-based scan lines - no separate div needed */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.02) 2px, rgba(255, 255, 255, 0.02) 4px)',
                    }}
                  />

                  {/* Static glossy overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/3 to-transparent pointer-events-none" />

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-[10px] sm:text-xs font-light tracking-[0.25em] mb-4 sm:mb-5 text-white/90 relative">
                      {skill.title}
                      <div className="absolute -bottom-2 left-0 h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />
                    </h3>
                    
                    <p className="text-[10px] sm:text-xs text-gray-500 mb-5 sm:mb-6 font-light leading-relaxed tracking-wide min-h-[3rem]">
                      {skill.desc}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {skill.skills.map((s) => (
                        <span 
                          key={s} 
                          className="text-[8px] sm:text-[9px] font-light tracking-[0.15em] text-gray-600 border border-white/10 px-2 sm:px-3 py-1.5 bg-black/50 backdrop-blur-sm hover:text-white/90 hover:border-white/30 transition-all duration-300 cursor-default"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Simplified hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* Corner indicator */}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-white/0 group-hover:bg-white/40 rounded-full transition-all duration-500" 
                     style={{ boxShadow: activeCard === idx ? '0 0 10px rgba(255,255,255,0.4)' : 'none' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 sm:mt-16 flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-white/20" />
          <div className="text-[8px] sm:text-[9px] font-mono text-gray-700 tracking-widest">
            END OF PROFILE DATA
          </div>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-white/20" />
        </div>
      </div>

      {/* Optimized animations - single style block */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes slideRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default About;
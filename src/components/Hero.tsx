'use client'
import React, { useState, useEffect } from 'react';
import { heroTags } from '@/data/portfolio';

const Hero = () => {
  const [glitchActive, setGlitchActive] = useState(false);
  const [glitchStyle, setGlitchStyle] = useState({ x: 0, y: 0, rotation: 0 });

  useEffect(() => {
    // More frequent glitch effect with random variations
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      
      // Create random glitch displacement for more realistic effect
      const randomGlitch = () => {
        setGlitchStyle({
          x: Math.random() * 6 - 3,
          y: Math.random() * 4 - 2,
          rotation: Math.random() * 2 - 1
        });
      };
      
      // Multiple quick glitches for flickering effect
      randomGlitch();
      setTimeout(randomGlitch, 50);
      setTimeout(randomGlitch, 100);
      setTimeout(randomGlitch, 150);
      
      setTimeout(() => setGlitchActive(false), 200);
    }, 2000);

    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-32 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Massive Background Image with Holographic Effects */}
      <div className="absolute inset-0 z-0">
        {/* Main Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/ra99.webp"
            alt="A H Khan"
            className="w-full h-full object-cover object-center"
            style={{ 
              filter: 'grayscale(100%) contrast(1.1)',
              opacity: 0.4
            }}
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        {/* Holographic Scan Lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.03) 2px, rgba(255, 255, 255, 0.03) 4px)',
            animation: 'scanlines 8s linear infinite'
          }}
        />

        {/* Holographic Grid Overlay */}
        <div className="absolute inset-0 opacity-10" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        />

        {/* RGB Glitch Layers */}
        <div 
          className={`absolute inset-0 mix-blend-screen opacity-30 transition-all duration-100 ${glitchActive ? 'translate-x-1' : ''}`}
          style={{ 
            background: 'linear-gradient(90deg, rgba(255,0,0,0.3) 0%, transparent 50%, rgba(0,255,255,0.3) 100%)',
          }}
        />

        {/* Vignette Effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black" />

        {/* Bottom Gradient Fade */}
        <div className="absolute inset-x-0 bottom-0 h-48 sm:h-64 bg-gradient-to-t from-black via-black/80 to-transparent" />
        
        {/* Top Gradient Fade */}
        <div className="absolute inset-x-0 top-0 h-48 sm:h-64 bg-gradient-to-b from-black via-black/60 to-transparent" />

        {/* Animated Holographic Lines */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{
                top: `${30 + i * 20}%`,
                animation: `slideRight ${3 + i}s ease-in-out infinite`,
                animationDelay: `${i * 1}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Content Overlay - Pushed down significantly on mobile */}
      <div className="max-w-6xl mx-auto text-center relative z-10 w-full mt-20 sm:mt-0">
        {/* Holographic Frame Around Image - Smaller on mobile */}
        <div className="relative w-24 h-19 sm:w-48 sm:h-48 lg:w-64 lg:h-64 mx-auto mb-12 sm:mb-16 lg:mb-20">
       
        </div>

        {/* Data Stream Effect */}
        <div className="mb-6 sm:mb-8 space-y-1">
          <div className="text-[8px] sm:text-[10px] font-mono text-gray-600 tracking-widest opacity-50">
            INITIALIZING NEURAL INTERFACE...
          </div>
          <div className="text-[8px] sm:text-[10px] font-mono text-gray-700 tracking-widest opacity-50">
            ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100%
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8 mb-10 sm:mb-14">
          {/* Glitch Text Effect on Name - Ultra Modern Cyberpunk Glitch */}
          <h1 className="font-extralight tracking-[0.15em] relative"
              style={{
                fontSize: 'clamp(2rem, 10vw, 9rem)',
                lineHeight: '1.1',
                whiteSpace: 'nowrap'
              }}>
            <span className="relative inline-block">
              {/* Main text with dynamic glow */}
              <span 
                className="relative z-10 transition-all duration-100"
                style={{
                  textShadow: glitchActive 
                    ? `0 0 10px rgba(255,255,255,0.9), 0 0 20px rgba(0,255,255,0.7), 0 0 40px rgba(255,0,255,0.5), ${glitchStyle.x}px ${glitchStyle.y}px 5px rgba(255,255,255,0.3)` 
                    : '0 0 5px rgba(255,255,255,0.3)',
                  transform: glitchActive ? `translate(${glitchStyle.x * 0.5}px, ${glitchStyle.y * 0.5}px)` : 'none'
                }}
              >
                A H KHAN
              </span>
              
              {/* Advanced Cyberpunk glitch layers */}
              {glitchActive && (
                <>
                  {/* Red channel displacement - Top slice */}
                  <span 
                    className="absolute inset-0 text-red-500 opacity-80"
                    style={{ 
                      transform: `translate(${3 + glitchStyle.x}px, ${glitchStyle.y}px) skew(${glitchStyle.rotation}deg)`,
                      clipPath: 'polygon(0 0, 100% 0, 100% 20%, 0 20%)',
                      filter: 'blur(0.5px)',
                      mixBlendMode: 'screen'
                    }}
                  >
                    A H KHAN
                  </span>
                  
                  {/* Cyan channel displacement - Middle slice */}
                  <span 
                    className="absolute inset-0 text-cyan-400 opacity-80"
                    style={{ 
                      transform: `translate(${-3 + glitchStyle.x}px, ${-glitchStyle.y}px) skew(${-glitchStyle.rotation}deg)`,
                      clipPath: 'polygon(0 20%, 100% 20%, 100% 50%, 0 50%)',
                      filter: 'blur(0.5px)',
                      mixBlendMode: 'screen'
                    }}
                  >
                    A H KHAN
                  </span>
                  
                  {/* Green channel displacement - Lower middle */}
                  <span 
                    className="absolute inset-0 text-green-400 opacity-60"
                    style={{ 
                      transform: `translate(${glitchStyle.x * 2}px, ${glitchStyle.y * 1.5}px)`,
                      clipPath: 'polygon(0 50%, 100% 50%, 100% 70%, 0 70%)',
                      filter: 'blur(1px)',
                      mixBlendMode: 'screen'
                    }}
                  >
                    A H KHAN
                  </span>
                  
                  {/* Magenta channel - Bottom slice */}
                  <span 
                    className="absolute inset-0 text-fuchsia-500 opacity-70"
                    style={{ 
                      transform: `translate(${-glitchStyle.x * 1.5}px, ${glitchStyle.y * 2}px) skew(${glitchStyle.rotation * 2}deg)`,
                      clipPath: 'polygon(0 70%, 100% 70%, 100% 100%, 0 100%)',
                      filter: 'blur(0.8px)',
                      mixBlendMode: 'screen'
                    }}
                  >
                    A H KHAN
                  </span>
                  
                  {/* Horizontal scan lines overlay */}
                  <span 
                    className="absolute inset-0 text-white opacity-20"
                    style={{ 
                      transform: `translateX(${glitchStyle.x * 3}px)`,
                      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      mixBlendMode: 'overlay'
                    }}
                  >
                    A H KHAN
                  </span>
                  
                  {/* Digital corruption blocks */}
                  <span 
                    className="absolute inset-0 text-white opacity-30"
                    style={{ 
                      transform: `translate(${glitchStyle.x * 4}px, ${-glitchStyle.y}px)`,
                      clipPath: `polygon(
                        ${20 + glitchStyle.x}% ${30 + glitchStyle.y}%, 
                        ${25 + glitchStyle.x}% ${30 + glitchStyle.y}%, 
                        ${25 + glitchStyle.x}% ${35 + glitchStyle.y}%, 
                        ${20 + glitchStyle.x}% ${35 + glitchStyle.y}%,
                        ${60 - glitchStyle.x}% ${60 + glitchStyle.y}%, 
                        ${65 - glitchStyle.x}% ${60 + glitchStyle.y}%, 
                        ${65 - glitchStyle.x}% ${65 + glitchStyle.y}%, 
                        ${60 - glitchStyle.x}% ${65 + glitchStyle.y}%
                      )`,
                      filter: 'invert(1)',
                      mixBlendMode: 'difference'
                    }}
                  >
                    A H KHAN
                  </span>
                </>
              )}
            </span>
          </h1>

          {/* Subtitle with Holographic Lines */}
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <div className="relative">
              <p className="text-[9px] sm:text-[11px] font-light tracking-[0.3em] sm:tracking-[0.4em] text-white/90 bg-black/50 px-4 sm:px-6 py-2 backdrop-blur-sm border border-white/20 whitespace-nowrap">
                AI & ROBOTICS RESEARCHER
              </p>
            </div>
            <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </div>

          {/* Description with Enhanced Glass Morphism */}
          <div className="relative max-w-3xl mx-auto px-4">
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/20 p-5 sm:p-7 rounded-lg shadow-2xl">
              {/* Glossy overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-lg pointer-events-none" />
              {/* Inner glow */}
              <div className="absolute inset-0 rounded-lg shadow-inner" style={{ boxShadow: 'inset 0 0 20px rgba(255,255,255,0.05)' }} />
              {/* Content */}
              <p className="text-xs sm:text-sm font-light text-white/90 leading-relaxed tracking-wide relative z-10">
                Building next-generation AI-driven humanoid robots, autonomous drones, and professional websites. Founder of <span className="text-white font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">NAFROK</span> and <span className="text-white font-normal drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">AIxRobo</span> in Bangalore, India.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Buttons - Always side by side */}
        <div className="flex flex-row flex-nowrap justify-center gap-3 sm:gap-6 mb-8 sm:mb-12 px-4">
          <a 
            href="#projects" 
            className="group relative flex-1 sm:flex-none sm:px-10 py-3 sm:py-4 border-2 border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-500 text-[8px] sm:text-[10px] font-light tracking-[0.2em] sm:tracking-[0.3em] overflow-hidden"
          >
            <span className="relative z-10 text-white">VIEW PROJECTS</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
          </a>
          <a 
            href="#contact" 
            className="group relative flex-1 sm:flex-none sm:px-10 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/50 hover:bg-white hover:text-black transition-all duration-500 text-[8px] sm:text-[10px] font-light tracking-[0.2em] sm:tracking-[0.3em]"
          >
            <span className="relative z-10">COLLABORATE</span>
          </a>
        </div>

        {/* Tags with Holographic Effect */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 px-4">
          {heroTags.map((tag, i) => (
            <span 
              key={tag} 
              className="px-3 sm:px-4 py-2 border border-white/20 bg-black/40 backdrop-blur-sm text-[8px] sm:text-[9px] font-light tracking-[0.15em] sm:tracking-[0.2em] text-gray-400 hover:border-white/40 hover:text-white transition-all cursor-default"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Floating Holographic Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute border border-white/10"
            style={{
              width: `${150 + i * 80}px`,
              height: `${150 + i * 80}px`,
              top: `${15 + i * 10}%`,
              left: `${-10 + i * 25}%`,
              animation: `float ${12 + i * 3}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              transform: `rotate(${i * 20}deg)`,
              opacity: 0.1
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
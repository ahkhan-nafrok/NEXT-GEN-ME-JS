'use client'
import React, { useEffect, useRef, useState, useCallback } from 'react';

const socialLinks = [
  { label: "LINKEDIN", url: "https://linkedin.com/in/ahmedhussainkhan" },
  { label: "GITHUB", url: "https://github.com/ahkhan-nafrok" },
  { label: "EMAIL", url: "mailto:ahkhan.nafrok@gmail.com" },
  { label: "NAFROK", url: "https://www.nafrok.com" },
  { label: "AIXROBO", url: "https://www.aixrobo.com" },
  { label: "RESUME", url: "#" }
];

const ConnectGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const snowflakesRef = useRef<any[]>([]);
  const windOffsetRef = useRef(0);

  // Memoized canvas setup
  const setupCanvas = useCallback((canvas: HTMLCanvasElement, container: HTMLDivElement) => {
    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    
    const ctx = canvas.getContext('2d', { 
      alpha: true,
      desynchronized: true,
      willReadFrequently: false
    });
    
    if (ctx) {
      ctx.scale(dpr, dpr);
    }
    
    return ctx;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = setupCanvas(canvas, container);
    if (!ctx) return;

    // Intersection Observer - More aggressive threshold
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0].isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // Optimized resize handler with passive event
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const newCtx = setupCanvas(canvas, container);
        if (newCtx) {
          // Reinitialize particles on resize
          const isMobile = window.innerWidth < 768;
          snowflakesRef.current = createSnowflakes(canvas.width, canvas.height, isMobile);
        }
      }, 200);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Create snowflakes once and reuse
    const createSnowflakes = (width: number, height: number, isMobile: boolean) => {
      const count = isMobile ? 30 : 50; // Reduced from 40/70
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.3, // Smaller particles
        speedY: Math.random() * 0.6 + 0.3,
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.3 + 0.15
      }));
    };

    snowflakesRef.current = createSnowflakes(
      canvas.width, 
      canvas.height, 
      window.innerWidth < 768
    );

    // Optimized animation loop - 24fps for smoother performance
    const targetFPS = 24;
    const frameInterval = 1000 / targetFPS;
    let lastFrameTime = 0;

    const animate = (currentTime: number) => {
      if (!isVisible) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }

      const elapsed = currentTime - lastFrameTime;
      if (elapsed < frameInterval) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }
      
      lastFrameTime = currentTime - (elapsed % frameInterval);

      // Clear with fillRect (faster than clearRect for full canvas)
      ctx.fillStyle = 'rgba(0, 0, 0, 0)';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update wind - use ref to avoid closure issues
      windOffsetRef.current += 0.002;
      const windForce = Math.sin(windOffsetRef.current) * 0.15;

      // Single batch render - no save/restore needed
      const flakes = snowflakesRef.current;
      const len = flakes.length;
      
      for (let i = 0; i < len; i++) {
        const flake = flakes[i];
        
        // Update positions
        flake.y += flake.speedY;
        flake.x += flake.speedX + windForce;

        // Boundary check with early reset
        if (flake.y > canvas.height) {
          flake.y = -10;
          flake.x = Math.random() * canvas.width;
          continue;
        }
        if (flake.x > canvas.width) {
          flake.x = 0;
        } else if (flake.x < 0) {
          flake.x = canvas.width;
        }

        // Optimized gradient - create once per unique radius
        const gradient = ctx.createRadialGradient(
          flake.x, flake.y, 0,
          flake.x, flake.y, flake.radius + 0.5
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${flake.opacity})`);
        gradient.addColorStop(0.7, `rgba(255, 255, 255, ${flake.opacity * 0.3})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isVisible, setupCanvas]);

  return (
    <section 
      ref={containerRef}
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-black via-black/95 to-black"
    >
      {/* Optimized Snow Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{ willChange: 'auto' }}
      />
      
      {/* Static ambient glow - no animation needed */}
      <div className="absolute inset-0 bg-gradient-radial from-white/[0.02] via-transparent to-transparent opacity-50" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 p-px backdrop-blur-sm rounded-sm">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target={item.url.startsWith('http') ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="group relative bg-black/90 backdrop-blur-md p-6 sm:p-8 hover:bg-black/70 transition-all duration-700 flex items-center justify-center border border-white/10 hover:border-white/30 overflow-hidden"
            >
              {/* Optimized glass reflection - single gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Static inner glow - no separate div needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-50" />
              
              {/* Optimized shine - use transform instead of position */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 overflow-hidden">
                <div 
                  className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  style={{ 
                    transform: 'translateX(-100%)',
                    transition: 'transform 1s ease-out'
                  }}
                />
              </div>

              {/* Corner highlights - CSS only, no JS */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/0 group-hover:border-white/40 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/0 group-hover:border-white/40 transition-all duration-500" />

              {/* Content */}
              <div className="text-center relative z-10">
                <div className="text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] text-gray-500 group-hover:text-gray-200 transition-all duration-500 group-hover:tracking-[0.35em]">
                  {item.label}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Fix shine animation on hover */}
      <style jsx>{`
        .group:hover .absolute.inset-0 > div {
          transform: translateX(100%) !important;
        }
      `}</style>
    </section>
  );
};

export default ConnectGrid;
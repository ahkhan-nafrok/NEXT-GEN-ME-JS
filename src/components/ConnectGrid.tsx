'use client'
import React, { useEffect, useRef } from 'react';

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

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const setCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    setCanvasSize();

    const resizeObserver = new ResizeObserver(setCanvasSize);
    resizeObserver.observe(container);

    // Create snow particles
    const snowflakes = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 0.3,
      speedY: Math.random() * 0.7 + 0.3,
      speedX: Math.random() * 0.5 - 0.25,
      opacity: Math.random() * 0.4 + 0.15
    }));

    let windOffset = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      windOffset += 0.002;
      const windForce = Math.sin(windOffset) * 0.2;

      snowflakes.forEach((flake) => {
        flake.y += flake.speedY;
        flake.x += flake.speedX + windForce;

        if (flake.y > canvas.height) {
          flake.y = -10;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x > canvas.width) flake.x = 0;
        else if (flake.x < 0) flake.x = canvas.width;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        // Subtle glow
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity * 0.3})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-black via-black/95 to-black"
    >
      {/* Snow Effect - Only in this section */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-50"
      />
      
      {/* Subtle ambient glow */}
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
              {/* Glass reflection effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-50" />
              
              {/* Animated shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-1000">
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[100%] transition-all duration-1000" />
              </div>

              {/* Corner highlights */}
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
    </section>
  );
};

export default ConnectGrid;
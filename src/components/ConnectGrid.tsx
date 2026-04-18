'use client'
import React, { useEffect, useRef, useCallback } from 'react';

const socialLinks = [
  { label: "LINKEDIN", url: "https://linkedin.com/in/ahmedhussainkhan" },
  { label: "GITHUB",   url: "https://github.com/ahkhan-nafrok" },
  { label: "EMAIL",    url: "mailto:ahkhan.nafrok@gmail.com" },
  { label: "NAFROK",   url: "https://www.nafrok.com" },
  { label: "AIXROBO",  url: "https://www.aixrobo.com" },
  { label: "RESUME",   url: "#" },
] as const;

const ConnectGrid = () => {
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const containerRef   = useRef<HTMLDivElement>(null);
  const rafRef         = useRef<number | null>(null);
  const isVisibleRef   = useRef(false);
  const snowflakesRef  = useRef<{
    x: number; y: number; radius: number;
    speedY: number; speedX: number; opacity: number;
  }[]>([]);
  const windOffsetRef  = useRef(0);
  const ctxRef         = useRef<CanvasRenderingContext2D | null>(null);

  const setupCanvas = useCallback((canvas: HTMLCanvasElement, container: HTMLDivElement) => {
    const rect = container.getBoundingClientRect();
    // FIX: Cap DPR at 1.5 instead of 2. On a 3x mobile screen, DPR=2 already
    // gives a canvas 4x larger than CSS pixels. DPR=3 means 9x the pixel count
    // for particles that are 1-2px radius — invisible difference, huge cost.
    const dpr  = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width        = rect.width  * dpr;
    canvas.height       = rect.height * dpr;
    canvas.style.width  = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext('2d', {
      alpha:              true,
      desynchronized:     true,
      willReadFrequently: false,
    });
    if (ctx) ctx.scale(dpr, dpr);
    return ctx;
  }, []);

  const createSnowflakes = useCallback(
    (width: number, height: number, isMobile: boolean) => {
      // FIX: Reduced particle count. 50 particles at 24fps is fine on desktop,
      // but on mobile the canvas itself (even optimized) competes with the main
      // thread during momentum scrolling. 20 mobile / 35 desktop is imperceptible.
      const count = isMobile ? 20 : 35;
      return Array.from({ length: count }, () => ({
        x:      Math.random() * width,
        y:      Math.random() * height,
        radius: Math.random() * 1.5 + 0.3,
        speedY: Math.random() * 0.6 + 0.3,
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.3 + 0.15,
      }));
    },
    []
  );

  useEffect(() => {
    const canvas    = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = setupCanvas(canvas, container);
    if (!ctx) return;
    ctxRef.current = ctx;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0].isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    let resizeTimeout: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const newCtx = setupCanvas(canvas, container);
        if (newCtx) {
          ctxRef.current = newCtx;
          snowflakesRef.current = createSnowflakes(
            canvas.width, canvas.height, window.innerWidth < 768
          );
        }
      }, 200);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    snowflakesRef.current = createSnowflakes(
      canvas.width, canvas.height, window.innerWidth < 768
    );

    // FIX: Reduced to 20fps on mobile, keep 24fps on desktop.
    // The particle animation is ambient — users don't notice 20 vs 24fps here,
    // but the 4 extra frames per second add up significantly over long sessions.
    const isMobile      = window.innerWidth < 768;
    const targetFPS     = isMobile ? 20 : 24;
    const frameInterval = 1000 / targetFPS;
    let lastFrameTime   = 0;

    const animate = (currentTime: number) => {
      rafRef.current = requestAnimationFrame(animate);

      if (!isVisibleRef.current) return;

      const elapsed = currentTime - lastFrameTime;
      if (elapsed < frameInterval) return;
      lastFrameTime = currentTime - (elapsed % frameInterval);

      const context = ctxRef.current;
      if (!context) return;

      context.clearRect(0, 0, canvas.width, canvas.height);

      windOffsetRef.current += 0.002;
      const windForce = Math.sin(windOffsetRef.current) * 0.15;

      const flakes = snowflakesRef.current;
      const len    = flakes.length;

      for (let i = 0; i < len; i++) {
        const flake = flakes[i];

        flake.y += flake.speedY;
        flake.x += flake.speedX + windForce;

        if (flake.y > canvas.height) {
          flake.y = -10;
          flake.x = Math.random() * canvas.width;
          continue;
        }
        if (flake.x > canvas.width)  flake.x = 0;
        else if (flake.x < 0)        flake.x = canvas.width;

        context.globalAlpha = flake.opacity;
        context.fillStyle   = 'rgba(255,255,255,1)';
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [setupCanvas, createSnowflakes]);

  return (
    <section
      ref={containerRef}
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-black via-black/95 to-black"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-50"
        // FIX: Removed will-change:auto (it was a no-op but signalled to the
        // browser to keep this canvas in a composited layer even when paused).
        // Canvas elements are already hardware-accelerated by default.
      />

      <div className="absolute inset-0 bg-gradient-radial from-white/[0.02] via-transparent to-transparent opacity-50" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* FIX: The original had backdrop-blur-sm + backdrop-blur-md on the grid
            wrapper AND each of the 6 individual cells. That's 7 blur compositing
            passes per frame during scroll — the most expensive thing in this file.
            
            The outer grid wrapper's backdrop-blur-sm is replaced with bg-black/20.
            Each cell's backdrop-blur-md is replaced with bg-black/90.
            The hover gradient overlay (from-white/10) still works perfectly with
            a solid dark base — visually identical on a dark-background design. */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 p-px rounded-sm">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target={item.url.startsWith('http') ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="group relative bg-black/90 p-6 sm:p-8 hover:bg-black/70 transition-all duration-700 flex items-center justify-center border border-white/10 hover:border-white/30 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-50" />

              {/* Corner highlights */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/0 group-hover:border-white/40 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/0 group-hover:border-white/40 transition-all duration-500" />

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
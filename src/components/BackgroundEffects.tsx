'use client'
import React, { useEffect, useRef } from 'react';

const BackgroundEffects = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;
    
    // Use RAF to batch updates and limit to 60fps
    const updatePositions = () => {
      // Update cursor glow using CSS transforms (GPU accelerated)
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX - 200}px, ${mouseY - 200}px, 0)`;
      }
      
      // Update grid background
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${scrollY * 0.3}px, 0)`;
      }
    };

    // Throttle mouse movement using RAF
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          updatePositions();
          rafRef.current = null;
        });
      }
    };

    // Throttle scroll using RAF
    const handleScroll = () => {
      scrollY = window.scrollY;
      
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          updatePositions();
          rafRef.current = null;
        });
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Animated Grid Background - Using CSS transform for better performance */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div 
          ref={gridRef}
          className="absolute inset-0 will-change-transform" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Cursor Glow - Using transform instead of left/top for 60fps */}
      <div 
        ref={cursorRef}
        className="fixed w-[400px] h-[400px] rounded-full pointer-events-none z-50 mix-blend-screen will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
          filter: 'blur(30px)',
          left: 0,
          top: 0,
        }}
      />

      {/* Global Animations Styles */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        @keyframes disperse {
          0% {
            opacity: 0.8;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(var(--x, 50px), var(--y, 50px)) scale(0);
          }
        }
        @keyframes scanlines {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
        @keyframes slideRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        @keyframes scan {
          0%, 100% { top: 0%; opacity: 0; }
          50% { top: 50%; opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes orbit {
          from { 
            transform: translate(-50%, -50%) rotate(0deg) translateX(150px) rotate(0deg); 
          }
          to { 
            transform: translate(-50%, -50%) rotate(360deg) translateX(150px) rotate(-360deg); 
          }
        }
      `}</style>
    </>
  );
};

export default BackgroundEffects;
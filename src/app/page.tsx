import dynamic from 'next/dynamic';
import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import BackgroundEffects from '@/components/BackgroundEffects';

// Lazy load components that are below the fold
// ssr: false for client-only components, loading for better UX
const ConnectGrid = dynamic(() => import('@/components/ConnectGrid'), {
  loading: () => <div className="h-20" />,
});

const About = dynamic(() => import('@/components/About'), {
  loading: () => <div className="h-screen" />,
});

const Experience = dynamic(() => import('@/components/Experience'), {
  loading: () => <div className="h-screen" />,
});

const Education = dynamic(() => import('@/components/Education'), {
  loading: () => <div className="h-screen" />,
});

const Projects = dynamic(() => import('@/components/Projects'), {
  loading: () => <div className="h-screen" />,
});

const Gallery = dynamic(() => import('@/components/Gallery'), {
  loading: () => <div className="h-screen" />,
});

const Contact = dynamic(() => import('@/components/Contact'), {
  loading: () => <div className="h-screen" />,
});

const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <div className="h-20" />,
});

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Background Effects - Loaded immediately for visual effect */}
      <BackgroundEffects />

      {/* Navigation - Critical, loaded immediately */}
      <Navigation />

      {/* Hero Section - Above the fold, loaded immediately */}
      <Hero />

      {/* Below the fold sections - Lazy loaded */}
      <ConnectGrid />
      <About />
      <Experience />
      <Education />
      <Projects />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
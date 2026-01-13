import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ConnectGrid from '@/components/ConnectGrid';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Projects from '@/components/Projects';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackgroundEffects from '@/components/BackgroundEffects';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Background Effects */}
      <BackgroundEffects />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Connect Grid */}
      <ConnectGrid />

      {/* About Section */}
      <About />

      {/* Experience Section */}
      <Experience />

      {/* Education Section */}
      <Education />

      {/* Projects Section */}
      <Projects />

      {/* Gallery Section */}
      <Gallery />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}
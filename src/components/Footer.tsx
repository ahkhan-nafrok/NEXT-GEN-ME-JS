'use client'
import React from 'react';

const Footer = () => {
  const footerLinks = ['LINKEDIN', 'GITHUB', 'EMAIL', 'NAFROK', 'AIXROBO'];

  return (
    <footer className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-light tracking-[0.25em] sm:tracking-[0.3em] mb-2">A H KHAN</h3>
            <p className="text-[9px] sm:text-[10px] text-gray-600 font-light tracking-[0.15em] sm:tracking-[0.2em]">AI & ROBOTICS RESEARCHER</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {footerLinks.map((link) => (
              <a key={link} href="#" className="text-[9px] sm:text-[10px] font-light tracking-[0.2em] sm:tracking-[0.25em] text-gray-600 hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
        <div className="h-px w-full bg-white/5 mb-6 sm:mb-8" />
        <p className="text-center text-[9px] sm:text-[10px] text-gray-700 font-light tracking-[0.15em] sm:tracking-[0.2em]">
          © 2025 A H KHAN • BANGALORE, INDIA
        </p>
      </div>
    </footer>
  );
};

export default Footer;
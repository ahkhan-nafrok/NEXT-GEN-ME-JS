'use client'
import React from 'react';
import { socialLinks } from '@/data/portfolio';

// URL map matches labels in socialLinks to their actual href values.
// RESUME opens the ConnectGrid resume link — update the URL string
// below when you have a hosted resume file.
const urlMap: Record<string, string> = {
  LINKEDIN: "https://linkedin.com/in/ahmedhussainkhan",
  GITHUB:   "https://github.com/ahkhan-nafrok",
  EMAIL:    "mailto:ahkhan.nafrok@gmail.com",
  NAFROK:   "https://www.nafrok.com",
  AIXROBO:  "https://aixrobo.com",
  RESUME:   "#", // Replace with hosted .pdf or .docx URL when ready
};

const footerLinks = ['LINKEDIN', 'GITHUB', 'EMAIL', 'NAFROK', 'AIXROBO'] as const;

const Footer = () => {
  return (
    <footer className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-light tracking-[0.25em] sm:tracking-[0.3em] mb-2">
              A H KHAN
            </h3>
            <p className="text-[9px] sm:text-[10px] text-gray-600 font-light tracking-[0.15em] sm:tracking-[0.2em]">
              AI &amp; ROBOTICS RESEARCHER
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {footerLinks.map((label) => {
                const href       = urlMap[label];
                const isExternal = href.startsWith('http');
                const isEmail    = href.startsWith('mailto');

                return (
                  <a
                    key={label}
                    href={href}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={
                      isEmail    ? 'Email A H Khan' :
                      isExternal ? `Visit ${label}` :
                      label
                    }
                    className="text-[9px] sm:text-[10px] font-light tracking-[0.2em] sm:tracking-[0.25em] text-gray-600 hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="h-px w-full bg-white/5 mb-6 sm:mb-8" />

        <p className="text-center text-[9px] sm:text-[10px] text-gray-700 font-light tracking-[0.15em] sm:tracking-[0.2em]">
          © 2026 A H KHAN • BANGALORE, INDIA
        </p>
      </div>
    </footer>
  );
};

export default Footer;
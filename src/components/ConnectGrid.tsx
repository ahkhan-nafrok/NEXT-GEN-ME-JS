'use client'
import React from 'react';
import { socialLinks } from '@/data/portfolio';

const ConnectGrid = () => {
  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-white/5">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target={item.url.startsWith('http') ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="group bg-black p-6 sm:p-8 hover:bg-white/5 transition-all duration-500 flex items-center justify-center border border-white/5 hover:border-white/20 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="text-center relative z-10">
                <div className="text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] text-gray-600 group-hover:text-white transition-colors duration-500">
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
'use client'
import React from 'react';
import Image from 'next/image';
// FIX: Import clients from portfolio.ts instead of hardcoding here.
// This ensures alt text, URLs, and names stay in sync with the data file.
// The only change from the original is: alt={client.name} → alt={client.altText}
import { clients } from '@/data/portfolio';

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-20">
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider">005</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
              CLIENT WORK
            </h2>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {clients.map((client, idx) => (
            <a
              key={idx}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-black border border-white/5 hover:border-white/20 transition-all duration-500 relative overflow-hidden"
            >
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={client.img}
                  // SEO FIX: Use descriptive alt text instead of just the client name.
                  // alt={client.name} was too minimal — Google Images uses alt text
                  // to understand what the image shows. The altText field in portfolio.ts
                  // includes client name + service type + NAFROK credit for indexing.
                  alt={client.altText}
                  fill
                  className="object-cover object-top opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] text-white font-light">VIEW SITE →</span>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-[10px] sm:text-xs font-light tracking-[0.2em] text-white/90 mb-2">{client.name}</h3>
                <p className="text-[9px] sm:text-[10px] font-light text-gray-600 tracking-wider">{client.type}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
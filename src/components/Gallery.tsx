'use client'
import React from 'react';
import Image from 'next/image';

export const clients = [
  { name: "NAFROK", type: "Professional web solutions", url: "https://katana-wheat.vercel.app/", img: "/nafrok.webp" },
  { name: "SLATE BOOKS", type: "E-commerce Store", url: "https://www.slatebooks.in/", img: "/GTA.webp" },
  { name: "Computer Builder", type: "Online Store", url: "https://www.computerbuilder.in/", img: "/computer.webp" },
  { name: "Aizaz Marble", type: "Granites & Marbles", url: "https://www.aizazmarbles.in/", img: "/aizaz.webp" },
  { name: "Stanwyck Interior", type: "Interior Design", url: "https://stanwyck-interior.vercel.app/", img: "/interir.webp" },
  { name: "FoundersHub", type: "CA Firm", url: "https://tal-1.vercel.app/", img: "/clients/foundershub.png" },
  { name: "AIxRobo", type: "AI & Robotics", url: "https://aixrobo.com/", img: "/aixrobo.webp" },
  { name: "Bao Bangalore", type: "Cafe & Restaurant", url: "https://baobangalore.vercel.app/", img: "/baobang.webp" },
  { name: "DOFU Japanese", type: "Restaurant", url: "https://dofu-two.vercel.app/", img: "/dofu.webp" }
];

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
                  alt={client.name}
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
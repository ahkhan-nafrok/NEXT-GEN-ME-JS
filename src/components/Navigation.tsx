// PATH: src/components/Navigation.tsx
// CHANGES: navItems → array of {label, href} objects | BLOG added | <a> → <Link>
// All anchor hrefs use /#section (resolves correctly from /blog too, not just home)
'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type NavItem = { label: string; href: string };

// BLOG links to /blog (page route).
// All section links use /#section so they work from any page without a full reload.
const navItems: NavItem[] = [
  { label: 'ABOUT',      href: '/#about' },
  { label: 'EXPERIENCE', href: '/#experience' },
  { label: 'EDUCATION',  href: '/#education' },
  { label: 'PROJECTS',   href: '/#projects' },
  { label: 'GALLERY',    href: '/#gallery' },
  { label: 'BLOG',       href: '/blog' },
  { label: 'CONTACT',    href: '/#contact' },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <style jsx>{`
        @keyframes rotate-logo {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .rotating-logo {
          animation: rotate-logo 8s linear infinite;
        }
      `}</style>

      <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-xl border-b border-white/5 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex justify-between items-center">

            {/* Logo — now a link back to home, useful from /blog and future pages */}
            <Link href="/" className="flex items-center gap-3 sm:gap-4">
              <div className="relative group">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/30 flex items-center justify-center relative overflow-hidden">
                  <div className="rotating-logo w-full h-full relative">
                    <Image
                      src="/vercel.webp"
                      alt="AK Logo"
                      fill
                      sizes="40px"
                      className="object-cover rounded-full"
                      priority
                    />
                  </div>
                  <div className="absolute inset-0 bg-white/5 translate-x-full group-hover:translate-x-0 transition-transform duration-500 rounded-full" />
                </div>
              </div>
              <div>
                <h3 className="text-[10px] sm:text-xs font-light tracking-[0.25em] sm:tracking-[0.3em] whitespace-nowrap">
                  A H KHAN
                </h3>
                <p className="text-[8px] sm:text-[10px] text-gray-600 font-light tracking-[0.15em] sm:tracking-[0.2em] font-mono whitespace-nowrap">
                  AI • ROBOTICS • WEB
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-10">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[9px] xl:text-[10px] font-light tracking-[0.25em] text-gray-500 hover:text-white transition-all duration-300 relative group"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-500" />
                </Link>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white text-[10px] sm:text-xs tracking-widest"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-6 py-4 text-[10px] font-light tracking-[0.25em] text-gray-500 hover:text-white hover:bg-white/5 transition-all"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
};

export default Navigation;
import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export default function Logo({ className = '', showTagline = true }: LogoProps) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {/* High-Tech Glowing Mark */}
      <div className="relative w-10 h-10 rounded-2xl bg-slate-900 border border-cyan-500/40 p-1 flex items-center justify-center shadow-lg shadow-indigo-500/25 transition-transform group-hover:scale-105">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 opacity-20 blur-[2px]" />
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoZGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F2FE" />
              <stop offset="50%" stopColor="#4FACFE" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path
            d="M 26 28 L 74 28 C 77 28 78 30 76 33 L 42 68 L 74 68 C 77 68 78 70 78 73 L 75 76 C 74 78 72 78 69 78 L 24 78 C 21 78 20 76 22 73 L 56 39 L 26 39 C 23 39 22 37 22 34 L 24 31 C 25 29 26 28 26 28 Z"
            fill="url(#logoZGrad)"
          />
          <circle cx="72" cy="27" r="4.5" fill="#00F2FE" />
          <circle cx="72" cy="27" r="2.5" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <div className="flex items-center tracking-tight font-black text-xl sm:text-2xl leading-none">
          <span className="text-gray-900 dark:text-white">ZYNOX</span>
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent ml-1">
            GADGETS
          </span>
        </div>
        {showTagline && (
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 tracking-wider uppercase">
              Premier Tech BD
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

import React from 'react';
import { personalDetails } from '../../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#0b0f19] py-8 text-center text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
        <p className="font-mono">
          © 2026 <span className="text-emerald-400 font-semibold">{personalDetails.name}</span>. All Rights Reserved.
        </p>
        <p className="text-slate-500 text-[11px]">
          Engineered with React.js, Tailwind CSS & BMad Method Discipline.
        </p>
      </div>
    </footer>
  );
}

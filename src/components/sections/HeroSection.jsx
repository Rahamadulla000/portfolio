import React from 'react';
import { ArrowRight, Mail, FolderGit2, Sparkles, MapPin, Award, CheckCircle2, ShieldCheck, Code } from 'lucide-react';
import { personalDetails } from '../../data/portfolioData';

export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen pt-28 pb-16 flex items-center justify-center relative bg-radial-hero overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[32rem] h-[32rem] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-sky-500/30 text-sky-300 text-xs font-semibold tracking-wide backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Full Stack & AI Engineer • BMad Method Certified</span>
            </div>

            {/* Main Name & Title */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none">
                <span className="block text-slate-400 text-lg sm:text-2xl font-semibold mb-2 font-sans tracking-normal">
                  Hello, I'm
                </span>
                <span className="text-gradient">{personalDetails.name}</span>
              </h1>
              <p className="text-xl sm:text-3xl font-bold text-slate-200 font-heading tracking-tight">
                {personalDetails.title}
              </p>
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              "{personalDetails.tagline}"
            </p>

            {/* Location & Key Discipline Badge */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-400 pt-1">
              <span className="flex items-center space-x-1.5 bg-slate-900/60 px-3 py-1.5 rounded-xl border border-slate-800">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{personalDetails.location}</span>
              </span>
              <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>Enterprise PRD & Architectural Discipline</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-slate-950 bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 hover:brightness-110 shadow-xl shadow-sky-500/25 flex items-center justify-center space-x-2.5 transition-all hover:scale-105 group"
              >
                <FolderGit2 className="w-5 h-5" />
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-sky-400/50 flex items-center justify-center space-x-2 transition-all hover:scale-105 backdrop-blur-md"
              >
                <Mail className="w-5 h-5 text-sky-400" />
                <span>Contact Candidate</span>
              </a>
            </div>

            {/* Executive Quick Stats Banner */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-extrabold text-white font-heading">3+</div>
                <div className="text-xs text-slate-400 font-medium">Production Case Studies</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-extrabold text-sky-400 font-heading">13+</div>
                <div className="text-xs text-slate-400 font-medium">Core Technologies</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-extrabold text-emerald-400 font-heading">100%</div>
                <div className="text-xs text-slate-400 font-medium">BMad Method Rigor</div>
              </div>
            </div>

          </div>

          {/* Hero Visual Right Column (Avatar & Executive Showcase Card) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 animate-float">
              
              {/* Outer Decorative Glow Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-sky-500/30 via-emerald-500/20 to-indigo-500/30 blur-2xl animate-pulse-slow" />
              
              {/* Glass Visual Container */}
              <div className="relative w-full h-full glass-card rounded-3xl border border-slate-700/70 p-6 flex flex-col justify-between overflow-hidden shadow-2xl gradient-border-glow">
                
                {/* Header Toolbar */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-400 flex items-center space-x-1">
                    <Code className="w-3.5 h-3.5 text-sky-400" />
                    <span>fullstack_ai.py</span>
                  </span>
                </div>

                {/* Avatar Center Graphic */}
                <div className="flex flex-col items-center justify-center my-4 space-y-3">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-sky-400 via-teal-400 to-emerald-400 p-1 shadow-xl shadow-sky-500/30 relative">
                    <div className="w-full h-full rounded-full bg-[#070a12] flex items-center justify-center overflow-hidden">
                      <span className="font-heading font-extrabold text-4xl text-gradient">RM</span>
                    </div>
                    <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#070a12] flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />
                    </div>
                  </div>
                  <div className="text-center space-y-1">
                    <div className="font-extrabold text-white text-lg tracking-wide">{personalDetails.name}</div>
                    <div className="text-xs text-sky-400 font-mono font-medium">Python • React • FastAPI • MySQL</div>
                  </div>
                </div>

                {/* Footer Badges */}
                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-800/80 text-[11px] text-slate-300">
                  <div className="flex items-center space-x-2 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                    <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="truncate">Altalya Certified</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                    <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="truncate">BMad Specialist</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
